// Lightweight i18n module for the CarConnectivity Home Assistant addon config UI.
// Plain browser JavaScript: no imports, no build step, classic <script src>.
// Globals exposed: I18N, I18N_FIELDS, I18N_SOURCES, i18nLang, I18N_LANG,
// t, tField, tSource, applyI18n.

var I18N = {
  en: {
    sub: "Add your vehicles. Pick your brand: the right data source is chosen for you; a choice only appears when more than one works.",
    vehicles: "Vehicles",
    add_vehicle: "+ Add vehicle",
    required: "(required)",
    optional: "(optional)",
    mqtt_hint: "How vehicles appear in Home Assistant. Leave blank to use the Home Assistant Mosquitto broker defaults.",
    broker_host: "Broker host",
    port: "Port",
    username: "Username",
    password: "Password",
    web_dashboard: "Web dashboard",
    enable_webui: "Enable the CarConnectivity web dashboard",
    login_user: "Login user",
    autologin_hint: "(use “autologin” to be logged in automatically)",
    login_password: "Login password",
    send_abrp: "Send data to ABRP",
    add_abrp: "+ Add ABRP token",
    logging: "Logging",
    general_log: "General log level",
    api_log: "API log level",
    api_log_hint: "(per-connector network calls)",
    default_level: "default (inherit)",
    adv_logs: "Per-component levels (advanced)",
    log_col: "log",
    api_col: "API",
    overrides_count: "{n} custom",
    save: "Save",
    brand: "Brand",
    data_source: "Data source",
    vin: "VIN",
    abrp_token: "ABRP token",
    remove: "Remove",
    dashboard: "Dashboard",
    configuration: "Configuration",
    auto_source: "Automatic (recommended)",
    saving: "Saving…",
    saved: "Saved ({n} vehicle account(s)). Restart the addon to apply.",
    save_error: "Could not save: check the highlighted vehicles.",
    save_unreachable: "The add-on did not answer (HTTP {code}). It is probably stopped or restarting: check the add-on log, then reload this page.",
    error: "Error: {msg}",
    load_failed: "Failed to load: {msg}",
    imported: "Imported your existing configuration from {path}. Review it, then Save to take over.",
    migrated: "Moved to EU Data Act (manufacturer access is blocked for these brands): {brands}. Confirm and Save.",
    preserved: "Preserved as-is (managed elsewhere, not editable here): {items}.",
    brand_required: "Brand is required",
    required_fields: "Required: {fields}"
  },
  fr: {
    sub: "Ajoutez vos véhicules. Choisissez votre marque: la bonne source de données est sélectionnée pour vous ; un choix n’apparaît que lorsque plusieurs sont possibles.",
    vehicles: "Véhicules",
    add_vehicle: "+ Ajouter un véhicule",
    required: "(obligatoire)",
    optional: "(facultatif)",
    mqtt_hint: "Comment les véhicules apparaissent dans Home Assistant. Laissez vide pour utiliser les valeurs par défaut du broker Mosquitto de Home Assistant.",
    broker_host: "Hôte du broker",
    port: "Port",
    username: "Nom d’utilisateur",
    password: "Mot de passe",
    web_dashboard: "Tableau de bord web",
    enable_webui: "Activer le tableau de bord web CarConnectivity",
    login_user: "Utilisateur de connexion",
    autologin_hint: "(utilisez « autologin » pour être connecté automatiquement)",
    login_password: "Mot de passe de connexion",
    send_abrp: "Envoyer les données à ABRP",
    add_abrp: "+ Ajouter un jeton ABRP",
    logging: "Journalisation",
    general_log: "Niveau de journal général",
    api_log: "Niveau de journal API",
    api_log_hint: "(appels réseau par connecteur)",
    default_level: "défaut (hérite du global)",
    adv_logs: "Niveaux par composant (avancé)",
    log_col: "journal",
    api_col: "API",
    overrides_count: "{n} personnalisé(s)",
    save: "Enregistrer",
    brand: "Marque",
    data_source: "Source de données",
    vin: "VIN",
    abrp_token: "Jeton ABRP",
    remove: "Supprimer",
    dashboard: "Tableau de bord",
    configuration: "Configuration",
    auto_source: "Automatique (recommandé)",
    saving: "Enregistrement…",
    saved: "Enregistré ({n} compte(s) de véhicule). Redémarrez l’addon pour appliquer.",
    save_error: "Impossible d’enregistrer: vérifiez les véhicules en surbrillance.",
    save_unreachable: "L’add-on n’a pas répondu (HTTP {code}). Il est probablement arrêté ou en cours de redémarrage : consultez son journal, puis rechargez cette page.",
    error: "Erreur : {msg}",
    load_failed: "Échec du chargement : {msg}",
    imported: "Configuration existante importée depuis {path}. Vérifiez-la, puis enregistrez pour la reprendre.",
    migrated: "Basculé vers l’EU Data Act (l’accès constructeur est bloqué pour ces marques) : {brands}. Confirmez et enregistrez.",
    preserved: "Conservé tel quel (géré ailleurs, non modifiable ici) : {items}.",
    brand_required: "La marque est obligatoire",
    required_fields: "Requis : {fields}"
  },
  de: {
    sub: "Fügen Sie Ihre Fahrzeuge hinzu. Wählen Sie Ihre Marke: die richtige Datenquelle wird für Sie ausgewählt; eine Auswahl erscheint nur, wenn mehr als eine möglich ist.",
    vehicles: "Fahrzeuge",
    add_vehicle: "+ Fahrzeug hinzufügen",
    required: "(erforderlich)",
    optional: "(optional)",
    mqtt_hint: "Wie Fahrzeuge in Home Assistant erscheinen. Leer lassen, um die Standardwerte des Home-Assistant-Mosquitto-Brokers zu verwenden.",
    broker_host: "Broker-Host",
    port: "Port",
    username: "Benutzername",
    password: "Passwort",
    web_dashboard: "Web-Dashboard",
    enable_webui: "CarConnectivity-Web-Dashboard aktivieren",
    login_user: "Anmeldebenutzer",
    autologin_hint: "(„autologin“ verwenden, um automatisch angemeldet zu werden)",
    login_password: "Anmeldepasswort",
    send_abrp: "Daten an ABRP senden",
    add_abrp: "+ ABRP-Token hinzufügen",
    logging: "Protokollierung",
    general_log: "Allgemeine Protokollstufe",
    api_log: "API-Protokollstufe",
    api_log_hint: "(Netzwerkaufrufe pro Connector)",
    default_level: "Standard (erbt)",
    adv_logs: "Stufen pro Komponente (erweitert)",
    log_col: "Protokoll",
    api_col: "API",
    overrides_count: "{n} angepasst",
    save: "Speichern",
    brand: "Marke",
    data_source: "Datenquelle",
    vin: "VIN",
    abrp_token: "ABRP-Token",
    remove: "Entfernen",
    dashboard: "Dashboard",
    configuration: "Konfiguration",
    auto_source: "Automatisch (empfohlen)",
    saving: "Speichern…",
    saved: "Gespeichert ({n} Fahrzeugkonto/-konten). Starten Sie das Addon neu, um die Änderungen zu übernehmen.",
    save_error: "Speichern fehlgeschlagen: überprüfen Sie die markierten Fahrzeuge.",
    save_unreachable: "Das Add-on hat nicht geantwortet (HTTP {code}). Es ist wahrscheinlich gestoppt oder startet neu: prüfen Sie sein Protokoll und laden Sie diese Seite neu.",
    error: "Fehler: {msg}",
    load_failed: "Laden fehlgeschlagen: {msg}",
    imported: "Vorhandene Konfiguration aus {path} importiert. Überprüfen Sie sie und speichern Sie dann, um sie zu übernehmen.",
    migrated: "Auf EU Data Act umgestellt (Herstellerzugriff ist für diese Marken gesperrt): {brands}. Bestätigen und speichern.",
    preserved: "Unverändert beibehalten (anderswo verwaltet, hier nicht bearbeitbar): {items}.",
    brand_required: "Marke ist erforderlich",
    required_fields: "Erforderlich: {fields}"
  },
  it: {
    sub: "Aggiungi i tuoi veicoli. Scegli la marca: la fonte dati corretta viene selezionata per te; una scelta appare solo quando ne funziona più di una.",
    vehicles: "Veicoli",
    add_vehicle: "+ Aggiungi veicolo",
    required: "(obbligatorio)",
    optional: "(facoltativo)",
    mqtt_hint: "Come appaiono i veicoli in Home Assistant. Lascia vuoto per usare le impostazioni predefinite del broker Mosquitto di Home Assistant.",
    broker_host: "Host del broker",
    port: "Porta",
    username: "Nome utente",
    password: "Password",
    web_dashboard: "Dashboard web",
    enable_webui: "Abilita la dashboard web CarConnectivity",
    login_user: "Utente di accesso",
    autologin_hint: "(usa “autologin” per accedere automaticamente)",
    login_password: "Password di accesso",
    send_abrp: "Invia i dati ad ABRP",
    add_abrp: "+ Aggiungi token ABRP",
    logging: "Registrazione",
    general_log: "Livello di log generale",
    api_log: "Livello di log API",
    api_log_hint: "(chiamate di rete per connettore)",
    default_level: "predefinito (eredita)",
    adv_logs: "Livelli per componente (avanzato)",
    log_col: "log",
    api_col: "API",
    overrides_count: "{n} personalizzati",
    save: "Salva",
    brand: "Marca",
    data_source: "Fonte dati",
    vin: "VIN",
    abrp_token: "Token ABRP",
    remove: "Rimuovi",
    dashboard: "Dashboard",
    configuration: "Configurazione",
    auto_source: "Automatico (consigliato)",
    saving: "Salvataggio…",
    saved: "Salvato ({n} account veicolo). Riavvia l’addon per applicare.",
    save_error: "Impossibile salvare: controlla i veicoli evidenziati.",
    save_unreachable: "L’add-on non ha risposto (HTTP {code}). Probabilmente è fermo o si sta riavviando: controlla il suo log, poi ricarica questa pagina.",
    error: "Errore: {msg}",
    load_failed: "Caricamento non riuscito: {msg}",
    imported: "Configurazione esistente importata da {path}. Esaminala, poi salva per assumerne il controllo.",
    migrated: "Spostato su EU Data Act (l’accesso del produttore è bloccato per queste marche): {brands}. Conferma e salva.",
    preserved: "Mantenuto così com’è (gestito altrove, non modificabile qui): {items}.",
    brand_required: "La marca è obbligatoria",
    required_fields: "Obbligatori: {fields}"
  },
  es: {
    sub: "Agrega tus vehículos. Elige tu marca: la fuente de datos correcta se selecciona por ti; solo aparece una opción cuando funciona más de una.",
    vehicles: "Vehículos",
    add_vehicle: "+ Agregar vehículo",
    required: "(obligatorio)",
    optional: "(opcional)",
    mqtt_hint: "Cómo aparecen los vehículos en Home Assistant. Déjalo en blanco para usar los valores predeterminados del broker Mosquitto de Home Assistant.",
    broker_host: "Host del broker",
    port: "Puerto",
    username: "Nombre de usuario",
    password: "Contraseña",
    web_dashboard: "Panel web",
    enable_webui: "Habilitar el panel web de CarConnectivity",
    login_user: "Usuario de inicio de sesión",
    autologin_hint: "(usa “autologin” para iniciar sesión automáticamente)",
    login_password: "Contraseña de inicio de sesión",
    send_abrp: "Enviar datos a ABRP",
    add_abrp: "+ Agregar token ABRP",
    logging: "Registro",
    general_log: "Nivel de registro general",
    api_log: "Nivel de registro de API",
    api_log_hint: "(llamadas de red por conector)",
    default_level: "predeterminado (hereda)",
    adv_logs: "Niveles por componente (avanzado)",
    log_col: "registro",
    api_col: "API",
    overrides_count: "{n} personalizados",
    save: "Guardar",
    brand: "Marca",
    data_source: "Fuente de datos",
    vin: "VIN",
    abrp_token: "Token ABRP",
    remove: "Eliminar",
    dashboard: "Panel",
    configuration: "Configuración",
    auto_source: "Automático (recomendado)",
    saving: "Guardando…",
    saved: "Guardado ({n} cuenta(s) de vehículo). Reinicia el addon para aplicar.",
    save_error: "No se pudo guardar: revisa los vehículos resaltados.",
    save_unreachable: "El complemento no respondió (HTTP {code}). Probablemente está detenido o reiniciándose: revisa su registro y recarga esta página.",
    error: "Error: {msg}",
    load_failed: "Error al cargar: {msg}",
    imported: "Configuración existente importada desde {path}. Revísala y luego guarda para tomar el control.",
    migrated: "Cambiado a EU Data Act (el acceso del fabricante está bloqueado para estas marcas): {brands}. Confirma y guarda.",
    preserved: "Conservado tal cual (gestionado en otro lugar, no editable aquí): {items}.",
    brand_required: "La marca es obligatoria",
    required_fields: "Obligatorios: {fields}"
  },
  pl: {
    sub: "Dodaj swoje pojazdy. Wybierz markę: odpowiednie źródło danych zostanie wybrane za Ciebie; wybór pojawia się tylko wtedy, gdy działa więcej niż jedno.",
    vehicles: "Pojazdy",
    add_vehicle: "+ Dodaj pojazd",
    required: "(wymagane)",
    optional: "(opcjonalne)",
    mqtt_hint: "Jak pojazdy pojawiają się w Home Assistant. Pozostaw puste, aby użyć domyślnych ustawień brokera Mosquitto w Home Assistant.",
    broker_host: "Host brokera",
    port: "Port",
    username: "Nazwa użytkownika",
    password: "Hasło",
    web_dashboard: "Panel internetowy",
    enable_webui: "Włącz panel internetowy CarConnectivity",
    login_user: "Użytkownik logowania",
    autologin_hint: "(użyj „autologin”, aby logować się automatycznie)",
    login_password: "Hasło logowania",
    send_abrp: "Wysyłaj dane do ABRP",
    add_abrp: "+ Dodaj token ABRP",
    logging: "Rejestrowanie",
    general_log: "Ogólny poziom dziennika",
    api_log: "Poziom dziennika API",
    api_log_hint: "(wywołania sieciowe na konektor)",
    default_level: "domyślny (dziedziczy)",
    adv_logs: "Poziomy według komponentu (zaawansowane)",
    log_col: "dziennik",
    api_col: "API",
    overrides_count: "{n} niestandardowe",
    save: "Zapisz",
    brand: "Marka",
    data_source: "Źródło danych",
    vin: "VIN",
    abrp_token: "Token ABRP",
    remove: "Usuń",
    dashboard: "Panel",
    configuration: "Konfiguracja",
    auto_source: "Automatycznie (zalecane)",
    saving: "Zapisywanie…",
    saved: "Zapisano ({n} konto(a) pojazdu). Uruchom ponownie dodatek, aby zastosować.",
    save_error: "Nie można zapisać: sprawdź wyróżnione pojazdy.",
    save_unreachable: "Dodatek nie odpowiedział (HTTP {code}). Prawdopodobnie jest zatrzymany lub uruchamia się ponownie: sprawdź jego dziennik, a następnie odśwież tę stronę.",
    error: "Błąd: {msg}",
    load_failed: "Nie udało się wczytać: {msg}",
    imported: "Zaimportowano istniejącą konfigurację z {path}. Sprawdź ją, a następnie zapisz, aby przejąć kontrolę.",
    migrated: "Przeniesiono do EU Data Act (dostęp producenta jest zablokowany dla tych marek): {brands}. Potwierdź i zapisz.",
    preserved: "Zachowano bez zmian (zarządzane gdzie indziej, tu nieedytowalne): {items}.",
    brand_required: "Marka jest wymagana",
    required_fields: "Wymagane: {fields}"
  },
  pt: {
    sub: "Adicione os seus veículos. Escolha a sua marca: a fonte de dados correta é selecionada para si; uma escolha só aparece quando mais do que uma funciona.",
    vehicles: "Veículos",
    add_vehicle: "+ Adicionar veículo",
    required: "(obrigatório)",
    optional: "(opcional)",
    mqtt_hint: "Como os veículos aparecem no Home Assistant. Deixe em branco para usar os valores predefinidos do broker Mosquitto do Home Assistant.",
    broker_host: "Anfitrião do broker",
    port: "Porta",
    username: "Nome de utilizador",
    password: "Palavra-passe",
    web_dashboard: "Painel web",
    enable_webui: "Ativar o painel web CarConnectivity",
    login_user: "Utilizador de início de sessão",
    autologin_hint: "(use “autologin” para iniciar sessão automaticamente)",
    login_password: "Palavra-passe de início de sessão",
    send_abrp: "Enviar dados para ABRP",
    add_abrp: "+ Adicionar token ABRP",
    logging: "Registo",
    general_log: "Nível de registo geral",
    api_log: "Nível de registo da API",
    api_log_hint: "(chamadas de rede por conector)",
    default_level: "predefinição (herda)",
    adv_logs: "Níveis por componente (avançado)",
    log_col: "registo",
    api_col: "API",
    overrides_count: "{n} personalizados",
    save: "Guardar",
    brand: "Marca",
    data_source: "Fonte de dados",
    vin: "VIN",
    abrp_token: "Token ABRP",
    remove: "Remover",
    dashboard: "Painel",
    configuration: "Configuração",
    auto_source: "Automático (recomendado)",
    saving: "A guardar…",
    saved: "Guardado ({n} conta(s) de veículo). Reinicie o addon para aplicar.",
    save_error: "Não foi possível guardar: verifique os veículos destacados.",
    save_unreachable: "O add-on não respondeu (HTTP {code}). Provavelmente está parado ou a reiniciar: consulte o seu registo e recarregue esta página.",
    error: "Erro: {msg}",
    load_failed: "Falha ao carregar: {msg}",
    imported: "Configuração existente importada de {path}. Reveja-a e depois guarde para assumir o controlo.",
    migrated: "Movido para EU Data Act (o acesso do fabricante está bloqueado para estas marcas): {brands}. Confirme e guarde.",
    preserved: "Mantido tal como está (gerido noutro local, não editável aqui): {items}.",
    brand_required: "A marca é obrigatória",
    required_fields: "Obrigatórios: {fields}"
  },
  no: {
    sub: "Legg til kjøretøyene dine. Velg merket: riktig datakilde velges for deg; et valg vises bare når mer enn ett fungerer.",
    vehicles: "Kjøretøy",
    add_vehicle: "+ Legg til kjøretøy",
    required: "(påkrevd)",
    optional: "(valgfritt)",
    mqtt_hint: "Hvordan kjøretøy vises i Home Assistant. La stå tomt for å bruke standardverdiene til Home Assistant Mosquitto-megleren.",
    broker_host: "Megler-vert",
    port: "Port",
    username: "Brukernavn",
    password: "Passord",
    web_dashboard: "Nettpanel",
    enable_webui: "Aktiver CarConnectivity-nettpanelet",
    login_user: "Påloggingsbruker",
    autologin_hint: "(bruk «autologin» for å logge inn automatisk)",
    login_password: "Påloggingspassord",
    send_abrp: "Send data til ABRP",
    add_abrp: "+ Legg til ABRP-token",
    logging: "Logging",
    general_log: "Generelt loggnivå",
    api_log: "API-loggnivå",
    api_log_hint: "(nettverkskall per kobling)",
    default_level: "standard (arver)",
    adv_logs: "Nivåer per komponent (avansert)",
    log_col: "logg",
    api_col: "API",
    overrides_count: "{n} tilpasset",
    save: "Lagre",
    brand: "Merke",
    data_source: "Datakilde",
    vin: "VIN",
    abrp_token: "ABRP-token",
    remove: "Fjern",
    dashboard: "Panel",
    configuration: "Konfigurasjon",
    auto_source: "Automatisk (anbefalt)",
    saving: "Lagrer…",
    saved: "Lagret ({n} kjøretøykonto(er)). Start tillegget på nytt for å bruke endringene.",
    save_error: "Kunne ikke lagre: sjekk de uthevede kjøretøyene.",
    save_unreachable: "Tillegget svarte ikke (HTTP {code}). Det er sannsynligvis stoppet eller starter på nytt: sjekk loggen, og last inn siden på nytt.",
    error: "Feil: {msg}",
    load_failed: "Kunne ikke laste inn: {msg}",
    imported: "Importerte din eksisterende konfigurasjon fra {path}. Se gjennom den, og lagre deretter for å overta.",
    migrated: "Flyttet til EU Data Act (produsenttilgang er blokkert for disse merkene): {brands}. Bekreft og lagre.",
    preserved: "Beholdt som den er (administreres et annet sted, kan ikke redigeres her): {items}.",
    brand_required: "Merke er påkrevd",
    required_fields: "Påkrevd: {fields}"
  }
};

