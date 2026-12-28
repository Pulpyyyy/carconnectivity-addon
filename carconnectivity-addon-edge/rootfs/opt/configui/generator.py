"""Convert the UI model (accounts + settings) to ``carconnectivity.json`` and back.

Data-driven: every vehicle account has a `brand` (a KINDS key) and the fields its
kind declares (see const.KINDS). VAG kinds also carry an optional `data_source`.
MQTT + mqtt_homeassistant are always emitted (the HA backbone); webui/abrp are
emitted with a `disabled` flag. Connectors/plugins the page does not know are
preserved verbatim (passthrough).
"""
from __future__ import annotations

import hashlib
import json
import os
import posixpath
from typing import Any

from const import (DEFAULT_MQTT_BROKER, DEFAULT_MQTT_PORT, KINDS,
                   SOURCE_EU_DATA_ACT, SOURCE_MANUFACTURER, connector_for,
                   fields_for, resolve_source)
from migrate import inject_locale

_DEFAULT_LOG = "info"
_DEFAULT_API_LOG = "error"

_EU_BRAND_TO_KEY = {k["eu_brand"]: key for key, k in KINDS.items() if k.get("eu_brand")}
_MANU_CONN_TO_KEY = {k["manufacturer_connector"]: key for key, k in KINDS.items() if k.get("manufacturer_connector")}
_FIXED_CONN_TO_KIND = {k["connector"]: key for key, k in KINDS.items() if k.get("connector")}
_MANAGED_PLUGINS = {"mqtt", "mqtt_homeassistant", "webui", "abrp"}


def _field_value(field: dict, raw: Any) -> Any:
    typ = field.get("type")
    if typ == "number":
        try:
            return int(raw)
        except (TypeError, ValueError):
            return raw
    if typ == "checkbox":
        # Connectors that gate remote control on it (Lucid) refuse anything but a
        # JSON boolean: the string "false" would read as yes.
        if isinstance(raw, bool):
            return raw
        return str(raw).strip().lower() in ("true", "1", "on", "yes")
    if typ == "list":
        items = raw if isinstance(raw, list) else str(raw).split(",")
        return [str(s).strip() for s in items if str(s).strip()]
    if typ == "select":
        value = str(raw).strip().lower()
        if value not in {o["value"] for o in field.get("options") or []}:
            raise ValueError(f'{field["label"]}: unknown value "{raw}"')
        return value
    return raw


def _token_path(token_file: dict, token: str) -> str:
    """Where the page writes a token file. Named after a hash of the token, so the
    path stays the same across saves and reorders, and changes with the token."""
    digest = hashlib.sha256(token.encode("utf-8")).hexdigest()[:16]
    return posixpath.join(token_file["dir"], f"{digest}.json")


def secret_files(state: dict[str, Any]) -> dict[str, dict[str, str]]:
    """Token files the saved config points at: {path: JSON content}. The token
    itself never goes into carconnectivity.json (only the file path does)."""
    files: dict[str, dict[str, str]] = {}
    for acc in state.get("accounts") or []:
        kind = KINDS.get(acc.get("brand")) or {}
        tf = kind.get("token_file")
        token = str(acc.get(tf["field"]) or "").strip() if tf else ""
        if token:
            files[_token_path(tf, token)] = {tf["json_key"]: token}
    return files


def token_dirs() -> set[str]:
    """Folders the page owns for token files (stale files there are removed)."""
    return {k["token_file"]["dir"] for k in KINDS.values() if k.get("token_file")}


def _read_token(path: Any, json_key: str) -> str | None:
    if not isinstance(path, str) or not path:
        return None
    try:
        with open(os.path.expanduser(path), "r", encoding="utf-8") as fh:
            token = json.load(fh).get(json_key)
    except (OSError, ValueError, AttributeError):
        return None
    return token if isinstance(token, str) and token else None


