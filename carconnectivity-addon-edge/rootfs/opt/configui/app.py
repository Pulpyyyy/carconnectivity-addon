"""Tiny Flask backend for the addon's custom configuration page.

Served behind Home Assistant Ingress (via nginx). It reads/writes the UI model
(STATE_PATH) and regenerates the CarConnectivity config (CONFIG_PATH) the addon
loads. All routes are relative, so they work under the Ingress base path.
"""
from __future__ import annotations

import json
import os
import socket
import threading
import time
import urllib.request

from flask import Flask, jsonify, request, send_from_directory

from const import LUCID_REGIONS, STATE_PATH, CONFIG_PATH, kind_catalog
from generator import build_config, parse_config, secret_files, token_dirs
from migrate import migrate_state

# Existing addon-managed configs to import from on first open (in priority order).
_IMPORT_SOURCES = (
    CONFIG_PATH,
    "/config/carconnectivity.UI.json",
    "/config/carconnectivity.expert.json",
)

HERE = os.path.dirname(os.path.abspath(__file__))
app = Flask(__name__, static_folder=os.path.join(HERE, "static"), static_url_path="")

_DEFAULT_STATE = {
    "accounts": [],
    "settings": {"mqtt": {}, "webui": {"enabled": False}},
}


def _read_json(path: str):
    try:
        with open(path, "r", encoding="utf-8") as fh:
            return json.load(fh)
    except (FileNotFoundError, ValueError):
        return None


def _load_state() -> dict:
    # 1) The page's own model is authoritative once it exists. It may still
    # carry accounts written for an older connector schema (pre-v0.13 Škoda):
    # migrate them on the fly; the notice marks the form dirty so the next
    # save persists the move.
    own = _read_json(STATE_PATH)
    if own is not None:
        migrated = migrate_state(own)
        if migrated:
            own["_migrated"] = list(dict.fromkeys((own.get("_migrated") or []) + migrated))
        return own
    # 2) First open: import an existing addon config so the user edits what's live.
    for path in _IMPORT_SOURCES:
        cfg = _read_json(path)
        if cfg is not None:
            imported = parse_config(cfg)
            imported["_imported_from"] = path
            return imported
    # 3) Nothing yet — start fresh.
    return dict(_DEFAULT_STATE)


_MAX_ACCOUNTS = 50          # a household has a few vehicles, not 50
_MAX_PASSTHROUGH = 50       # unknown connectors/plugins preserved verbatim

# Serialise the STATE+CONFIG write pair so two concurrent saves (waitress runs
# several threads) cannot interleave and leave the two files out of sync.
_write_lock = threading.Lock()


def _ensure_shape(state) -> str | None:
    """Structural guard. Returns a human-readable error, or None if the payload is
    safe to process. Catches a malformed body before it can crash build_config."""
    if not isinstance(state, dict):
        return "Invalid payload: expected a JSON object"
    accounts = state.get("accounts", [])
    if not isinstance(accounts, list) or any(not isinstance(a, dict) for a in accounts):
        return "Invalid payload: 'accounts' must be a list of objects"
    if len(accounts) > _MAX_ACCOUNTS:
        return f"Too many accounts (max {_MAX_ACCOUNTS})"
    if not isinstance(state.get("settings", {}), dict):
        return "Invalid payload: 'settings' must be an object"
    plugin_logs = state.get("settings", {}).get("plugin_logs") or {}
    if not isinstance(plugin_logs, dict) or any(not isinstance(v, str) for v in plugin_logs.values()):
        return "Invalid payload: 'settings.plugin_logs' must be an object of strings"
    for key in ("_passthrough_connectors", "_passthrough_plugins"):
        val = state.get(key, [])
        if not isinstance(val, list) or any(not isinstance(x, dict) for x in val):
            return f"Invalid payload: '{key}' must be a list of objects"
        if len(val) > _MAX_PASSTHROUGH:
            return f"Invalid payload: '{key}' too large"
    return None


def _atomic_write(path: str, data: dict, mode: int | None = None) -> None:
    tmp = path + ".tmp"
    if mode is None:
        with open(tmp, "w", encoding="utf-8") as fh:
            json.dump(data, fh, indent=2, ensure_ascii=False)
    else:
        # Created with its final permissions: a secret is never world-readable,
        # not even for the moment between write and chmod.
        if os.path.exists(tmp):
            os.remove(tmp)
        fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_EXCL, mode)
        with os.fdopen(fd, "w", encoding="utf-8") as fh:
            json.dump(data, fh, indent=2, ensure_ascii=False)
    os.replace(tmp, path)


