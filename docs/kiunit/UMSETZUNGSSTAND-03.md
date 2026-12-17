# Umsetzung 03 – optionale SMTP-Benachrichtigungen

Im experimentellen Profil ohne integrierten Mailserver:
- Der Dispatcher prüft, ob der betreffende externe SMTP-Anbieter tatsächlich konfiguriert ist. Ohne Anbieter werden keine neuen SMTP-Jobs aus diesem Pfad erzeugt; externe Adressen werden als nicht zustellbar gemeldet, nicht anderen Benutzern zugeordnet.
- Für explizit geprüfte Betriebs-/Verfügbarkeitsereignisse wird bei fehlendem SMTP eine persistente In-App-Meldung vorgesehen. Bestehende Präferenzen, Empfänger- und Mandantengrenzen bleiben wirksam. Out-of-band-Kanäle bleiben optional erhalten. Die UI ist während eines Ausfalls nicht erreichbar; die Meldung kann erst danach gelesen werden.
- Alte interne Stalwart-Provider werden für Versand/Tests nicht verwendet; neue interne Provider können nicht angelegt werden. Legacy-Versand berücksichtigt den Schalter ebenfalls. Bestehende Konfigurationen bleiben gespeichert, keine automatische Migration oder Löschung.
- Reset-Links oder unbekannte E-Mail-Kategorien werden nicht automatisch in die Oberfläche kopiert. Sichere Wiederherstellung ohne E-Mail ist weiterhin offen. Bereits bestehende Queue-Jobs, Digest-Pfade, alle Templates und tatsächlicher SMTP-Versand müssen gesondert geprüft werden.
- Kompatibilitätsmodus ohne Schalter bleibt unverändert. Unit-Tests für die Kanalwahl ergänzt; kein Nachweis einer vollständigen Neuinstallation.