def _check_lucid(config: dict[str, Any]) -> None:
    """The Lucid connector's cross-field rules, refused at save time instead of
    at the add-on's startup: driving <= interval <= sleep."""
    interval = config.get("interval", 60)
    driving, sleep = config.get("driving_interval"), config.get("sleep_interval")
    if not isinstance(interval, int):
        return
    if isinstance(driving, int) and driving > interval:
        raise ValueError("Interval while driving must not be longer than Interval")
    if isinstance(sleep, int) and sleep < interval:
        raise ValueError("Interval while asleep must not be shorter than Interval")


_KIND_CHECKS = {"lucid": _check_lucid}


def build_connector(account: dict[str, Any], api_log_level: str = _DEFAULT_API_LOG) -> dict[str, Any]:
    """Map one UI account to a CarConnectivity connector entry."""
    kind_key = account.get("brand")
    kind = KINDS.get(kind_key)
    if not kind:
        raise ValueError(f"Unknown brand '{kind_key}'")
    if kind.get("sources"):
        source = resolve_source(kind_key, account.get("data_source", "auto"))
        ctype, extra = connector_for(kind_key, source)
    else:
        source = None
        ctype, extra = connector_for(kind_key, None)

    config: dict[str, Any] = dict(extra)  # brand for EU Data Act
    for f in fields_for(kind_key, source):
        v = account.get(f["key"])
        if v not in (None, ""):
            v = _field_value(f, v)
            # A connector-enforced floor (Škoda public API: 300 s) raises at the
            # addon's startup, so refuse it at save time instead.
            if f.get("min") is not None and isinstance(v, int) and v < f["min"]:
                raise ValueError(f'{f["label"]} must be at least {f["min"]}')
            if f.get("max") is not None and isinstance(v, int) and v > f["max"]:
                raise ValueError(f'{f["label"]} must be at most {f["max"]}')
            if v == []:
                continue
            config[f["key"]] = v
    if kind_key in _KIND_CHECKS:
        _KIND_CHECKS[kind_key](config)
    # A token read from a file (Lucid): the config only carries the file path,
    # the file itself is written on save (see secret_files).
    tf = kind.get("token_file")
    if tf and tf["field"] in config:
        config[tf["config_key"]] = _token_path(tf, str(config.pop(tf["field"])).strip())
    # Optional per-account level overrides; absent means "inherit the globals"
    # (log_level is then simply not written, api_log_level gets the global).
    if account.get("log_level"):
        config["log_level"] = account["log_level"]
    config["api_log_level"] = account.get("api_log_level") or api_log_level
    return {"type": ctype, "config": config}