var I18N_FIELDS = {
  en: {
    username: "Username / email",
    password: "Password",
    spin: "S-PIN",
    vin: "VIN",
    key_primary: "API key (primary)",
    key_secondary: "API key (secondary)",
    connected_volvo_vehicle_token: "Vehicle token",
    location_token: "Location token",
    interval: "Interval (s)",
    client_id: "Client ID",
    client_secret: "Client secret",
    locale: "Locale"
  },
  fr: {
    username: "Nom d’utilisateur / e-mail",
    password: "Mot de passe",
    spin: "S-PIN",
    vin: "VIN",
    key_primary: "Clé API (primaire)",
    key_secondary: "Clé API (secondaire)",
    connected_volvo_vehicle_token: "Jeton du véhicule",
    location_token: "Jeton de localisation",
    interval: "Intervalle (s)",
    client_id: "Client ID",
    client_secret: "Secret client",
    locale: "Langue régionale"
  },
  de: {
    username: "Benutzername / E-Mail",
    password: "Passwort",
    spin: "S-PIN",
    vin: "VIN",
    key_primary: "API-Schlüssel (primär)",
    key_secondary: "API-Schlüssel (sekundär)",
    connected_volvo_vehicle_token: "Fahrzeug-Token",
    location_token: "Standort-Token",
    interval: "Intervall (s)",
    client_id: "Client ID",
    client_secret: "Client-Secret",
    locale: "Gebietsschema"
  },
  it: {
    username: "Nome utente / email",
    password: "Password",
    spin: "S-PIN",
    vin: "VIN",
    key_primary: "Chiave API (primaria)",
    key_secondary: "Chiave API (secondaria)",
    connected_volvo_vehicle_token: "Token del veicolo",
    location_token: "Token di posizione",
    interval: "Intervallo (s)",
    client_id: "Client ID",
    client_secret: "Client secret",
    locale: "Lingua"
  },
  es: {
    username: "Nombre de usuario / correo",
    password: "Contraseña",
    spin: "S-PIN",
    vin: "VIN",
    key_primary: "Clave API (primaria)",
    key_secondary: "Clave API (secundaria)",
    connected_volvo_vehicle_token: "Token del vehículo",
    location_token: "Token de ubicación",
    interval: "Intervalo (s)",
    client_id: "Client ID",
    client_secret: "Secreto de cliente",
    locale: "Configuración regional"
  },
  pl: {
    username: "Nazwa użytkownika / e-mail",
    password: "Hasło",
    spin: "S-PIN",
    vin: "VIN",
    key_primary: "Klucz API (główny)",
    key_secondary: "Klucz API (dodatkowy)",
    connected_volvo_vehicle_token: "Token pojazdu",
    location_token: "Token lokalizacji",
    interval: "Interwał (s)",
    client_id: "Client ID",
    client_secret: "Sekret klienta",
    locale: "Ustawienia regionalne"
  },
  pt: {
    username: "Nome de utilizador / e-mail",
    password: "Palavra-passe",
    spin: "S-PIN",
    vin: "VIN",
    key_primary: "Chave de API (primária)",
    key_secondary: "Chave de API (secundária)",
    connected_volvo_vehicle_token: "Token do veículo",
    location_token: "Token de localização",
    interval: "Intervalo (s)",
    client_id: "Client ID",
    client_secret: "Segredo do cliente",
    locale: "Região"
  },
  no: {
    username: "Brukernavn / e-post",
    password: "Passord",
    spin: "S-PIN",
    vin: "VIN",
    key_primary: "API-nøkkel (primær)",
    key_secondary: "API-nøkkel (sekundær)",
    connected_volvo_vehicle_token: "Kjøretøy-token",
    location_token: "Posisjons-token",
    interval: "Intervall (s)",
    client_id: "Client ID",
    client_secret: "Klienthemmelighet",
    locale: "Regioninnstilling"
  }
};