def _write_secret_files(files: dict, config: dict) -> None:
    """Write the token files the new config points at, then drop the stale ones
    (a replaced token, a removed account) from the page's own folders. A file
    still named by any connector, passthrough ones included, is kept."""
    for path, content in files.items():
        os.makedirs(os.path.dirname(path), mode=0o700, exist_ok=True)
        _atomic_write(path, content, mode=0o600)
    referenced = {os.path.normpath(p) for p in files}
    for c in (config.get("carConnectivity") or {}).get("connectors") or []:
        for v in (c.get("config") or {}).values():
            if isinstance(v, str) and v:
                referenced.add(os.path.normpath(os.path.expanduser(v)))
    for folder in token_dirs():
        try:
            names = os.listdir(folder)
        except OSError:
            continue
        for name in names:
            path = os.path.normpath(os.path.join(folder, name))
            if name.endswith(".json") and path not in referenced:
                try:
                    os.remove(path)
                except OSError:
                    pass


@app.get("/")
def index():
    return send_from_directory(app.static_folder, "index.html")


@app.get("/api/brands")
def api_brands():
    # HA_COUNTRY is exported by entrypoint.sh: it preselects country-dependent
    # fields (the Lucid server region) on a new vehicle card.
    return jsonify(kind_catalog(os.environ.get("HA_COUNTRY", "")))


@app.get("/api/webui")
def api_webui():
    """Whether the webui dashboard is actually reachable. nginx proxies '/' to the
    webui plugin on 127.0.0.1:4000 (its fixed internal port). The live routing —
    not the saved config flag — decides whether the Dashboard tab is shown."""
    up = False
    try:
        with socket.create_connection(("127.0.0.1", 4000), timeout=0.3):
            up = True
    except OSError:
        up = False
    return jsonify({"up": up})


# The page process starts with the addon, so "config saved after this moment"
# means the running carconnectivity does not use it yet (restart banner).
_STARTED = time.time()
# Deep link to the addon page in the HA UI, resolved once from the Supervisor.
_ADDON_URL = {"resolved": False, "url": None}


def _addon_url():
    if _ADDON_URL["resolved"]:
        return _ADDON_URL["url"]
    token = os.environ.get("SUPERVISOR_TOKEN", "")
    if not token:  # not running under the Supervisor: no link to offer
        _ADDON_URL["resolved"] = True
        return None
    try:
        req = urllib.request.Request("http://supervisor/addons/self/info",
                                     headers={"Authorization": "Bearer " + token})
        with urllib.request.urlopen(req, timeout=2) as resp:
            slug = ((json.load(resp).get("data") or {}).get("slug") or "")
    except (OSError, ValueError):
        return None  # transient Supervisor hiccup: retry on a later call
    _ADDON_URL["url"] = "/config/app/" + slug + "/info?store=true" if slug else None
    _ADDON_URL["resolved"] = True
    return _ADDON_URL["url"]


# What the entrypoint actually launched carconnectivity with (source config
# after migration/locale injection, whatever the source: page, expert, legacy).
_RUNTIME_PATH = "/config/.cache/carconnectivity.runtime.json"


def _eu_data_act_running() -> bool:
    """Whether the RUNNING instance uses the EU Data Act connector. Read from the
    runtime copy so the dashboard warning reflects what is live, not the form."""
    cfg = _read_json(_RUNTIME_PATH) or _read_json(CONFIG_PATH) or {}
    cc = cfg.get("carConnectivity") if isinstance(cfg, dict) else None
    if not isinstance(cc, dict):
        return False
    return any(isinstance(c, dict) and c.get("type") == "vw_eu_data_act"
               for c in cc.get("connectors") or [])


@app.get("/api/meta")
def api_meta():
    """Data for the top bars (config page and injected dashboard bar): does the
    saved config await a restart, where is the HA addon page (its Restart and
    Logs buttons) for the shortcut link, and is EU Data Act in actual use."""
    try:
        restart_needed = os.path.getmtime(CONFIG_PATH) > _STARTED
    except OSError:
        restart_needed = False
    return jsonify({"restart_needed": restart_needed, "addon_url": _addon_url(),
                    "eu_data_act": _eu_data_act_running()})


# ── Lucid: get a refresh token from the account login ───────────────────────
# The Lucid connector only takes a refresh token. This route signs in once with
# the account email and password, returns the refresh token to the form and
# forgets both: the password is never stored or logged. One sign-in at a time,
# at most one every few seconds: Lucid rate-limits its login service.
_LUCID_LOCK = threading.Lock()
_LUCID_LAST = {"t": 0.0}
_LUCID_GAP_S = 10.0
_LUCID_TIMEOUT_S = 30.0
# gRPC status names that mean "this email/password was refused".
_LUCID_REFUSED = {"UNAUTHENTICATED", "PERMISSION_DENIED", "INVALID_ARGUMENT", "NOT_FOUND", "FAILED_PRECONDITION"}


def _mint_lucid_token(username: str, password: str, region: str) -> str:
    import asyncio  # pylint: disable=import-outside-toplevel
    from lucidmotors import LucidAPI  # pylint: disable=import-outside-toplevel
    from lucidmotors.const import Region  # pylint: disable=import-outside-toplevel

    async def _go():
        # The region selected on the card, which the connector also uses: an
        # account lives on one Lucid server, and a token is only valid there.
        async with LucidAPI(region=Region(region)) as api:
            await api.login(username, password)
            return api.refresh_token

    return asyncio.run(asyncio.wait_for(_go(), timeout=_LUCID_TIMEOUT_S))