def build_config(state: dict[str, Any]) -> dict[str, Any]:
    """Assemble the full carconnectivity.json from the UI state model."""
    accounts = state.get("accounts") or []
    settings = state.get("settings") or {}
    log_level = settings.get("log_level") or _DEFAULT_LOG
    api_log_level = settings.get("api_log_level") or _DEFAULT_API_LOG

    # Optional per-plugin log levels (e.g. {"mqtt": "debug"}). A missing/empty
    # entry means "inherit the global level" — nothing special is emitted, the
    # plugin gets the global level exactly as before.
    plugin_logs = settings.get("plugin_logs") or {}

    def _plugin_level(name: str) -> str:
        return plugin_logs.get(name) or log_level

    connectors: list[dict[str, Any]] = []
    for i, acc in enumerate(accounts):
        c = build_connector(acc, api_log_level)
        c["connector_id"] = f'{c["type"]}_{i + 1}'
        connectors.append(c)

    used_ids = {c.get("connector_id") for c in connectors}
    for pc in state.get("_passthrough_connectors") or []:
        pc = dict(pc)
        cid = pc.get("connector_id")
        if not cid or cid in used_ids:
            base, n = pc.get("type", "connector"), 1
            while f"{base}_{n}" in used_ids:
                n += 1
            cid = f"{base}_{n}"
            pc["connector_id"] = cid
        used_ids.add(cid)
        connectors.append(pc)

    mqtt = dict(settings.get("mqtt") or {})
    if not mqtt.get("broker"):
        mqtt["broker"] = DEFAULT_MQTT_BROKER
    if not mqtt.get("port"):
        mqtt["port"] = DEFAULT_MQTT_PORT
    mqtt["log_level"] = _plugin_level("mqtt")
    plugins: list[dict[str, Any]] = [{"type": "mqtt", "config": mqtt}]

    webui = settings.get("webui") or {}
    webui_user = webui.get("username") or "autologin"
    plugins.append({
        "type": "webui",
        "disabled": not webui.get("enabled", False),
        "config": {
            "username": webui_user,
            "password": webui.get("password", ""),
            "app_config": {"LOGIN_DISABLED": webui_user == "autologin"},
            "log_level": _plugin_level("webui"),
        },
    })

    abrp = settings.get("abrp") or {}
    tokens = {t["vin"]: t["token"] for t in (abrp.get("tokens") or []) if t.get("vin") and t.get("token")}
    plugins.append({"type": "abrp", "disabled": not abrp.get("enabled", False),
                    "config": {"tokens": tokens, "log_level": _plugin_level("abrp")}})

    plugins.append({"type": "mqtt_homeassistant", "config": {"log_level": _plugin_level("mqtt_homeassistant")}})
    plugins.extend(state.get("_passthrough_plugins") or [])

    config = {"carConnectivity": {"log_level": log_level, "connectors": connectors, "plugins": plugins}}
    # HA_COUNTRY / HA_LANG / NA_COUNTRY are exported by entrypoint.sh; filling them
    # here makes the generated file complete on its own. migrate.py still injects
    # them at startup for configs produced elsewhere (expert.json, older files).
    inject_locale(config, os.environ.get("HA_COUNTRY", ""), os.environ.get("HA_LANG", ""),
                  os.environ.get("NA_COUNTRY", ""))
    return config