var I18N_SOURCES = {
  en: {
    manufacturer: "Manufacturer account (live data + remote control)",
    eu_data_act: "EU Data Act (official, read-only)",
    auto: "Automatic (recommended)"
  },
  fr: {
    manufacturer: "Compte constructeur (données en direct + contrôle à distance)",
    eu_data_act: "EU Data Act (officiel, lecture seule)",
    auto: "Automatique (recommandé)"
  },
  de: {
    manufacturer: "Herstellerkonto (Live-Daten + Fernsteuerung)",
    eu_data_act: "EU Data Act (offiziell, schreibgeschützt)",
    auto: "Automatisch (empfohlen)"
  },
  it: {
    manufacturer: "Account del produttore (dati in tempo reale + controllo remoto)",
    eu_data_act: "EU Data Act (ufficiale, sola lettura)",
    auto: "Automatico (consigliato)"
  },
  es: {
    manufacturer: "Cuenta del fabricante (datos en vivo + control remoto)",
    eu_data_act: "EU Data Act (oficial, solo lectura)",
    auto: "Automático (recomendado)"
  },
  pl: {
    manufacturer: "Konto producenta (dane na żywo + zdalne sterowanie)",
    eu_data_act: "EU Data Act (oficjalne, tylko do odczytu)",
    auto: "Automatycznie (zalecane)"
  },
  pt: {
    manufacturer: "Conta do fabricante (dados em direto + controlo remoto)",
    eu_data_act: "EU Data Act (oficial, só de leitura)",
    auto: "Automático (recomendado)"
  },
  no: {
    manufacturer: "Produsentkonto (sanntidsdata + fjernstyring)",
    eu_data_act: "EU Data Act (offisiell, skrivebeskyttet)",
    auto: "Automatisk (anbefalt)"
  }
};

