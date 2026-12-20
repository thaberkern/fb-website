---
title: Mokka Barista
order: 5
color: "#5A3A26"
ink: light
category: Self-hosted · Open Source
summary: Dateiserver für den eigenen Server, geschrieben in Rust. Spaces, Freigaben, Volltextsuche und WebDAV – per Docker Compose installiert.
lead: Ein modularer Dateiserver für den eigenen Server – inspiriert von OpenCloud, kompatibel mit WebDAV-Clients und mit Docker Compose in wenigen Minuten aufgesetzt.
stack: [Rust, SQLite, tantivy, Docker Compose]
availability: Open Source · Apache-2.0
status: In Entwicklung
repo: https://github.com/thaberkern/Mokka-Barista
install:
  - label: Linux & macOS · Docker Compose
    code: |-
      git clone https://github.com/thaberkern/mokka-barista.git
      cd mokka-barista
      ./scripts/install.sh
image: ../../../assets/projects/mb-files-light.jpg
imageAlt: Dateibrowser von Mokka Barista mit persönlichen Ordnern und Spaces in der Seitenleiste
gallery:
  - src: ../../../assets/projects/mb-photos-grid-dark.jpg
    alt: Fotoordner in der Kachelansicht im dunklen Modus
    caption: Kachelansicht mit Vorschaubildern, hell oder dunkel
  - src: ../../../assets/projects/mb-markdown-editor.jpg
    alt: Markdown-Editor mit Syntaxhervorhebung im Browser
    caption: Text und Markdown direkt im Browser bearbeiten
  - src: ../../../assets/projects/mb-settings.jpg
    alt: Einstellungen mit Erscheinungsbild, Sprache und Adressen für Clients
    caption: Einstellungen mit den Adressen für WebDAV und Sync
  - src: ../../../assets/projects/mb-login-dark.jpg
    alt: Anmeldeseite im dunklen Modus
    caption: Anmeldung im dunklen Modus
features:
  - title: Eigene Dateien, eigener Server
    text: Persönliche Dateien, gemeinsame Spaces mit eigenen Farben, Favoriten und Freigaben an einzelne Personen oder Gruppen.
  - title: Passt zu vorhandenen Clients
    text: WebDAV, fortsetzbare Uploads per TUS sowie OpenCloud-kompatible Schnittstellen – gängige WebDAV- und OpenCloud-Clients können sich verbinden.
  - title: Moderne Weboberfläche
    text: Listen- und Kachelansicht, Hochladen per Drag-and-drop, Mehrfachauswahl, Detailleiste und Vorschau. Hell oder dunkel, auf Deutsch und Englisch.
  - title: Eingebaute Editoren
    text: Text und Markdown im Browser bearbeiten, wahlweise mit Syntax oder WYSIWYG. Office-Dokumente öffnen sich in Collabora Online.
  - title: Suche und Vorschaubilder
    text: Volltextsuche über Dateinamen und Inhalte, Vorschaubilder für Bilder und PDFs werden erzeugt und zwischengespeichert.
  - title: Mehrere Benutzer und Sync
    text: Passwörter mit Argon2id, Verwaltung von Benutzern und Gruppen, Rollen. Ein kleiner Sync-Client gleicht einen lokalen Ordner in beide Richtungen ab.
---

Mokka Barista ist ein Dateiserver für alle, die ihre Dateien selbst hosten wollen. Er besteht aus kleinen Rust-Diensten – Dateien und WebDAV, Weboberfläche, Vorschaubilder und Suche –, die zusammen per Docker Compose laufen.

Ein Installationsskript erzeugt die Konfiguration mit zufälligen Schlüsseln, baut die Dienste und startet sie. Skripte für Update, Backup und Wiederherstellung sind dabei. Für den Betrieb im Netz gehört der Server hinter einen Reverse Proxy mit TLS.

Das Projekt befindet sich noch in Entwicklung. Mokka Barista ist ein unabhängiges Projekt und steht in keiner Verbindung zur OpenCloud GmbH.
