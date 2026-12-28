"""Vehicle "kinds" and their field schemas for the addon config page.

The page is data-driven: each kind (a selectable brand/source) declares the
fields its connector needs, so one vehicle card adapts to the chosen brand —
VAG (login + S-PIN), Volvo (API keys/tokens), Renault/Dacia (login + locale),
Tronity (client id/secret), Lucid (refresh token written to a file). Adding a
connector = adding a KINDS entry.
"""
from __future__ import annotations

# Editable model written by the UI; the generated config the addon loads.
STATE_PATH = "/config/carconnectivity.configui.json"
CONFIG_PATH = "/config/carconnectivity.json"

# CarConnectivity refuses to start without an MQTT broker, so an empty broker
# field falls back to the Home Assistant Mosquitto add-on defaults (what the page
# and DOCS advertise). Used when generating a config and when repairing one at
# startup, hence here rather than in generator.py.
DEFAULT_MQTT_BROKER = "core-mosquitto"
DEFAULT_MQTT_PORT = 1883

SOURCE_EU_DATA_ACT = "eu_data_act"
SOURCE_MANUFACTURER = "manufacturer"
SOURCE_AUTO = "auto"
SOURCE_LABELS = {
    SOURCE_MANUFACTURER: "Manufacturer account (live data + remote control)",
    SOURCE_EU_DATA_ACT: "EU Data Act (official, read-only)",
}


# Lucid reads its refresh token from a JSON file, never from the config itself.
# The page writes one file per token here (see generator.secret_files).
LUCID_TOKEN_DIR = "/config/lucid"


def _f(key, label, secret=False, optional=False, typ="text", minimum=None, maximum=None,
       options=None, default=None):
    """One form field. typ: text, number, list (comma-separated in the form, a
    JSON list in the config), checkbox (a JSON boolean) or select (one of
    `options`, a list of (value, label); `default` is preselected)."""
    f = {"key": key, "label": label, "secret": secret, "optional": optional, "type": typ}
    if minimum is not None:
        f["min"] = minimum
    if maximum is not None:
        f["max"] = maximum
    if options is not None:
        f["options"] = [{"value": v, "label": lbl} for v, lbl in options]
    if default is not None:
        f["default"] = default
    return f


# Field schemas per connector family. The field `key` is the actual config key.
_VAG_FIELDS = [
    _f("username", "Username / email"),
    _f("password", "Password", secret=True),
    _f("spin", "S-PIN", secret=True, optional=True),
    _f("vin", "VIN", optional=True),
]
# Škoda connector ≥ v0.13: the official public API replaces the username/password
# login. The key comes from the MyŠkoda app; the API cannot list vehicles, so the
# VIN(s) are mandatory (the connector accepts a comma-separated string). Poll
# interval is capped by the API's 20 requests/hour budget (connector minimum 300).
_SKODA_PUBLIC_FIELDS = [
    _f("api_key", "API key (MyŠkoda app)", secret=True),
    _f("vins", "VIN(s), comma-separated"),
    _f("interval", "Interval (s)", optional=True, typ="number", minimum=300),
]
_VOLVO_FIELDS = [
    _f("key_primary", "API key (primary)", secret=True),
    _f("key_secondary", "API key (secondary)", secret=True, optional=True),
    _f("connected_volvo_vehicle_token", "Vehicle token", secret=True),
    _f("location_token", "Location token", secret=True, optional=True),
    _f("interval", "Interval (s)", optional=True, typ="number"),
]
_RENAULT_FIELDS = [
    _f("username", "Username / email"),
    _f("password", "Password", secret=True),
    _f("locale", "Locale", optional=True),  # e.g. de_DE, fr_FR
    _f("vin", "VIN", optional=True),
]
_TRONITY_FIELDS = [
    _f("client_id", "Client ID"),
    _f("client_secret", "Client secret", secret=True),
    _f("interval", "Interval (s)", optional=True, typ="number"),
    _f("vin", "VIN", optional=True),
]
# Lucid connector: authenticates with a long-lived refresh token (it does not
# rotate) that the connector reads from `refresh_token_file`. The page keeps the
# token as a secret field and writes the file itself; the account password is
# only used once, by the "get the token" button, and never stored. Intervals
# follow the connector's own bounds (driving <= interval <= sleep <= 900 s).
# `commands` must be a real boolean: off keeps the car read-only.
# `region` (connector >= 0.5.1) picks Lucid's server: an account lives on one
# of them, and a token minted on one is refused by the others, so the "get the
# token" helper signs in on the region selected on the card.
LUCID_REGIONS = (("us", "United States"), ("eu", "Europe"), ("me", "Middle East"), ("sa", "Saudi Arabia"))
# Preselected region from the Home Assistant country (HA_COUNTRY, ISO 3166
# alpha-2, lower case): only a starting point on a new card, the user can
# change it, and a saved value always wins.
_LUCID_EU_COUNTRIES = frozenset(
    "at be bg hr cy cz dk ee fi fr de gr hu ie it lv lt lu mt nl pl pt ro sk si es se "  # EU
    "is li no ch gb ad mc sm va al ba me mk rs md ua xk".split())  # rest of Europe