function i18nLang() {
  var supported = ["en", "fr", "de", "it", "es", "pl", "pt", "no"];
  var nav = (typeof navigator !== "undefined" && navigator.language) ? navigator.language : "en";
  var code = String(nav).slice(0, 2).toLowerCase();
  return supported.indexOf(code) !== -1 ? code : "en";
}

var I18N_LANG = i18nLang();

function t(key, params) {
  var table = I18N[I18N_LANG] || {};
  var str = (table[key] != null) ? table[key] : (I18N.en[key] != null ? I18N.en[key] : key);
  if (params && typeof str === "string") {
    str = str.replace(/\{(\w+)\}/g, function (m, k) {
      return (params[k] != null) ? params[k] : m;
    });
  }
  return str;
}

function tField(key, fallback) {
  var table = I18N_FIELDS[I18N_LANG] || {};
  if (table[key] != null) return table[key];
  if (I18N_FIELDS.en[key] != null) return I18N_FIELDS.en[key];
  return fallback;
}

function tSource(val, fallback) {
  var table = I18N_SOURCES[I18N_LANG] || {};
  if (table[val] != null) return table[val];
  if (I18N_SOURCES.en[val] != null) return I18N_SOURCES.en[val];
  return fallback;
}

function applyI18n(root) {
  var scope = root || document;
  var nodes = scope.querySelectorAll("[data-i18n]");
  for (var i = 0; i < nodes.length; i++) {
    nodes[i].textContent = t(nodes[i].getAttribute("data-i18n"));
  }
}

