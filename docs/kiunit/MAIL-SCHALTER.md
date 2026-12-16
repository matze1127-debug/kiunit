# Umsetzungsschritt 1b: Mail-Schalter (Experiment)

- Integrierte Mail-Routen sowie ausgewählte Mail-Startup-/Scheduler-Blöcke in app.ts werden bei KIUNIT_INTEGRATED_MAIL_ENABLED=false nicht registriert/gestartet: Maildomains, DKIM, Webmail, Mailboxen, Mailstatistik, Mail-Convergence, Self-Heal, DNSBL/Health, Login-Passwort-Reaper, Principals-Sync, Archive, IMAPSync, Webmail- und Roundcube-Reconciler.
- Plesk-Migration und allgemeine Benachrichtigungsrouten/Email-Worker bleiben registriert. Externes SMTP muss separat validiert werden.
- Default bei fehlendem Schalter bleibt true, um eine bestehende Insula-Installation nicht unbemerkt zu verändern. Das experimentelle Produktionsoverlay setzt false.
- Keine DB-Migration, kein Löschen von Daten oder Ressourcen im Cluster.
- Nicht vollständig: weitere Mail-Reconciler (u.a. Snapshot, DR, PVC, Proxy), Lifecycle-Hooks, gemischte Backup-/DNS-Funktionen, Bootstrap, Firewall, Seed, UI, Recovery, Upgrades und zentrale Integrationen fehlen. Das Overlay ist ausdrücklich nicht installierbar freigegeben.
- Unit-Test prüft die Semantik des Schalters, nicht die vollständige Mailfreiheit. Typecheck und Live-Tests bleiben separate Abnahmekriterien.
