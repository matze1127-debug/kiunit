# Verbindliche Architekturvorgabe: kiunit
Stand: 16.12.2026 · Entwicklungsprojekt, keine Produktivfreigabe.

## Ziel
Eigenständige, vollständig deutschsprachige, lokal betreibbare, schlanke Unternehmens-Hosting-Plattform auf Basis von Insula (AGPL-3.0). Bedienung wie Hostinger: App auswählen, installieren, öffnen. Zwei Verwaltungsoberflächen (Administrator und Mandant), keine dritte Verwaltung. Administrator behält Mandanten-, Benutzer-, Rechte-, Cluster-, Integrations- und Katalogverwaltung. Keine künstliche 100-App-Grenze. Separater Katalog: https://github.com/matze1127-debug/ki-unit-insula-100 (Teststand; keine pauschale Installationsfreigabe).

## 1. Kern
Nur notwendige Komponenten: Plattform, Admin- und Mandantenpanel, Mandanten-/Benutzer-/Rechteverwaltung, Katalog, automatisierte Installation, Cluster/Ressourcen, Netzwerk/Ingress, DNS/Domain, Zertifikate (lokale CA und optional öffentliche ACME), Speicher, Mandantentrennung/Sicherheit, Grundüberwachung, Backup/Restore, signierte Plattformupdates. Jede weitere Komponente hinsichtlich CPU/RAM/Speicher und Abhängigkeiten prüfen. Keine Entfernung einer Schutzfunktion ohne gleichwertigen Ersatz. Lokales Routing, interne DNS-Zonen, eigene CA und Betrieb ohne zwingende öffentliche Cloud-Abhängigkeiten; vertrauenswürdige CA-Verteilung, keine TLS-Prüfungsumgehung.

## 2. Mail entkoppeln
Neuinstallation ohne Stalwart, SMTP/IMAP/POP3/JMAP-Server, Webmail, Mailbox-/Maildomainverwaltung, Spam/Antivirus, DNSBL/Deliverability, Mail-DNS/ACME, Mailcontainer/-datenbanken/-UI. Alle Bootstrap-, Upgrade-, Flux-, Backend-, DB-, Scheduler-, Backup-, DNS-, Firewall-, RBAC-, Monitoring- und Panel-Abhängigkeiten prüfen; fehlender Dienst darf weder Start blockieren noch Fehlerfluten erzeugen. Keine Datenlöschung oder Flux-Prune bestehender Mailressourcen. Bestehende Mailinstallation erst inventarisieren, exportieren, Wiederherstellung testen, gesonderten bestätigten Migrations-/Deinstallationsplan ausführen. Rollback vorsehen.

## 3. Optionale Benachrichtigungsintegration
Zentrale SMTP-Einstellungen in Admin > Integrationen (Unternehmensserver, Exchange, Microsoft 365, externe oder lokale SMTP-Dienste, unterstützte Authentifizierung/TLS). Ohne SMTP interne persistente Benachrichtigungen. Benutzeranlage und Ersteinrichtung ohne Mail; sichere Recovery über einmalige, kurzlebige, widerrufbare, gehashte Wiederherstellungs-/Einladungs-Tokens, Passkeys/Recovery-Codes und autorisierte Admin-Reset-Verfahren mit Step-up, Audit, Rate-Limits, Sitzungswiderruf und Mandantengrenzen. Keine Umgehung bestehender Authentifizierung.

## 4. Optionaler Mailserver
Reguläre App-Katalogeinträge für geeignete Mailserver/Webmail, mit Ressourcen, DB, Speicher, Zugangsschutz, autorisiertem DNS, TLS, Backup, Updates, Funktionstest, Mandantentrennung. Öffentliche Mailzustellung nur nach verständlicher Prüfung von MX/SPF/DKIM/DMARC, PTR, Ports, Erreichbarkeit und IP-Reputation. Installierter Mailserver kann nach expliziter Admin-Freigabe SMTP-Integration werden.

## 5. Weitere Dienste
VPN/WireGuard/NetBird, Ollama/KI, zusätzliche DB/Redis, Monitoring, externe Backup-Ziele, DMS, Dateifreigabe, Office, Kommunikation, Entwicklung als optionale Apps/Integrationen, sofern nicht für Kernfunktion nötig. Interne Abhängigkeiten vor Entfernung vollständig analysieren. Bestehende Daten, Netzwerkpolicy, Sicherheit und Updates erhalten. App-Abhängigkeiten automatisch bereitstellen oder vorhandene freigegebene Dienste verwenden.

## 6. Einheitliche Integration
Gemeinsames Integrationsregister für interne und externe Instanzen: SMTP, PostgreSQL, KI-Modellserver, Objektspeicher, OIDC, VPN. Typisierte Konfiguration, Zustandsprüfung, verschlüsselte Secrets, tenant-/app-spezifische Freigaben, minimal notwendige Rechte, Audit, Widerruf, Rotation, keine Weitergabe von Portalpasswörtern. Automatische Zuordnung ausschließlich für technische Abhängigkeiten oder ausdrücklich freigegebene Verbindungen. Keine Doppelkonfiguration: fachliche Modelle, Provider, MCP, API-Zugänge, Rollen, Workflows in jeweiliger App. Plattform übernimmt Route/Domain, HTTPS, Speicher, DB und individuelle Startzugänge; Tenant-E-Mail/Domain aus autorisiertem Kontext statt erneuter Eingaben. Katalog muss ohne Mengenlimit synchronisieren; Ressourcenlimits pro Tenant bleiben bestehen.

## 7. Abnahme (alle Punkte zwingend)
- Frische Installation ohne Mailserver und ohne unnötige Zusatzdienste auf isoliertem Cluster; Browser-Ersteinrichtung, Administrator-Anmeldung, Mandanten- und Benutzeranlage, sichere Wiederherstellung ohne E-Mail.
- Katalogimport, Synchronisierung, One-Click-Installation, DNS, lokale CA/TLS, Netzwerk- und Mandantentrennung, Backup, Restore, Plattformupdates.
- Interne Benachrichtigung ohne SMTP, nachträgliche SMTP-Anbindung, nachträgliche Mailserver-App und deren sichere Integration.
- Migrations-/Rollback-Probe für bestehende Maildaten; keine Datenverluste, keine automatische Löschung.
- Vergleich Original Insula gegen kiunit: gleiche VM/CPU/RAM/Disks/Version, gleiche Workloads, Warm-up und Messdauer, Idle und repräsentative Last; CPU, RAM working set/RSS, persistenter und Image-Speicher, Podanzahl dokumentieren. Keine Schätzwerte als Messergebnisse.
- Entfernte, entkoppelte, optionalisierte und beibehaltene Komponenten mit Begründung und Abhängigkeiten dokumentieren.
- Quellcode, Lizenz, reproduzierbare Builds, Tests und signierte eigene Releases; Produktivfreigabe erst nach vollständiger Abnahme.

Grundsatz: Nicht zwingend zum Betrieb notwendige Komponenten gehören in den Katalog oder die Integrationsverwaltung. Statische Änderungen sind keine Live-Installationsnachweise.