// EU Data Act read-only warning (shown in the top bar when that source is used).
I18N.en.eu_warning = "EU Data Act is read-only: remote control and vehicle images are no longer possible, and the location only comes for vehicles with a single user.";
I18N.fr.eu_warning = "EU Data Act est en lecture seule : le contrôle à distance et les images du véhicule ne sont plus possibles, et la localisation n'est fournie que pour les véhicules à utilisateur unique.";
I18N.de.eu_warning = "EU Data Act ist schreibgeschützt: Fernsteuerung und Fahrzeugbilder sind nicht mehr möglich, und der Standort wird nur für Fahrzeuge mit einem einzigen Nutzer geliefert.";
I18N.it.eu_warning = "EU Data Act è di sola lettura: il controllo remoto e le immagini del veicolo non sono più possibili, e la posizione arriva solo per i veicoli con un solo utente.";
I18N.es.eu_warning = "EU Data Act es de solo lectura: el control remoto y las imágenes del vehículo ya no son posibles, y la ubicación solo llega para vehículos con un único usuario.";
I18N.pl.eu_warning = "EU Data Act działa tylko do odczytu: zdalne sterowanie i zdjęcia pojazdu nie są już możliwe, a lokalizacja jest dostępna tylko dla pojazdów z jednym użytkownikiem.";
I18N.pt.eu_warning = "EU Data Act é só de leitura: o controlo remoto e as imagens do veículo já não são possíveis, e a localização só chega para veículos com um único utilizador.";
I18N.no.eu_warning = "EU Data Act er skrivebeskyttet: fjernstyring og kjøretøybilder er ikke lenger mulig, og posisjonen leveres bare for kjøretøy med én bruker.";

// Persistent "restart required" banner and its shortcut to the HA addon page
// (where the Restart and Logs buttons live).
I18N.en.restart_needed = "The saved configuration is not applied yet: restart the addon.";
I18N.fr.restart_needed = "La configuration enregistrée n’est pas encore appliquée : redémarrez l’addon.";
I18N.de.restart_needed = "Die gespeicherte Konfiguration ist noch nicht aktiv: Starten Sie das Addon neu.";
I18N.it.restart_needed = "La configurazione salvata non è ancora applicata: riavvia l’addon.";
I18N.es.restart_needed = "La configuración guardada aún no está aplicada: reinicia el addon.";
I18N.pl.restart_needed = "Zapisana konfiguracja nie została jeszcze zastosowana: uruchom ponownie dodatek.";
I18N.pt.restart_needed = "A configuração guardada ainda não está aplicada: reinicie o addon.";
I18N.no.restart_needed = "Den lagrede konfigurasjonen er ikke tatt i bruk ennå: start tillegget på nytt.";
I18N.en.restart_link = "Open the addon page (Restart / Logs)";
I18N.fr.restart_link = "Ouvrir la page de l’addon (Redémarrer / Journal)";
I18N.de.restart_link = "Addon-Seite öffnen (Neu starten / Protokoll)";
I18N.it.restart_link = "Apri la pagina dell’addon (Riavvia / Registro)";
I18N.es.restart_link = "Abrir la página del addon (Reiniciar / Registro)";
I18N.pl.restart_link = "Otwórz stronę dodatku (Uruchom ponownie / Dziennik)";
I18N.pt.restart_link = "Abrir a página do addon (Reiniciar / Registo)";
I18N.no.restart_link = "Åpne tilleggssiden (Start på nytt / Logg)";

// In-page confirmation when leaving the configuration with unsaved changes
// (used on the Dashboard tab, where the companion apps ignore beforeunload).
I18N.en.unsaved_confirm = "You have unsaved changes. Leave the page anyway?";
I18N.fr.unsaved_confirm = "Des modifications ne sont pas enregistrées. Quitter la page quand même ?";
I18N.de.unsaved_confirm = "Es gibt nicht gespeicherte Änderungen. Seite trotzdem verlassen?";
I18N.it.unsaved_confirm = "Ci sono modifiche non salvate. Uscire comunque dalla pagina?";
I18N.es.unsaved_confirm = "Hay cambios sin guardar. ¿Salir de la página de todos modos?";
I18N.pl.unsaved_confirm = "Masz niezapisane zmiany. Czy mimo to opuścić stronę?";
I18N.pt.unsaved_confirm = "Existem alterações não guardadas. Sair da página mesmo assim?";
I18N.no.unsaved_confirm = "Du har ulagrede endringer. Vil du forlate siden likevel?";