def parse_config(config: dict[str, Any]) -> dict[str, Any]:
    """Import an existing carconnectivity.json into the editable UI model."""
    cc = (config or {}).get("carConnectivity", {}) or {}
    accounts: list[dict[str, Any]] = []
    passthrough_connectors: list[dict[str, Any]] = []
    migrated: list[str] = []
    # Per-connector api_log_level values: the most common one is the global
    # setting, any other value is a per-account override (kept on the account).
    api_levels: list[str] = []
    account_api: list[tuple[dict[str, Any], str | None]] = []

    for c in cc.get("connectors", []) or []:
        ctype = c.get("type")
        cfg = c.get("config", {}) or {}
        if cfg.get("api_log_level"):
            api_levels.append(cfg["api_log_level"])

        data_source = None
        source = None  # resolved source, drives the field schema
        if ctype == "vw_eu_data_act":
            kind_key = _EU_BRAND_TO_KEY.get(cfg.get("brand"))
            data_source = source = SOURCE_EU_DATA_ACT
        elif ctype == "skoda" and not cfg.get("api_key") and not cfg.get("vins"):
            # Pre-0.13 Škoda config (username/password login): the connector now
            # wants the public-API key, so keep the account alive on EU Data Act
            # where those credentials still work (mirrors migrate.migrate_config).
            kind_key = "skoda"
            data_source = source = SOURCE_EU_DATA_ACT
            migrated.append(KINDS["skoda"]["label"])
        elif ctype in _MANU_CONN_TO_KEY:
            kind_key = _MANU_CONN_TO_KEY[ctype]  # skoda / audi / volkswagen_na
            source = SOURCE_MANUFACTURER
        elif ctype == "seatcupra":
            kind_key = (cfg.get("brand") or "").lower()
            if kind_key not in KINDS:
                passthrough_connectors.append(c); continue
            data_source = source = SOURCE_EU_DATA_ACT
            migrated.append(KINDS[kind_key]["label"])
        elif ctype == "volkswagen":
            kind_key, data_source = "volkswagen", SOURCE_EU_DATA_ACT
            source = SOURCE_EU_DATA_ACT
            migrated.append(KINDS["volkswagen"]["label"])
        elif ctype in _FIXED_CONN_TO_KIND:
            kind_key = _FIXED_CONN_TO_KIND[ctype]  # volvo / renaultdacia / tronity
        else:
            passthrough_connectors.append(c); continue
        if not kind_key or kind_key not in KINDS:
            passthrough_connectors.append(c); continue

        acc: dict[str, Any] = {"brand": kind_key}
        if data_source:
            acc["data_source"] = data_source
        for f in fields_for(kind_key, source):
            v = cfg.get(f["key"])
            if v not in (None, ""):
                # The UI edits vins as one comma-separated text field.
                acc[f["key"]] = ", ".join(v) if isinstance(v, list) else v
        # Token kept in a file (Lucid): read it back so the form shows it and the
        # next save rewrites the file under the page's own folder.
        tf = KINDS[kind_key].get("token_file")
        if tf and not acc.get(tf["field"]):
            token = _read_token(cfg.get(tf["config_key"]), tf["json_key"])
            if token:
                acc[tf["field"]] = token
        if cfg.get("log_level"):
            acc["log_level"] = cfg["log_level"]
        account_api.append((acc, cfg.get("api_log_level")))
        accounts.append(acc)

    plugins = cc.get("plugins", []) or []

    def _plugin(ptype):
        return next((p for p in plugins if p.get("type") == ptype), None)

    mqtt_p = _plugin("mqtt")
    mqtt = {k: v for k, v in (mqtt_p.get("config", {}) if mqtt_p else {}).items()
            if k in ("broker", "port", "username", "password")}

    webui_p = _plugin("webui")
    webui = {"enabled": bool(webui_p) and not webui_p.get("disabled", False)}
    if webui_p:
        wc = webui_p.get("config", {}) or {}
        webui["username"] = wc.get("username", "autologin")
        webui["password"] = wc.get("password", "")

    abrp_p = _plugin("abrp")
    abrp = {"enabled": bool(abrp_p) and not abrp_p.get("disabled", False),
            "tokens": [{"vin": k, "token": v} for k, v in ((abrp_p.get("config", {}) or {}).get("tokens", {}) if abrp_p else {}).items()]}

    # Global api_log_level = the most common per-connector value (first seen
    # wins a tie); accounts whose value differs carry it as an override.
    api_log_level = None
    if api_levels:
        api_log_level = max(dict.fromkeys(api_levels),
                            key=lambda v: api_levels.count(v))
        for acc, v in account_api:
            if v and v != api_log_level:
                acc["api_log_level"] = v

    # A plugin whose log_level differs from the global one is a per-plugin
    # override; equal values are just the inherited default and stay implicit.
    global_log = cc.get("log_level") or _DEFAULT_LOG
    plugin_logs: dict[str, str] = {}
    for ptype in ("mqtt", "webui", "abrp", "mqtt_homeassistant"):
        p = _plugin(ptype)
        lvl = (p.get("config", {}) or {}).get("log_level") if p else None
        if lvl and lvl != global_log:
            plugin_logs[ptype] = lvl

    settings = {
        "log_level": global_log,
        "api_log_level": api_log_level or _DEFAULT_API_LOG,
        "mqtt": mqtt,
        "webui": webui,
        "abrp": abrp,
        "plugin_logs": plugin_logs,
    }

    passthrough_plugins = [p for p in plugins if p.get("type") not in _MANAGED_PLUGINS]

    return {
        "accounts": accounts,
        "settings": settings,
        "_passthrough_connectors": passthrough_connectors,
        "_passthrough_plugins": passthrough_plugins,
        "_migrated": migrated,
    }