_LUCID_ME_COUNTRIES = frozenset("ae qa kw bh om".split())


def lucid_region_for_country(country: str | None) -> str:
    """Lucid server preselected for a Home Assistant country (default us)."""
    country = (country or "").strip().lower()
    if country in _LUCID_EU_COUNTRIES:
        return "eu"
    if country == "sa":
        return "sa"
    if country in _LUCID_ME_COUNTRIES:
        return "me"
    return "us"


_LUCID_FIELDS = [
    _f("region", "Region (Lucid server)", optional=True, typ="select", options=LUCID_REGIONS, default="us"),
    _f("refresh_token", "Refresh token", secret=True),
    _f("interval", "Interval (s)", optional=True, typ="number", minimum=60),
    _f("driving_interval", "Interval while driving (s)", optional=True, typ="number", minimum=15),
    _f("sleep_interval", "Interval while asleep (s)", optional=True, typ="number", minimum=60, maximum=900),
    _f("hide_vins", "Hidden VIN(s), comma-separated", optional=True, typ="list"),
    _f("commands", "Allow remote commands (lock, unlock, climate, charging…)", optional=True, typ="checkbox"),
]

# Each kind = one entry in the brand dropdown.
# VAG kinds carry `sources` (+ eu_brand / manufacturer_connector); others a fixed
# `connector`. All carry `fields`; a kind whose manufacturer connector needs a
# different schema than its EU Data Act source adds `manufacturer_fields`.
KINDS: dict[str, dict] = {
    "volkswagen":    {"label": "Volkswagen (Europe)", "sources": [SOURCE_EU_DATA_ACT], "eu_brand": "VOLKSWAGEN_PASSENGER_CARS", "fields": _VAG_FIELDS},
    "volkswagen_na": {"label": "Volkswagen (North America)", "sources": [SOURCE_MANUFACTURER], "manufacturer_connector": "volkswagen_na", "fields": _VAG_FIELDS},
    "seat":          {"label": "SEAT", "sources": [SOURCE_EU_DATA_ACT], "eu_brand": "SEAT", "fields": _VAG_FIELDS},
    "cupra":         {"label": "Cupra", "sources": [SOURCE_EU_DATA_ACT], "eu_brand": "CUPRA", "fields": _VAG_FIELDS},
    "bentley":       {"label": "Bentley", "sources": [SOURCE_EU_DATA_ACT], "eu_brand": "BENTLEY", "fields": _VAG_FIELDS},
    "skoda":         {"label": "Škoda", "sources": [SOURCE_MANUFACTURER, SOURCE_EU_DATA_ACT], "eu_brand": "SKODA", "manufacturer_connector": "skoda", "fields": _VAG_FIELDS,
                      "manufacturer_fields": _SKODA_PUBLIC_FIELDS, "manufacturer_note": "skoda_public_api"},
    "audi":          {"label": "Audi", "sources": [SOURCE_MANUFACTURER, SOURCE_EU_DATA_ACT], "eu_brand": "AUDI", "manufacturer_connector": "audi", "fields": _VAG_FIELDS},
    "volvo":         {"label": "Volvo", "connector": "volvo", "fields": _VOLVO_FIELDS},
    "renaultdacia":  {"label": "Renault / Dacia", "sources": [SOURCE_MANUFACTURER], "manufacturer_connector": "renaultdacia", "fields": _RENAULT_FIELDS},
    "tronity":       {"label": "Tronity", "connector": "tronity", "fields": _TRONITY_FIELDS},
    # token_file: the secret field the generator moves out of the config into a
    # JSON file, and the config key that then points at that file.
    "lucid":         {"label": "Lucid", "connector": "lucid", "fields": _LUCID_FIELDS, "note": "lucid_note",
                      "token_helper": "lucid",
                      "token_file": {"field": "refresh_token", "config_key": "refresh_token_file",
                                     "json_key": "refresh_token", "dir": LUCID_TOKEN_DIR}},
}