// Škoda public API (connector v0.13+): the manufacturer source asks for the
// MyŠkoda API key and the VIN list instead of the username/password login.
I18N_FIELDS.en.api_key = "API key (MyŠkoda app)";
I18N_FIELDS.fr.api_key = "Clé API (app MyŠkoda)";
I18N_FIELDS.de.api_key = "API-Schlüssel (MyŠkoda-App)";
I18N_FIELDS.it.api_key = "Chiave API (app MyŠkoda)";
I18N_FIELDS.es.api_key = "Clave API (app MyŠkoda)";
I18N_FIELDS.pl.api_key = "Klucz API (aplikacja MyŠkoda)";
I18N_FIELDS.pt.api_key = "Chave de API (app MyŠkoda)";
I18N_FIELDS.no.api_key = "API-nøkkel (MyŠkoda-appen)";
I18N_FIELDS.en.vins = "VIN(s), comma-separated";
I18N_FIELDS.fr.vins = "VIN (séparés par des virgules)";
I18N_FIELDS.de.vins = "VIN(s), durch Komma getrennt";
I18N_FIELDS.it.vins = "VIN (separati da virgola)";
I18N_FIELDS.es.vins = "VIN (separados por comas)";
I18N_FIELDS.pl.vins = "VIN (rozdzielone przecinkami)";
I18N_FIELDS.pt.vins = "VIN (separados por vírgulas)";
I18N_FIELDS.no.vins = "VIN-er (kommaseparert)";
I18N.en.skoda_public_api = "Official Škoda public API: create the API key in the MyŠkoda app (v8.16+) and list your VIN(s). Limits: 20 requests/hour, minimum interval 300 s; remote control covers climate and charging only.";
I18N.fr.skoda_public_api = "API publique officielle Škoda : créez la clé API dans l’app MyŠkoda (v8.16+) et listez vos VIN. Limites : 20 requêtes/heure, intervalle minimum 300 s ; le contrôle à distance couvre uniquement la climatisation et la charge.";
I18N.de.skoda_public_api = "Offizielle öffentliche Škoda-API: Erstellen Sie den API-Schlüssel in der MyŠkoda-App (v8.16+) und geben Sie Ihre VIN(s) an. Limits: 20 Anfragen/Stunde, Mindestintervall 300 s; Fernsteuerung nur für Klimatisierung und Laden.";
I18N.it.skoda_public_api = "API pubblica ufficiale Škoda: crea la chiave API nell’app MyŠkoda (v8.16+) ed elenca i tuoi VIN. Limiti: 20 richieste/ora, intervallo minimo 300 s; il controllo remoto copre solo climatizzazione e ricarica.";
I18N.es.skoda_public_api = "API pública oficial de Škoda: crea la clave API en la app MyŠkoda (v8.16+) e indica tus VIN. Límites: 20 solicitudes/hora, intervalo mínimo 300 s; el control remoto cubre solo climatización y carga.";
I18N.pl.skoda_public_api = "Oficjalne publiczne API Škody: utwórz klucz API w aplikacji MyŠkoda (v8.16+) i podaj swoje VIN-y. Limity: 20 zapytań/godzinę, minimalny interwał 300 s; zdalne sterowanie obejmuje tylko klimatyzację i ładowanie.";
I18N.pt.skoda_public_api = "API pública oficial da Škoda: crie a chave de API na app MyŠkoda (v8.16+) e indique os seus VIN. Limites: 20 pedidos/hora, intervalo mínimo de 300 s; o controlo remoto cobre apenas climatização e carregamento.";
I18N.no.skoda_public_api = "Offisiell offentlig Škoda-API: opprett API-nøkkelen i MyŠkoda-appen (v8.16+) og oppgi VIN-ene dine. Grenser: 20 forespørsler/time, minimumsintervall 300 s; fjernstyring dekker kun klima og lading.";

