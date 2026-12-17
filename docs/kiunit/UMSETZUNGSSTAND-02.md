# Stand der zweiten Umsetzungsstufe
- Weitere ausschließlich mailspezifische Hintergrundprozesse (Restic, Snapshots, Mail-PVC-Reaper, DR, Migration, Proxy-/Listener-Konfiguration) im experimentellen Modus abgeschaltet. Allgemeine K8s-, Backup- und DNS-Scheduler bleiben erhalten.
- Mail-Hostname-Seeding, Mail-/Valkey-Secrets, Mail-CA-Spiegel und direkte Provisionierungsaufrufe im Bootstrap bedingt. Keine Datenlöschung oder Bestandsmigration.
- Bootstrap des Entwicklungsbranches blockiert reale Host-Änderungen bis zur eigenen Release-Kette und isolierten Abnahme. Insula-Upstream-Release darf nicht als kiunit ausgegeben werden.
- Admin > Integrationen verlinkt auf die vorhandene SMTP-Anbieterverwaltung, keine zweite Konfiguration. Brand-/Zeitzonen-Defaults für neue Installationen angepasst.
- Offen: verbleibende gemischte Mail-Abhängigkeiten, Firewall- und Flux-Manifest-Rendering, Lifecycle-Hooks, Mail-Defaultanbieter/Benachrichtigungsrouting, Panel-Funktionsflags, sichere Recovery, vollständige deutsche UI, One-Click-Datenfluss, Integrationsregister, lokale CA/DNS, eigene signierte Release-Kette, echte Neuinstallation und Ressourcenmessung.
- Die Änderungen sind experimentell; keine Freigabe und keine Aussage über vollständige Mailfreiheit.