_AUTO_PREFERENCE = (SOURCE_MANUFACTURER, SOURCE_EU_DATA_ACT)


def fields_for(kind_key: str, source: str | None) -> list[dict]:
    """Field schema for a kind, given its resolved source (None for fixed kinds).
    Kinds whose manufacturer connector diverged from the shared schema (Škoda's
    public API) declare `manufacturer_fields`; everything else uses `fields`."""
    k = KINDS[kind_key]
    if source == SOURCE_MANUFACTURER and k.get("manufacturer_fields"):
        return k["manufacturer_fields"]
    return k["fields"]


# Field defaults that depend on the Home Assistant country: (kind, field) -> fn.
_COUNTRY_DEFAULTS = {("lucid", "region"): lucid_region_for_country}


def _fields_for_country(kind_key: str, fields: list[dict], country: str | None) -> list[dict]:
    if not country:
        return fields
    return [dict(f, default=_COUNTRY_DEFAULTS[(kind_key, f["key"])](country))
            if (kind_key, f["key"]) in _COUNTRY_DEFAULTS else f for f in fields]


def kind_catalog(country: str | None = None) -> list[dict]:
    """Kind metadata for the UI: value, label, fields, and (if any) source choice.
    `country` (the Home Assistant one) sets country-dependent field defaults."""
    out = []
    for key, k in sorted(KINDS.items(), key=lambda kv: kv[1]["label"]):
        sources = k.get("sources") or []
        entry = {
            "value": key,
            "label": k["label"],
            "fields": _fields_for_country(key, k["fields"], country),
            "sources": [{"value": s, "label": SOURCE_LABELS[s]} for s in sources],
            "has_choice": len(sources) > 1,
        }
        if k.get("manufacturer_fields"):
            entry["manufacturer_fields"] = k["manufacturer_fields"]
            # i18n key for a note shown under the manufacturer-source fields.
            if k.get("manufacturer_note"):
                entry["manufacturer_note"] = k["manufacturer_note"]
        # i18n key for a note under the fields of a fixed-connector kind (Lucid),
        # and the page's helper that fetches a credential for it.
        for extra in ("note", "token_helper"):
            if k.get(extra):
                entry[extra] = k[extra]
        if len(sources) > 1:
            # What "Automatic" resolves to, so the UI can show the right fields.
            entry["auto_source"] = resolve_source(key, SOURCE_AUTO)
        out.append(entry)
    return out


def redaction_pattern() -> str:
    """Regex (for ``jq test``) matching config keys whose values must be redacted
    when the config is dumped to the addon log. Driven by the per-field ``secret``
    flag so adding a secret field (e.g. client_secret) cannot silently leak."""
    keys = {f["key"] for k in KINDS.values()
            for f in k["fields"] + k.get("manufacturer_fields", []) if f["secret"]}
    keys |= {"password", "username", "token", "tokens"}  # plugin creds + abrp map
    return "|".join(sorted(keys))


def resolve_source(kind_key: str, data_source: str) -> str:
    """Resolve a VAG (kind, data_source) to a concrete source; raise if impossible."""
    sources = KINDS[kind_key].get("sources") or []
    if data_source in (None, "", SOURCE_AUTO):
        for pref in _AUTO_PREFERENCE:
            if pref in sources:
                return pref
        return sources[0]
    if data_source not in sources:
        raise ValueError(f"{KINDS[kind_key]['label']} is not available via '{SOURCE_LABELS.get(data_source, data_source)}'")
    return data_source


def connector_for(kind_key: str, source: str | None) -> tuple[str, dict]:
    """Return (connector_type, extra_config) for a kind (+ source for VAG)."""
    k = KINDS[kind_key]
    if not k.get("sources"):
        return k["connector"], {}
    if source == SOURCE_EU_DATA_ACT:
        return "vw_eu_data_act", {"brand": k["eu_brand"]}
    return k["manufacturer_connector"], {}