// Lucid connector: the refresh token (written by the add-on to its own file),
// its interval fields, remote commands, and the "get the token" helper.
(function () {
  var F = {
    en: { region: "Region (Lucid server)", refresh_token: "Refresh token", driving_interval: "Interval while driving (s)", sleep_interval: "Interval while asleep (s, max 900)",
          hide_vins: "Hidden VIN(s), comma-separated", commands: "Allow remote commands (lock, unlock, climate, charging…)" },
    fr: { region: "Région (serveur Lucid)", refresh_token: "Jeton de rafraîchissement", driving_interval: "Intervalle en roulant (s)", sleep_interval: "Intervalle en veille (s, max 900)",
          hide_vins: "VIN masqués (séparés par des virgules)", commands: "Autoriser les commandes à distance (verrouillage, déverrouillage, climatisation, charge…)" },
    de: { region: "Region (Lucid-Server)", refresh_token: "Refresh-Token", driving_interval: "Intervall während der Fahrt (s)", sleep_interval: "Intervall im Ruhezustand (s, max. 900)",
          hide_vins: "Ausgeblendete VIN(s), durch Komma getrennt", commands: "Fernbefehle erlauben (Verriegeln, Entriegeln, Klima, Laden…)" },
    it: { region: "Regione (server Lucid)", refresh_token: "Refresh token", driving_interval: "Intervallo in marcia (s)", sleep_interval: "Intervallo in sospensione (s, max 900)",
          hide_vins: "VIN nascosti (separati da virgola)", commands: "Consenti i comandi remoti (chiusura, apertura, clima, ricarica…)" },
    es: { region: "Región (servidor de Lucid)", refresh_token: "Token de actualización", driving_interval: "Intervalo en marcha (s)", sleep_interval: "Intervalo en reposo (s, máx. 900)",
          hide_vins: "VIN ocultos (separados por comas)", commands: "Permitir comandos remotos (bloqueo, desbloqueo, climatización, carga…)" },
    pl: { region: "Region (serwer Lucid)", refresh_token: "Token odświeżania", driving_interval: "Interwał podczas jazdy (s)", sleep_interval: "Interwał w uśpieniu (s, maks. 900)",
          hide_vins: "Ukryte VIN-y (rozdzielone przecinkami)", commands: "Zezwól na polecenia zdalne (zamykanie, otwieranie, klimatyzacja, ładowanie…)" },
    pt: { region: "Região (servidor Lucid)", refresh_token: "Token de atualização", driving_interval: "Intervalo em andamento (s)", sleep_interval: "Intervalo em repouso (s, máx. 900)",
          hide_vins: "VIN ocultos (separados por vírgulas)", commands: "Permitir comandos remotos (trancar, destrancar, climatização, carregamento…)" },
    no: { region: "Region (Lucid-server)", refresh_token: "Oppdateringstoken", driving_interval: "Intervall under kjøring (s)", sleep_interval: "Intervall i hvilemodus (s, maks 900)",
          hide_vins: "Skjulte VIN-er (kommaseparert)", commands: "Tillat fjernkommandoer (låse, låse opp, klima, lading…)" }
  };
  var M = {
    en: {
      lucid_note: "Lucid signs in with a refresh token: paste it, or get it below with your Lucid account. The add-on keeps it in its own file, never in carconnectivity.json. Remote commands stay off unless you tick the box. Pick the region of your Lucid account first: the token only works on that server.",
      region_us: "United States",
      region_eu: "Europe",
      region_me: "Middle East",
      region_sa: "Saudi Arabia",
      lucid_get_token: "Get the refresh token with my Lucid account",
      lucid_email: "Lucid account email",
      lucid_get_button: "Get the token",
      lucid_helper_hint: "Your email and password are sent once to this add-on, which asks Lucid for the token. They are not saved. “Log out of all devices” in the Lucid app revokes the token.",
      lucid_signing_in: "Signing in to Lucid…",
      lucid_token_ok: "Token received and filled in above. Save to apply.",
      lucid_err_missing: "Enter the email and the password of your Lucid account.",
      lucid_err_refused: "Lucid refused this email or password.",
      lucid_err_busy: "A sign-in just ran: wait a few seconds and try again.",
      lucid_err_rate_limited: "Lucid is limiting sign-ins for now: try again later.",
      lucid_err_unavailable: "The Lucid library is missing from this add-on build.",
      lucid_err_failed: "Could not get the token ({detail}).",
      lucid_err_unreachable: "The add-on did not answer: check the add-on log, then reload this page."
    },
    fr: {
      lucid_note: "Lucid se connecte avec un jeton de rafraîchissement : collez-le, ou obtenez-le ci-dessous avec votre compte Lucid. L’addon le garde dans un fichier à part, jamais dans carconnectivity.json. Les commandes à distance restent désactivées tant que la case n’est pas cochée. Choisissez d’abord la région de votre compte Lucid : le jeton ne fonctionne que sur ce serveur.",
      region_us: "États-Unis",
      region_eu: "Europe",
      region_me: "Moyen-Orient",
      region_sa: "Arabie saoudite",
      lucid_get_token: "Obtenir le jeton avec mon compte Lucid",
      lucid_email: "E-mail du compte Lucid",
      lucid_get_button: "Obtenir le jeton",
      lucid_helper_hint: "Votre e-mail et votre mot de passe sont envoyés une seule fois à cet addon, qui demande le jeton à Lucid. Ils ne sont pas enregistrés. « Se déconnecter de tous les appareils » dans l’app Lucid révoque le jeton.",
      lucid_signing_in: "Connexion à Lucid…",
      lucid_token_ok: "Jeton reçu et rempli ci-dessus. Enregistrez pour l’appliquer.",
      lucid_err_missing: "Saisissez l’e-mail et le mot de passe de votre compte Lucid.",
      lucid_err_refused: "Lucid a refusé cet e-mail ou ce mot de passe.",
      lucid_err_busy: "Une connexion vient d’avoir lieu : patientez quelques secondes et réessayez.",
      lucid_err_rate_limited: "Lucid limite les connexions pour le moment : réessayez plus tard.",
      lucid_err_unavailable: "La bibliothèque Lucid est absente de cette version de l’addon.",
      lucid_err_failed: "Impossible d’obtenir le jeton ({detail}).",
      lucid_err_unreachable: "L’addon n’a pas répondu : consultez le journal de l’addon, puis rechargez la page."
    },
    de: {
      lucid_note: "Lucid meldet sich mit einem Refresh-Token an: Fügen Sie es ein oder holen Sie es unten mit Ihrem Lucid-Konto. Das Addon speichert es in einer eigenen Datei, nie in carconnectivity.json. Fernbefehle bleiben aus, solange das Kästchen nicht angehakt ist. Wählen Sie zuerst die Region Ihres Lucid-Kontos: Das Token funktioniert nur auf diesem Server.",
      region_us: "USA",
      region_eu: "Europa",
      region_me: "Naher Osten",
      region_sa: "Saudi-Arabien",
      lucid_get_token: "Refresh-Token mit meinem Lucid-Konto holen",
      lucid_email: "E-Mail des Lucid-Kontos",
      lucid_get_button: "Token holen",
      lucid_helper_hint: "E-Mail und Passwort werden einmal an dieses Addon gesendet, das Lucid nach dem Token fragt. Sie werden nicht gespeichert. „Von allen Geräten abmelden“ in der Lucid-App widerruft das Token.",
      lucid_signing_in: "Anmeldung bei Lucid…",
      lucid_token_ok: "Token erhalten und oben eingetragen. Speichern, um es zu übernehmen.",
      lucid_err_missing: "Geben Sie E-Mail und Passwort Ihres Lucid-Kontos ein.",
      lucid_err_refused: "Lucid hat diese E-Mail oder dieses Passwort abgelehnt.",
      lucid_err_busy: "Gerade lief eine Anmeldung: Warten Sie einige Sekunden und versuchen Sie es erneut.",
      lucid_err_rate_limited: "Lucid begrenzt Anmeldungen derzeit: Versuchen Sie es später erneut.",
      lucid_err_unavailable: "Die Lucid-Bibliothek fehlt in diesem Addon-Build.",
      lucid_err_failed: "Token konnte nicht geholt werden ({detail}).",
      lucid_err_unreachable: "Das Addon hat nicht geantwortet: Prüfen Sie das Addon-Protokoll und laden Sie die Seite neu."
    },
    it: {
      lucid_note: "Lucid accede con un refresh token: incollalo oppure ottienilo qui sotto con il tuo account Lucid. L’addon lo conserva in un file a parte, mai in carconnectivity.json. I comandi remoti restano disattivati finché la casella non è spuntata. Scegli prima la regione del tuo account Lucid: il token funziona solo su quel server.",
      region_us: "Stati Uniti",
      region_eu: "Europa",
      region_me: "Medio Oriente",
      region_sa: "Arabia Saudita",
      lucid_get_token: "Ottieni il refresh token con il mio account Lucid",
      lucid_email: "E-mail dell’account Lucid",
      lucid_get_button: "Ottieni il token",
      lucid_helper_hint: "E-mail e password vengono inviate una sola volta a questo addon, che chiede il token a Lucid. Non vengono salvate. “Esci da tutti i dispositivi” nell’app Lucid revoca il token.",
      lucid_signing_in: "Accesso a Lucid…",
      lucid_token_ok: "Token ricevuto e inserito qui sopra. Salva per applicarlo.",
      lucid_err_missing: "Inserisci l’e-mail e la password del tuo account Lucid.",
      lucid_err_refused: "Lucid ha rifiutato questa e-mail o questa password.",
      lucid_err_busy: "Un accesso è appena stato eseguito: attendi qualche secondo e riprova.",
      lucid_err_rate_limited: "Lucid sta limitando gli accessi: riprova più tardi.",
      lucid_err_unavailable: "La libreria Lucid manca in questa build dell’addon.",
      lucid_err_failed: "Impossibile ottenere il token ({detail}).",
      lucid_err_unreachable: "L’addon non ha risposto: controlla il registro dell’addon, poi ricarica la pagina."
    },
    es: {
      lucid_note: "Lucid inicia sesión con un token de actualización: pégalo u obtenlo abajo con tu cuenta de Lucid. El addon lo guarda en un archivo propio, nunca en carconnectivity.json. Los comandos remotos siguen desactivados mientras la casilla no esté marcada. Elige primero la región de tu cuenta de Lucid: el token solo funciona en ese servidor.",
      region_us: "Estados Unidos",
      region_eu: "Europa",
      region_me: "Oriente Medio",
      region_sa: "Arabia Saudí",
      lucid_get_token: "Obtener el token de actualización con mi cuenta de Lucid",
      lucid_email: "Correo de la cuenta de Lucid",
      lucid_get_button: "Obtener el token",
      lucid_helper_hint: "Tu correo y tu contraseña se envían una sola vez a este addon, que pide el token a Lucid. No se guardan. «Cerrar sesión en todos los dispositivos» en la app de Lucid revoca el token.",
      lucid_signing_in: "Iniciando sesión en Lucid…",
      lucid_token_ok: "Token recibido y rellenado arriba. Guarda para aplicarlo.",
      lucid_err_missing: "Introduce el correo y la contraseña de tu cuenta de Lucid.",
      lucid_err_refused: "Lucid ha rechazado este correo o esta contraseña.",
      lucid_err_busy: "Se acaba de iniciar sesión: espera unos segundos y vuelve a intentarlo.",
      lucid_err_rate_limited: "Lucid está limitando los inicios de sesión: vuelve a intentarlo más tarde.",
      lucid_err_unavailable: "Falta la biblioteca de Lucid en esta versión del addon.",
      lucid_err_failed: "No se pudo obtener el token ({detail}).",
      lucid_err_unreachable: "El addon no ha respondido: revisa el registro del addon y recarga la página."
    },
    pl: {
      lucid_note: "Lucid loguje się tokenem odświeżania: wklej go albo pobierz poniżej za pomocą konta Lucid. Dodatek przechowuje go we własnym pliku, nigdy w carconnectivity.json. Polecenia zdalne pozostają wyłączone, dopóki pole nie jest zaznaczone. Najpierw wybierz region konta Lucid: token działa tylko na tym serwerze.",
      region_us: "Stany Zjednoczone",
      region_eu: "Europa",
      region_me: "Bliski Wschód",
      region_sa: "Arabia Saudyjska",
      lucid_get_token: "Pobierz token odświeżania za pomocą mojego konta Lucid",
      lucid_email: "E-mail konta Lucid",
      lucid_get_button: "Pobierz token",
      lucid_helper_hint: "E-mail i hasło są wysyłane jednorazowo do tego dodatku, który prosi Lucid o token. Nie są zapisywane. „Wyloguj ze wszystkich urządzeń” w aplikacji Lucid unieważnia token.",
      lucid_signing_in: "Logowanie do Lucid…",
      lucid_token_ok: "Token odebrany i wpisany powyżej. Zapisz, aby go zastosować.",
      lucid_err_missing: "Podaj e-mail i hasło konta Lucid.",
      lucid_err_refused: "Lucid odrzucił ten e-mail lub hasło.",
      lucid_err_busy: "Logowanie właśnie się odbyło: odczekaj kilka sekund i spróbuj ponownie.",
      lucid_err_rate_limited: "Lucid tymczasowo ogranicza logowania: spróbuj później.",
      lucid_err_unavailable: "W tej wersji dodatku brakuje biblioteki Lucid.",
      lucid_err_failed: "Nie udało się pobrać tokenu ({detail}).",
      lucid_err_unreachable: "Dodatek nie odpowiedział: sprawdź dziennik dodatku, a następnie odśwież stronę."
    },
    pt: {
      lucid_note: "A Lucid inicia sessão com um token de atualização: cole-o ou obtenha-o abaixo com a sua conta Lucid. O addon guarda-o num ficheiro próprio, nunca em carconnectivity.json. Os comandos remotos ficam desativados enquanto a caixa não estiver marcada. Escolha primeiro a região da sua conta Lucid: o token só funciona nesse servidor.",
      region_us: "Estados Unidos",
      region_eu: "Europa",
      region_me: "Médio Oriente",
      region_sa: "Arábia Saudita",
      lucid_get_token: "Obter o token de atualização com a minha conta Lucid",
      lucid_email: "E-mail da conta Lucid",
      lucid_get_button: "Obter o token",
      lucid_helper_hint: "O seu e-mail e a sua palavra-passe são enviados uma única vez a este addon, que pede o token à Lucid. Não são guardados. «Terminar sessão em todos os dispositivos» na app Lucid revoga o token.",
      lucid_signing_in: "A iniciar sessão na Lucid…",
      lucid_token_ok: "Token recebido e preenchido acima. Guarde para o aplicar.",
      lucid_err_missing: "Indique o e-mail e a palavra-passe da sua conta Lucid.",
      lucid_err_refused: "A Lucid recusou este e-mail ou esta palavra-passe.",
      lucid_err_busy: "Acabou de ser feito um início de sessão: aguarde alguns segundos e tente novamente.",
      lucid_err_rate_limited: "A Lucid está a limitar os inícios de sessão: tente mais tarde.",
      lucid_err_unavailable: "A biblioteca Lucid não existe nesta versão do addon.",
      lucid_err_failed: "Não foi possível obter o token ({detail}).",
      lucid_err_unreachable: "O addon não respondeu: consulte o registo do addon e recarregue a página."
    },
    no: {
      lucid_note: "Lucid logger inn med et oppdateringstoken: lim det inn, eller hent det nedenfor med Lucid-kontoen din. Tillegget lagrer det i en egen fil, aldri i carconnectivity.json. Fjernkommandoer er av så lenge boksen ikke er krysset av. Velg først regionen til Lucid-kontoen din: tokenet virker bare på den serveren.",
      region_us: "USA",
      region_eu: "Europa",
      region_me: "Midtøsten",
      region_sa: "Saudi-Arabia",
      lucid_get_token: "Hent oppdateringstokenet med Lucid-kontoen min",
      lucid_email: "E-post for Lucid-kontoen",
      lucid_get_button: "Hent token",
      lucid_helper_hint: "E-posten og passordet sendes én gang til dette tillegget, som ber Lucid om tokenet. De lagres ikke. «Logg ut av alle enheter» i Lucid-appen tilbakekaller tokenet.",
      lucid_signing_in: "Logger inn hos Lucid…",
      lucid_token_ok: "Token mottatt og fylt inn ovenfor. Lagre for å ta det i bruk.",
      lucid_err_missing: "Skriv inn e-post og passord for Lucid-kontoen din.",
      lucid_err_refused: "Lucid avviste denne e-posten eller dette passordet.",
      lucid_err_busy: "En innlogging ble nettopp kjørt: vent noen sekunder og prøv igjen.",
      lucid_err_rate_limited: "Lucid begrenser innlogginger for øyeblikket: prøv igjen senere.",
      lucid_err_unavailable: "Lucid-biblioteket mangler i denne versjonen av tillegget.",
      lucid_err_failed: "Kunne ikke hente tokenet ({detail}).",
      lucid_err_unreachable: "Tillegget svarte ikke: sjekk loggen til tillegget, og last inn siden på nytt."
    }
  };
  var lang;
  for (lang in F) { for (var fk in F[lang]) I18N_FIELDS[lang][fk] = F[lang][fk]; }
  for (lang in M) { for (var mk in M[lang]) I18N[lang][mk] = M[lang][mk]; }
})();
