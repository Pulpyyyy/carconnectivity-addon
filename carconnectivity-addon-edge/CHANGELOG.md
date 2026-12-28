## 0.9.0


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → v0.4.1
- **CarConnectivity-connector-vw-eu-data-act** → v0.4.0

 --- 

## 0.8.60


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-lucid** → v0.5.1
- ✅ **Lucid: choice of the Lucid server region** (connector v0.5.1). The Lucid card has a `Region` field (United States, Europe, Middle East, Saudi Arabia), preselected from your Home Assistant country. **Get the token** signs in on that region, since a token only works on the server it came from.

 --- 

## 0.8.59


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.4.0b2
- ✅ **New brand: Lucid** (connector [epheterson/CarConnectivity-connector-lucid](https://github.com/epheterson/CarConnectivity-connector-lucid) v0.5.0). Pick `Lucid` on a vehicle card. The connector signs in with a refresh token: the configuration page gets it from your Lucid email and password with **Get the refresh token with my Lucid account**, and does not save the password. The token is kept in its own file in the add-on folder, never in `carconnectivity.json`. The card also sets the refresh intervals (normal, while driving, while asleep), the VINs to hide and whether remote commands are allowed (off by default, so the car stays read-only).
- ✅ **EU Data Act: the vehicle state no longer misses the ignition being switched off** (connector v0.4.0b2, mikrohard/CarConnectivity-connector-vw-eu-data-act#80). The `Vehicle State` entity could stay at `ignition_on` after the car was parked, which kept a trip open. Full connector notes: <https://github.com/mikrohard/CarConnectivity-connector-vw-eu-data-act/releases/tag/v0.4.0b2>

 --- 

## 0.8.58


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.4.0b1
- ✅ **EU Data Act: vehicle position, vehicle state and VW's data catalog** (connector v0.4.0b1, mikrohard/CarConnectivity-connector-vw-eu-data-act#78 and #79). Vehicles with one main user and no additional users get their position on a data request created after 17 December 2026: the vehicle now appears on the Home Assistant map (its parking position for SEAT and CUPRA). The `Vehicle State` entity switches between `parked` and `ignition_on`, so trips can be recorded. More fields are mapped (climatisation target temperature and zones, maximum AC charge current, energy charged, next charging timer, driving mode). The log now quotes VW's data catalog for fields that are not mapped yet. The read-only warning and the documentation now say that the location only comes for single-user vehicles. Full connector notes: <https://github.com/mikrohard/CarConnectivity-connector-vw-eu-data-act/releases/tag/v0.4.0b1>

 --- 

## 0.8.57


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.7

 --- 

## 0.8.56


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [22.0.0](https://github.com/hassio-addons/addon-base/releases/tag/v22.0.0)

 --- 

## 0.8.55


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.7b3
- ✅ **EU Data Act: sign-in for Audi, Škoda and Bentley after EU Data Act 2.0.0** (connector v0.3.7b3, mikrohard/CarConnectivity-connector-vw-eu-data-act#77). Since 17 December 2026, VW is moving brands one at a time to a new sign-in service. Audi, Škoda and Bentley moved first: the password was still accepted, but the portal created no session, so the add-on could no longer log in after a restart. The connector now starts the sign-in through the portal, like its login button, and the portal picks the sign-in service for your brand. When VW moves another brand, no update is needed. VW, SEAT and CUPRA keep their current sign-in. The startup notice and the documentation now say that EU Data Act 2.0.0 is live. Full connector notes: <https://github.com/mikrohard/CarConnectivity-connector-vw-eu-data-act/releases/tag/v0.3.7b3>

 --- 

## 0.8.54


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.7b2
- ✅ **EU Data Act: clear message when consent pages block the login** (connector v0.3.7b2, mikrohard/CarConnectivity-connector-vw-eu-data-act#76). Since 12 December 2026, VW can show several "Keep up to date" consent pages after the sign-in (seen on SEAT and CUPRA accounts). When several are queued, VW refuses to let the connector skip them, and the log used to say `VW identity service unavailable … will retry`, which never fixed itself. It now says to sign in once in a browser at the portal and answer the questions ("Not now" is enough). At startup, the log also shows a short notice about EU Data Act 2.0.0 (planned for 14 December 2026): a login that fails around that date is most likely VW's sign-in change, not your password. Full connector notes: <https://github.com/mikrohard/CarConnectivity-connector-vw-eu-data-act/releases/tag/v0.3.7b2>

 --- 

## 0.8.53


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.7b1
- ✅ **EU Data Act: ready for the sign-in change of EU Data Act 2.0.0** (connector v0.3.7b1). VW announced a change to its "Identity Kit" sign-in for 14 December 2026, without technical details. When the sign-in pages are not recognised, the log now says `The EU Data Act sign-in page was not recognised` instead of a misleading credentials message: your email and password are most likely fine, the last known values are kept, and the connector waits at least 30 minutes between attempts so the account is not locked. The log also prints an `Anonymized login trace` (field names only, never values or credentials) to attach to an issue. When the session expires and the new login fails, the connector now stops after one login instead of retrying it for each remaining call. The documentation also links to the portal's current address. Full connector notes: <https://github.com/mikrohard/CarConnectivity-connector-vw-eu-data-act/releases/tag/v0.3.7b1>

 --- 

## 0.8.52


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.6

 --- 

## 0.8.51


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [21.1.1](https://github.com/hassio-addons/addon-base/releases/tag/v21.1.1)

 --- 

## 0.8.50


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.6b1

 --- 

## 0.8.49


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [21.1.0](https://github.com/hassio-addons/addon-base/releases/tag/v21.1.0)

 --- 

## 0.8.48


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.5

 --- 

## 0.8.47


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.5b2
- ✅ **EU Data Act: login and data work again after VW moved the portal** (connector v0.3.5b2, mikrohard/CarConnectivity-connector-vw-eu-data-act#67 and #68). On 16 November 2026 the portal moved to `eu-data-act.vwgroup-datahub.com`, and login failed with `Login redirected to an unexpected location`. The connector now uses the new address. Your credentials were fine, and nothing needs to change in the configuration. If VW moves the portal again to another of its hosts, the connector follows it and logs a warning. Full connector notes: <https://github.com/mikrohard/CarConnectivity-connector-vw-eu-data-act/releases/tag/v0.3.5b2>

 --- 

## 0.8.46


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.5b1
- ✅ **EU Data Act: no more four-billion-km odometer, and SEAT/CUPRA login past the new marketing consent screen** (connector v0.3.5b1, mikrohard/CarConnectivity-connector-vw-eu-data-act#65 and #66). Since late October 2026 the portal sometimes sends `4294967294` as the mileage when it has no reading. That value was published as `odometer` and showed up as a spike in long-term statistics. It is now ignored, along with the other "no reading" maxima, and the last real value stays. SEAT and CUPRA accounts that never answered the marketing question no longer get stuck at login on the new `/v2/login/ui/marketing-consent` screen: it is skipped without giving any consent. Full connector notes: <https://github.com/mikrohard/CarConnectivity-connector-vw-eu-data-act/releases/tag/v0.3.5b1>

 --- 

## 0.8.45


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → v0.13.4a1

 --- 

## 0.8.44


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.4

 --- 

## 0.8.43


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [21.0.11](https://github.com/hassio-addons/addon-base/releases/tag/v21.0.11)

 --- 

## 0.8.42


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.4b2
- ✅ **EU Data Act: diesel cars no longer shown as plug-in hybrids, and petrol/diesel cars get their odometer** (connector v0.3.4b2, mikrohard/CarConnectivity-connector-vw-eu-data-act#63 and #64). Some diesel cars (seen on a VW Caddy 2.0 TDI) appeared as a hybrid with a phantom electric drive; they are now a single diesel drive with the vehicle type `diesel`. Petrol and diesel cars in the flat format now publish `odometer`, which was only set for electric and hybrid cars. Plug-in hybrids also keep their electric range when a delivery arrives without electric values. Electric cars and plug-in hybrids are otherwise unchanged. Full connector notes: <https://github.com/mikrohard/CarConnectivity-connector-vw-eu-data-act/releases/tag/v0.3.4b2>

 --- 

## 0.8.41


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → v0.4.0

 --- 

## 0.8.40


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [21.0.10](https://github.com/hassio-addons/addon-base/releases/tag/v21.0.10)

 --- 

## 0.8.39

### 🚀 New Features
- **EU Data Act: climatisation state and 12 V battery voltage** (connector v0.3.4b1, issue mikrohard/CarConnectivity-connector-vw-eu-data-act#59). Cars that send them now publish the climatisation state (`climatization/state`: off, heating, cooling, ventilation) and the 12 V battery voltage in volts (`battery_12v_voltage`). Not every car sends these fields; cars that do not are unchanged. The voltage is published as an MQTT topic. A Home Assistant entity for it needs a pending change in the MQTT Home Assistant plugin.

### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.4b1

 --- 

## 0.8.38


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → v0.13.3
- **CarConnectivity-connector-volkswagen-na** → v0.3.0
- **CarConnectivity-connector-vw-eu-data-act** → v0.3.3
- ✅ **EU Data Act: SEAT and CUPRA login works again** (#163, #164). Since 26 October, VW serves SEAT and CUPRA accounts a new Auth0 sign-in page, and the add-on failed with `Login failed (Could not parse the sign-in form (fields found: ['password', 'state', 'username']))`. Connector v0.3.3 recognises the sign-in form from the page itself instead of expecting one layout per brand, so the other brands (Volkswagen, Škoda, Audi, Bentley) keep working today and will keep working when VW moves them to the new page. No configuration change is needed: update the add-on and it logs in again on its next attempt. Full connector notes: <https://github.com/mikrohard/CarConnectivity-connector-vw-eu-data-act/releases/tag/v0.3.3>
- ⚠️ **EU Data Act: login blocked by VW's updated terms and conditions.** VW's identity provider stops the login on a `terms-and-conditions?updated=...` page until the account owner accepts the new terms, and the connector reports `Login interrupted: the identity provider requires accepting updated terms and conditions for this account`. The credentials are fine, but nothing is published while it lasts and the add-on retries with a growing back-off. **Fix it yourself:** sign in once in a browser with the same account (your brand app or <https://eu-data-act.drivesomethinggreater.com>) and accept the terms; the add-on reconnects on its next attempt, no restart needed. Alternatively, in Expert Mode, set `"accept_terms_on_login": true` on the `vw_eu_data_act` connector in `carconnectivity.expert.json` so the connector accepts them for you (it accepts a contract in your name). Concerns every brand on the EU Data Act source (Volkswagen, SEAT, Cupra, Škoda, Audi, Bentley).

 --- 

## 0.8.37


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → v0.13.2a2
- **CarConnectivity-connector-vw-eu-data-act** → v0.3.3b1

 --- 

## 0.8.36


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [21.0.8](https://github.com/hassio-addons/addon-base/releases/tag/v21.0.8)

 --- 

## 0.8.35


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.2

 --- 

## 0.8.34


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.2b2

 --- 

## 0.8.33


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → v0.13.1

 --- 

## 0.8.32


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [21.0.7](https://github.com/hassio-addons/addon-base/releases/tag/v21.0.7)

 --- 

## 0.8.31


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.2b1

 --- 

## 0.8.30


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [21.0.5](https://github.com/hassio-addons/addon-base/releases/tag/v21.0.5)

 --- 

## 0.8.29


### 🛠️ Fixes & Updates

- **Recovery mode**: when CarConnectivity stops with an error, the add-on no longer exits; NGINX and the configuration page stay available to fix the configuration (#162)

 --- 

## 0.8.27


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.1

 --- 

## 0.8.26


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.1b2

 --- 

## 0.8.25


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → v0.13
- **CarConnectivity-plugin-mqtt** → v0.10.6

 --- 

## 0.8.24


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [21.0.4](https://github.com/hassio-addons/addon-base/releases/tag/v21.0.4)

 --- 

## 0.8.23


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → v0.13a3
- **CarConnectivity** → v0.11.11

 --- 

## 0.8.22


### 🛠️ Fixes & Updates

- **Škoda**: configuration page updated for connector v0.13 (official public API). The manufacturer source now asks for the MyŠkoda API key and the VIN list (interval minimum 300 s); accounts still configured with username/password are switched automatically to the EU Data Act source at startup so the add-on keeps booting.

 --- 

## 0.8.21


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → v0.13a1
- **CarConnectivity-connector-volkswagen-na** → v0.2.0

 --- 

## 0.8.20


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [21.0.3](https://github.com/hassio-addons/addon-base/releases/tag/v21.0.3)

 --- 

## 0.8.19


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.1b1

 --- 

## 0.8.18


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.3.0b3
- **MQTT**: an add-on whose saved configuration has no broker now starts anyway, with `core-mosquitto:1883` applied to the running configuration and a notice in the log, instead of stopping at boot. The saved file is left untouched: open the configuration page and save to store the value (#159)

 --- 

## 0.8.17


### 🛠️ Fixes & Updates

- **MQTT**: leaving `Broker host` empty now really applies the Home Assistant Mosquitto defaults (`core-mosquitto`, port `1883`), as the field hint and the documentation promise. It previously wrote a configuration CarConnectivity refuses to start with (`No MQTT broker specified in config`), which stopped the add-on at boot (#159)
- **Configuration page**: when the dashboard is not running, opening the add-on now lands on the `/configui/` path instead of serving the page in place. Saving from there works; before, the Save request went to the stopped dashboard and failed with `Unexpected non-whitespace character after JSON` (#159)
- **Configuration page**: a reply that is not JSON is now reported as a readable message (add-on stopped or restarting) instead of the raw parse error (#159)

 --- 

## 0.8.16


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → v0.1.25
- **CarConnectivity-connector-vw-eu-data-act** → v0.3.0b2
- 
 --- 

## 0.8.15


### 🛠️ Fixes & Updates

- **"Restart required" banner**: on the dashboard it is now a full-width banner below the top bar (same layout as the configuration page) that wraps on small screens instead of overflowing, and on both pages it stays visible below the bar while scrolling (#151)
- **Configuration page**: saving with validation errors now scrolls to the first offending vehicle card (#151)
- **CarConnectivity-connector-vw-eu-data-act** → v0.3.0b1 (pre-release: browser-like session headers and clearer login errors, opt-in terms acceptance, range mapped on vehicles that only expose it by portal key)
- **CarConnectivity-connector-volkswagen-na** → v0.1.24
- **hassio-addons/base** → [21.0.1](https://github.com/hassio-addons/addon-base/releases/tag/v21.0.1)

 --- 

## 0.8.11


### 🛠️ Fixes & Updates

- **Dashboard top bar**: the EU Data Act read-only warning is now shown only when the running configuration actually uses that source, and the "restart required" notice (with its link to the add-on page) now also appears there (#151)
- **Configuration page**: the Save button is disabled until something is changed (an imported or migrated configuration counts as a pending change), and switching to the dashboard with unsaved changes asks for confirmation, including in the Home Assistant companion apps (#151)
- **Dark mode**: the form fields were invisible inside the vehicle cards (field background identical to the card background); the dark palette now uses distinct field colors (#151)
- **CarConnectivity-connector-volkswagen-na** → v0.1.23

 --- 

## 0.8.10


### 🛠️ Fixes & Updates

- **Seamless upgrade from pre-configui versions**: at startup, when the page config does not exist yet, a configuration generated by a previous version of the add-on (`carconnectivity.UI.json`) is now used directly, so the add-on keeps running after the upgrade instead of starting with defaults (#151)
- **Configuration page**: the "restart required" notice is now persistent (it survives switching to the dashboard and back) and links straight to the add-on page in Home Assistant, where the Restart and Logs buttons live; leaving the page with unsaved changes now asks for confirmation (#151)
- **EU Data Act read-only warning**: shown only when at least one vehicle actually uses the EU Data Act source, instead of permanently (#151)

 --- 

## 0.8.9


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.2.1

 --- 

## 0.8.8

### 🚀 New Features
- **Per-component log levels**: a collapsed "Per-component levels (advanced)" block in the configuration page lets you override the log level of each vehicle account (log + API) and each plugin (MQTT, dashboard, ABRP, MQTT Home Assistant) individually, e.g. debug the MQTT plugin alone while everything else stays at the global level ("default" inherits it, as before).
- **HA Configuration tab**: the add-on Configuration tab in Home Assistant now simply points to the in-app configuration page.
- **Locale auto-fill**: the country and language of your Home Assistant are now filled directly into the generated configuration (EU Data Act and Volkswagen North America connectors).

### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.2.0 (multi-brand release)

 --- 

## 0.8.7


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-tronity** → v0.7.3
- **CarConnectivity-plugin-abrp** → v0.8.3
- **CarConnectivity-plugin-mqtt** → v0.10.5.post1
- **CarConnectivity-plugin-mqtt_homeassistant** → v0.6.6
- **CarConnectivity** → v0.11.10
- **CarConnectivity-plugin-webui** → v0.7.3

 --- 

## 0.8.6

### 🚀 New Features
- Smaller image: the SEAT/Cupra and Volkswagen (Europe) manufacturer connectors are no longer bundled. They have been blocked (`403`) since May 2026 and are replaced by the read-only EU Data Act connector; existing configurations are migrated automatically.

### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → v0.1.22

 --- 

## 0.8.5


### 🚀 New Features

- **Volkswagen EU Data Act connector** (read-only): works around the VAG API lockdown that breaks the regular VW/Seat/Cupra connectors (`403`). Available for VW/Seat/Cupra/Bentley, and as an alternative data source for Audi/Skoda.
- **Multi-brand EU Data Act**: pick the brand directly in the configuration (VW, Seat, Cupra, Audi, Skoda, Bentley).
- **New in-app configuration page**: configure your vehicles, MQTT, dashboard and ABRP from a web page instead of editing YAML. **How to access it:** open the add-on Web UI (the Ingress entry in the Home Assistant sidebar, or the "Open Web UI" button), then use the **Configuration** tab in the top navigation bar. When the dashboard is disabled, the add-on opens straight on the configuration page.
- **Automatic config migration**: on first open, your existing configuration is imported into the new page (the old `carconnectivity.UI.json` is kept as a `.bak`). In addition, manufacturer connectors that are now blocked (SEAT/Cupra/VW) are migrated to EU Data Act automatically at startup.
- **Read-only notice**: a warning is shown (config page and dashboard) when EU Data Act is in use, since location, remote control and vehicle images are not available with it.
- **Localized interface** in 8 languages (English, French, German, Italian, Spanish, Polish, Portuguese, Norwegian), based on the browser language.

 --- 

## 0.8.4


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [21.0.0](https://github.com/hassio-addons/addon-base/releases/tag/v21.0.0)

 --- 

## 0.8.3


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-audi** → v0.3.2
- **CarConnectivity-connector-volkswagen-na** → v0.1.21
 --- 

## 0.8.2


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-vw-eu-data-act** → v0.1.5

#### ⚠️ Known dependency bypasses
- ⚠️ `carconnectivity-connector-audi` v0.3.0 installed with `--no-deps` (upstream `requests` constraint conflict)

 --- 

## 0.8.1

### 🚀 New Features

- **CarConnectivity-connector-vw-eu-data-act** → v1.4
  
### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → v0.1.21

#### ⚠️ Known dependency bypasses
- ⚠️ `carconnectivity-connector-audi` v0.3.0 installed with `--no-deps` (upstream `requests` constraint conflict)

 --- 

## 0.7.7


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-mqtt** → v0.10.4

#### ⚠️ Known dependency bypasses
- ⚠️ `carconnectivity-connector-audi` v0.3.0 installed with `--no-deps` (upstream `requests` constraint conflict)

 --- 

## 0.7.6


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → v0.6.3

#### ⚠️ Known dependency bypasses
- ⚠️ `carconnectivity-connector-audi` v0.3.0 installed with `--no-deps` (upstream `requests` constraint conflict)

 --- 

## 0.7.5


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → v0.6.3a2

#### ⚠️ Known dependency bypasses
- ⚠️ `carconnectivity-connector-audi` v0.3.0 installed with `--no-deps` (upstream `requests` constraint conflict)

 --- 

## 0.7.4


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → v0.6.3a1

#### ⚠️ Known dependency bypasses
- ⚠️ `carconnectivity-connector-audi` v0.3.0 installed with `--no-deps` (upstream `requests` constraint conflict)

 --- 

## 0.7.3


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → v0.1.20

#### ⚠️ Known dependency bypasses
- ⚠️ `carconnectivity-connector-audi` v0.3.0 installed with `--no-deps` (upstream `requests` constraint conflict)

 --- 

## 0.7.2


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [20.1.1](https://github.com/hassio-addons/addon-base/releases/tag/v20.1.1)

 --- 

## 0.7.1


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → v0.1.18

 --- 
 
 ## 0.7.0

### 🚀 New Features

- **CarConnectivity-connector-renaultdacia** → v0.1a1

## 0.6.25

### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → v0.6.2
- **CarConnectivity-connector-skoda** → v0.12.5
- **CarConnectivity-connector-volkswagen** → v0.10.5
- **CarConnectivity-connector-tronity** → v0.7.2
- **CarConnectivity-plugin-abrp** → v0.8.2
- **CarConnectivity-plugin-mqtt** → v0.10.3
- **CarConnectivity-plugin-mqtt_homeassistant** → v0.6.5
- **CarConnectivity** → v0.11.9
- **CarConnectivity-plugin-webui** → v0.7.2
- **hassio-addons/base** → [20.1.0](https://github.com/hassio-addons/addon-base/releases/tag/v20.1.0)

 --- 

## 0.6.24


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [20.0.3](https://github.com/hassio-addons/addon-base/releases/tag/v20.0.3)

 --- 

## 0.6.23


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → v0.1.17

 --- 

## 0.6.22


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [20.0.2](https://github.com/hassio-addons/addon-base/releases/tag/v20.0.2)

 --- 

## 0.6.21


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → v0.6.1

 --- 

## 0.6.20


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-mqtt** → v0.10.2

 --- 

## 0.6.19


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → v0.6.1a3

 --- 

## 0.6.18


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → v0.12.4

 --- 

## 0.6.17


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → v0.6.1a2

 --- 

## 0.6.16


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → v0.6.1a1

 --- 

## 0.6.15


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → v0.12.3

 --- 

## 0.6.14


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → v0.12.1

 --- 

## 0.6.13


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → v0.6
- **CarConnectivity-connector-skoda** → v0.12

 --- 

## 0.6.12


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-mqtt** → v0.10.1

 --- 

## 0.6.11


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → v0.1.16

 --- 

## 0.6.10

### 🚀 New Features

- Automatically detects US/CA settings for CarConnectivity-connector-volkswagen-na

 --- 
  
 ## 0.6.9


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.15](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 
 
 ## 0.6.8


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.15-b.2](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.6.7


### 🛠️ Fixes & Updates

- **hassio-addons/base** → [20.0.1](https://github.com/hassio-addons/addon-base/releases/tag/v20.0.1)

 --- 

## 0.6.6


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen** → [v0.10.4](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-connector-volkswagen-na** → [v0.1.15-b.1](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.6.5


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.14](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.6.4


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.14-beta.2](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.6.3


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.14-beta.2](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 
 
## 0.6.2


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.13](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 
## 0.6.1


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.12](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.6.0


### 🚀 New Features

- **Refactored configuration UI for better readability**
  Configuration options are now organized by groups for easier navigation
  ⚠️ **Breaking change: You will need to reconfigure the addon**

### 🛠️ Fixes & Updates

- Fix typo in config: "trionity" → "tronity"

 ---

## 0.5.43


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.11](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.5.42


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.6.4](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)

 --- 

## 0.5.41


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-audi** → [v0.3.0](https://github.com/acfischer42/CarConnectivity-connector-audi.git)
- **CarConnectivity-connector-volkswagen-na** → [v0.1.10](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.5.40


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.9](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.5.39


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.8](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.5.38


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-mqtt** → [v0.10](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)

 --- 

## 0.5.37


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.6](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-skoda** → [v0.12](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.10.3](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)

 --- 

## 0.5.36


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.7](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.5.35


### 🛠️ Fixes & Updates

- **CarConnectivity** → [v0.11.8](https://github.com/tillsteinbach/CarConnectivity.git)

 --- 

## 0.5.34


### 🛠️ Fixes & Updates

- **CarConnectivity** → [v0.11.7](https://github.com/tillsteinbach/CarConnectivity.git)

 --- 

## 0.5.33


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.5.2](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-skoda** → [v0.11.8](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.10.2](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-plugin-mqtt** → [v0.9.2](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)
- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.6.3](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)
- **CarConnectivity** → [v0.11.6](https://github.com/tillsteinbach/CarConnectivity.git)
- **CarConnectivity-plugin-webui** → [v0.7.1](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)

 --- 

## 0.5.32


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.6.2](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)

 --- 

## 0.5.31


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.6](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.5.30


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-audi** → [v0.2.2](https://github.com/acfischer42/CarConnectivity-connector-audi.git)

 --- 

## 0.5.29


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.5.1](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-skoda** → [v0.11.7](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.10.1](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-connector-tronity** → [v0.7.1](https://github.com/tillsteinbach/CarConnectivity-connector-tronity.git)
- **CarConnectivity-plugin-abrp** → [v0.8.1](https://github.com/tillsteinbach/CarConnectivity-plugin-abrp.git)
- **CarConnectivity-plugin-mqtt** → [v0.9.1](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)
- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.6.1](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)
- **CarConnectivity** → [v0.11.5](https://github.com/tillsteinbach/CarConnectivity.git)
- **CarConnectivity-plugin-webui** → [v0.7](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)

 --- 

## 0.5.28


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → [v0.11.6](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity** → [v0.11.3](https://github.com/tillsteinbach/CarConnectivity.git)

 --- 

## 0.5.27


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → [v0.11.6a2](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)

 --- 

## 0.5.26


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → [v0.11.6a1](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity** → [v0.11.2](https://github.com/tillsteinbach/CarConnectivity.git)

 --- 

## 0.5.25


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → [v0.11.3](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)

 --- 

## 0.5.24


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → [v0.11.2](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.6](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)

 --- 

## 0.5.23


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-abrp** → [v0.8](https://github.com/tillsteinbach/CarConnectivity-plugin-abrp.git)

 --- 

## 0.5.22


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen-na** → [v0.1.5](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.5.21


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.5](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-skoda** → [v0.11](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.10](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-connector-tronity** → [v0.7](https://github.com/tillsteinbach/CarConnectivity-connector-tronity.git)
- **CarConnectivity-connector-volvo** → [v0.1a2](https://github.com/tillsteinbach/CarConnectivity-connector-volvo.git)
- **CarConnectivity-plugin-mqtt** → [v0.9](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)
- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.5.1](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)
- **CarConnectivity** → [v0.11.1](https://github.com/tillsteinbach/CarConnectivity.git)
- **CarConnectivity-plugin-webui** → [v0.6](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)

 --- 

## 0.5.20


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.5a1](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-volkswagen** → [v0.10a1](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
 --- 

## 0.5.19


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → [v0.10](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen-na** → [v0.1.4](https://github.com/zackcornelius/CarConnectivity-connector-volkswagen-na.git)

 --- 

## 0.5.18


### 🛠️ Fixes & Updates

- **CarConnectivity** → [v0.10](https://github.com/tillsteinbach/CarConnectivity.git)

 --- 

## 0.5.17


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-webui** → [v0.6a1](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)

 --- 

## 0.5.16


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-webui** → [v0.5.3](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)

 --- 

## 0.5.15


### 🛠️ Fixes & Updates
- **CarConnectivity-plugin-webui** → [v0.5.3a3](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)

 --- 
 
 ## 0.5.14


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.4.8](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-volkswagen** → [v0.9.3](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)

 --- 

## 0.5.13


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen** → [v0.9.2](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-plugin-mqtt** → [v0.8.1](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)

 --- 

## 0.5.12


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen** → [v0.9.2a2](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)

 --- 

## 0.5.11


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen** → [v0.9.2a1](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)

 --- 

## 0.5.10


### 🛠️ Fixes & Updates

- Rework/fix Tronity config
⚠️ You may need to reconfigure the addon

 --- 

## 0.5.9


### 🛠️ Fixes & Updates

- **CarConnectivity** → [v0.9.2](https://github.com/tillsteinbach/CarConnectivity.git)

 --- 

## 0.5.8


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-mqtt** → [v0.8](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)

 --- 

## 0.5.7


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → [v0.9](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)

 --- 

## 0.5.6


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → [v0.9a1](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity** → [v0.9.1](https://github.com/tillsteinbach/CarConnectivity.git)

 --- 

## 0.5.5


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-webui** → [v0.5.3a1](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)

 --- 

## 0.5.4


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → [v0.8.2](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)

 --- 

## 0.5.3


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.4.7](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-skoda** → [v0.8.1](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.9.1](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-connector-tronity** → [v0.6.4](https://github.com/tillsteinbach/CarConnectivity-connector-tronity.git)
- **CarConnectivity-plugin-mqtt** → [v0.7.4](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)
- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.4.1](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)
- **CarConnectivity** → [v0.8.1](https://github.com/tillsteinbach/CarConnectivity.git)
- **CarConnectivity-plugin-webui** → [v0.5.2](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)

 --- 

## 0.5.2


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → [v0.8.1a2](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)

 --- 

## 0.5.1


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-audi** → [v0.2.0](https://github.com/acfischer42/CarConnectivity-connector-audi.git)

 --- 

## 0.5.0


### 🚀 New Features

- Add Volkswagen for North America support, thanks @zackcornelius

 --- 
 
 ## 0.4.4


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-audi** → [v0.1.5](https://github.com/acfischer42/CarConnectivity-connector-audi.git)

 --- 

## 0.4.3


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-audi** → [v0.1.4](https://github.com/acfischer42/CarConnectivity-connector-audi.git)

 --- 

## 0.4.2


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen** → [v0.9](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity** → [v0.8](https://github.com/tillsteinbach/CarConnectivity.git)

 --- 

## 0.4.1

### 🛠️ Fixes & Updates

- **CarConnectivity-connector-audi** → [v0.1.4](https://github.com/acfischer42/CarConnectivity-connector-audi.git)

 --- 

## 0.4.0

### 🚀 New Features

- Add audi support, thanks @acfischer42

 ---

## 0.3.10


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.4.6](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)

 --- 

## 0.3.9


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-volkswagen** → [v0.9a1](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)

 --- 

## 0.3.8


### 🛠️ Fixes & Updates

- **CarConnectivity** → [v0.8.0](https://github.com/tillsteinbach/CarConnectivity.git)

## 0.3.7


- **CarConnectivity-connector-volkswagen** → [v0.8.2](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- ⬆️ Update ghcr.io/hassio-addons/base Docker tag to v18

 --- 

## 0.3.6


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-skoda** → [v0.8](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.8.1](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)

 --- 

## 0.3.5


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.4.5](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-volkswagen** → [v0.8](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity** → [v0.7.2](https://github.com/tillsteinbach/CarConnectivity.git)

 --- 

## 0.3.4

### 🚀 New Features

- Add dutch
- Revoked UI for better readability
- Includes all new edge features

### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.4.4](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-skoda** → [v0.7.3](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.7.3](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-connector-tronity** → [v0.6.3](https://github.com/tillsteinbach/CarConnectivity-connector-tronity.git)
- **CarConnectivity-plugin-mqtt** → [v0.7.3](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)
- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.7.3](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)
- **CarConnectivity** → [v0.7.1](https://github.com/tillsteinbach/CarConnectivity.git)
- **CarConnectivity-plugin-webui** → [v0.5.1](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)

 --- 


 ## 0.3.3 (EDGE only)


### 🛠️ Fixes & Updates

- Fix typo in template and add better traces in case of error in config UI

 --- 

 ## 0.3.2 (EDGE only)


### 🚀 New Features

- Use autologin as webui login to disable auth request

 --- 

 ## 0.3.1 (EDGE only)


### 🛠️ Fixes & Updates

- Rework a bit the way Config UI looks like

 --- 

 ## 0.3.0 (EDGE only)


### 🚀 New Features

- Add **CarConnectivity-plugin-abrp** → [v0.6](https://github.com/tillsteinbach/CarConnectivity-plugin-abrp.git)

 --- 
 
 ## 0.2.12


### 🛠️ Fixes & Updates

- **⚠️Temporary removal of the volvo plugin**

 --- 

## 0.2.11 (EDGE only)


### 🛠️ Fixes & Updates

- **CarConnectivity** → [v0.7.1a3](https://github.com/tillsteinbach/CarConnectivity.git)

 --- 

## 0.2.10 (EDGE only)


### 🛠️ Fixes & Updates

- **CarConnectivity** → [v0.7.1a2](https://github.com/tillsteinbach/CarConnectivity.git)

 --- 

## 0.2.9


### 🛠️ Fixes & Updates

- Fix for usecase en-GB_GB returned

 --- 
 
 ## 0.2.8


### 🚀 New Features

- Get locale info from Home Assistant

 --- 
 
 ## 0.2.7


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.4.2](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-skoda** → [v0.7.2](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.7.2](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-connector-tronity** → [v0.6.2](https://github.com/tillsteinbach/CarConnectivity-connector-tronity.git)
- **CarConnectivity-plugin-mqtt** → [v0.7.3](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)

 --- 

## 0.2.6


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.4](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-skoda** → [v0.7](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.7](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-connector-tronity** → [v0.6](https://github.com/tillsteinbach/CarConnectivity-connector-tronity.git)
- **CarConnectivity-connector-volvo** → [v0.1a1](https://github.com/tillsteinbach/CarConnectivity-connector-volvo.git)
- **CarConnectivity-plugin-mqtt** → [v0.7](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)
- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.4](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)
- **CarConnectivity** → [v0.7](https://github.com/tillsteinbach/CarConnectivity.git)
- **CarConnectivity-plugin-webui** → [v0.5](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)

 --- 

## 0.2.5


### 🛠️ Fixes & Updates

- Fix for car pin with error 404

 --- 
 
 ## 0.2.4


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.4a1](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)

 --- 

## 0.2.3

### 🚀 New Features
- Use ingress to access WEBUI
  ⚠️ Broken: pin location is always 404

 --- 

## 0.2.2

### 🛠️ Fixes & Updates

- Fix for cache and token storage
 --- 

## 0.2.1

### 🚀 New Features
- **Add Volvo cars support(experimental)🚗🚙.**
⚠️ You may need to reconfigure the addon

 --- 

## 0.2.0

### 🚀 New Features
- Add Expert Mode

  Expert Mode enables the use of all native Carconnectivity functions, including those not available through the graphical interface—as long as the corresponding functions are supported by the add-on binaries.

  ⚠️ Warning:
  This mode disables all content validation and safety checks. As a result, even a small mistake (such as an invalid JSON syntax) can prevent the add-on from launching correctly.

  Expert Mode is intended for advanced users only.
  To use it safely, you must:

  Be familiar with JSON syntax and structure.

  Refer to the official Carconnectivity documentation for the list of supported functions and expected parameters.

 --- 

## 0.1.14

### 🚀 New Features
- Add translations for Polish, Spanish and Portuguese

### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.3](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-skoda** → [v0.6](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.6](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-connector-tronity** → [v0.5](https://github.com/tillsteinbach/CarConnectivity-connector-tronity.git)
- **CarConnectivity-plugin-mqtt** → [v0.6](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)
- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.3](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)
- **CarConnectivity** → [v0.6](https://github.com/tillsteinbach/CarConnectivity.git)
- **CarConnectivity-plugin-webui** → [v0.4](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)
- Fix for empty user/password for MQTT

 --- 

## 0.1.13

### 🚀 New Features


### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.3a1](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)
- **CarConnectivity** → [v0.6a1](https://github.com/tillsteinbach/CarConnectivity.git)

 --- 

## 0.1.12


### 🛠️ Fixes & Updates

- Fix connector for volkswagen

---

## 0.1.11

### 🚀 New Features
- The 1st car/account is required to get started

### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.2](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-skoda** → [v0.5](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.5](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-connector-tronity** → [v0.4](https://github.com/tillsteinbach/CarConnectivity-connector-tronity.git)
- **CarConnectivity-plugin-mqtt** → [v0.5](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)
- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.2](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)
- **CarConnectivity** → [v0.5](https://github.com/tillsteinbach/CarConnectivity.git)
- **CarConnectivity-plugin-webui** → [v0.3.1](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)

 --- 

## 0.1.10


### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.2a5](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.2a8](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)

 --- 

## 0.1.9

### 🚀 New Features
- The 1st car/account is required to get started
### 🛠️ Fixes & Updates

- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.2a7](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)
- Update/fix translations,documentation and readme according to latest version
 --- 

## 0.1.8

### 🛠️ Fixes & Updates

- **CarConnectivity-connector-seatcupra** → [v0.2a4](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-skoda** → [v0.5a2](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.5a3](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.2a6](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)

 --- 

## 0.1.7

### 🚀 New Features
- **Version available as docker images hosted on dockerhub**
- **Rework support for multiple cars 🚗🚙. You should now be able to have 2 cars at the same time, whatever the brand is.**
⚠️ You will need to reconfigure the addon
- 2 versions available : stable and edge
- **MQTT port available in config**

### 🛠️ Fixes & Updates
- **CarConnectivity-connector-seatcupra** → [v0.2a3](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra.git)
- **CarConnectivity-connector-skoda** → [v0.5a1](https://github.com/tillsteinbach/CarConnectivity-connector-skoda.git)
- **CarConnectivity-connector-volkswagen** → [v0.5a2](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen.git)
- **CarConnectivity-connector-tronity** → [v0.3a2](https://github.com/tillsteinbach/CarConnectivity-connector-tronity.git)
- **CarConnectivity-plugin-mqtt** → [v0.4.2](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt.git)
- **CarConnectivity-plugin-mqtt_homeassistant** → [v0.2a5](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant.git)
- **CarConnectivity** → [v0.5a4](https://github.com/tillsteinbach/CarConnectivity.git)
- **CarConnectivity-plugin-webui** → [v0.3a1](https://github.com/tillsteinbach/CarConnectivity-plugin-webui.git)

 --- 

## 0.1.6

### 🛠️ Fixes & Updates
  - `CarConnectivity-connector-volkswagen` → [v0.4.2](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen/releases)

---
## 0.1.5

### 🛠️ Fixes & Updates
- Allow empty username/password for MQTT (Thanks jonilala796)

---

## 0.1.4

### 🛠️ Fixes & Updates
- Updated MQTT HA to Version 0.1.1

---
 
## 0.1.3

### 🚀 New Features
- **Added WEBUI support (from jressel01) **  

### 🛠️ Fixes & Updates

- Updated connectors and plugins:  
  - `CarConnectivity-plugin-mqtt_homeassistant` → [v0.2](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt_homeassistant/releases)

---

## 0.1.2

### 🛠️ Fixes & Updates

- Updated connectors and plugins:  
  - `CarConnectivity-connector-seatcupra` → [v0.1.2](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra/releases)

---

## 0.1.1

### ➕ Added
- Seat/Cupra additionnal setting

---

## 0.1.0

### 🚀 New Features
- **Added support for multiple cars 🚗🚙**  
  ⚠️ **You will need to reconfigure the addon.**  
- Hide sensitive data when not needed  

### 🛠️ Improvements
- Optimize Docker build 🐳  
- Avoid certain warnings at startup ⚠️  

### 🛠️ Fixes & Updates
- Update `tempio` → [2024.11.2](https://github.com/home-assistant/tempio/releases)

---

## 0.0.3

### 🛠️ Fixes & Updates
- Fix Home Assistant versioning  
- Updated connectors and plugins:  
  - `CarConnectivity-connector-seatcupra` → [v0.1.1](https://github.com/tillsteinbach/CarConnectivity-connector-seatcupra/releases)
  - `CarConnectivity-plugin-mqtt` → [v0.4.2](https://github.com/tillsteinbach/CarConnectivity-plugin-mqtt/releases) 
  - `CarConnectivity-connector-skoda` → [v0.4.1](https://github.com/tillsteinbach/CarConnectivity-connector-skoda/releases)  
  - `CarConnectivity-connector-volkswagen` → [v0.4.1](https://github.com/tillsteinbach/CarConnectivity-connector-volkswagen/releases)

---

## 0.0.2

### ➕ Added
- Refresh interval option ⏳  

---

## 0.0.1

🎉 **Initial release!** 🚀