@app.post("/api/lucid/token")
def api_lucid_token():
    body = request.get_json(force=True, silent=True)
    if not isinstance(body, dict):
        return jsonify({"ok": False, "error": "missing"}), 400
    username = body.get("username") if isinstance(body.get("username"), str) else ""
    password = body.get("password") if isinstance(body.get("password"), str) else ""
    if not username.strip() or not password:
        return jsonify({"ok": False, "error": "missing"}), 400
    region = body.get("region") if isinstance(body.get("region"), str) else ""
    region = region.strip().lower() or "us"
    if region not in {r for r, _ in LUCID_REGIONS}:
        return jsonify({"ok": False, "error": "failed", "detail": "unknown region"}), 400
    if not _LUCID_LOCK.acquire(blocking=False):
        return jsonify({"ok": False, "error": "busy"}), 429
    try:
        wait = _LUCID_LAST["t"] + _LUCID_GAP_S - time.monotonic()
        if wait > 0:
            return jsonify({"ok": False, "error": "busy"}), 429
        _LUCID_LAST["t"] = time.monotonic()
        try:
            token = _mint_lucid_token(username.strip(), password, region)
        except ImportError:
            return jsonify({"ok": False, "error": "unavailable"}), 500
        except Exception as err:  # pylint: disable=broad-except
            code = getattr(getattr(err, "code", None), "name", "")
            if code in _LUCID_REFUSED:
                return jsonify({"ok": False, "error": "refused"}), 400
            if code == "RESOURCE_EXHAUSTED":
                return jsonify({"ok": False, "error": "rate_limited"}), 429
            # Network trouble, timeout, an API change: the type only, never the
            # message (it may echo the request).
            return jsonify({"ok": False, "error": "failed", "detail": code or type(err).__name__}), 502
        if not token:
            return jsonify({"ok": False, "error": "failed", "detail": "no refresh token"}), 502
        return jsonify({"ok": True, "refresh_token": token})
    finally:
        _LUCID_LOCK.release()


@app.get("/api/state")
def api_get_state():
    return jsonify(_load_state())


@app.post("/api/state")
def api_post_state():
    state = request.get_json(force=True, silent=True)
    shape_err = _ensure_shape(state)
    if shape_err:
        return jsonify({"ok": False, "errors": [{"index": -1, "error": shape_err}]}), 400
    accounts = state.get("accounts") or []
    # Per-account validation driven by the kind's field schema, so the UI can
    # point at the offending row (fields differ per brand and, for Škoda, per
    # data source: public-API key vs EU Data Act login).
    from const import KINDS, fields_for, resolve_source
    from generator import build_connector
    errors = []
    for idx, acc in enumerate(accounts):
        kind = KINDS.get(acc.get("brand"))
        if not kind:
            errors.append({"index": idx, "error": "Brand is required"})
            continue
        try:
            source = resolve_source(acc["brand"], acc.get("data_source", "auto")) if kind.get("sources") else None
        except ValueError as err:
            errors.append({"index": idx, "error": str(err)})
            continue
        missing = [f["label"] for f in fields_for(acc["brand"], source)
                   if not f.get("optional") and not acc.get(f["key"])]
        if missing:
            errors.append({"index": idx, "error": "Required: " + ", ".join(missing)})
            continue
        try:
            build_connector(acc)
        except ValueError as err:
            errors.append({"index": idx, "error": str(err)})
    if errors:
        return jsonify({"ok": False, "errors": errors}), 400

    try:
        config = build_config(state)
    except ValueError as err:
        return jsonify({"ok": False, "errors": [{"index": -1, "error": str(err)}]}), 400

    with _write_lock:
        # Token files first: the config must never point at a file not written yet.
        try:
            _write_secret_files(secret_files(state), config)
        except OSError as err:
            return jsonify({"ok": False, "errors": [{"index": -1, "error": f"Could not write a token file: {err.strerror}"}]}), 500
        _atomic_write(STATE_PATH, state)
        _atomic_write(CONFIG_PATH, config)

        # Once the page owns the config, retire the legacy tempio-era file so it is
        # not re-imported on a later first-open and does not linger in /config.
        # Renamed (not deleted) to .bak so the user can still recover it.
        legacy = "/config/carconnectivity.UI.json"
        try:
            if os.path.exists(legacy):
                os.replace(legacy, legacy + ".bak")
        except OSError:
            pass

    return jsonify({"ok": True, "connectors": len(config["carConnectivity"]["connectors"])})


if __name__ == "__main__":
    # 8099 is nginx's Ingress port; the config backend runs on a separate internal
    # port and nginx proxies the /configui/ path to it (cohabits with the webui).
    # Served with waitress (production WSGI server) instead of Flask's dev server.
    port = int(os.environ.get("CONFIGUI_PORT", "8098"))
    from waitress import serve
    serve(app, host="127.0.0.1", port=port, threads=4)
