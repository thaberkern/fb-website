---
title: Mokka Barista
order: 5
color: "#5A3A26"
ink: light
category: Self-hosted · Open Source
summary: Dateien, Fotos, Aufgaben und Notizen auf dem eigenen Server, geschrieben in Rust. Mit Volltextsuche, WebDAV und Anschluss für KI-Agenten.
lead: Eine Cloud für den eigenen Server – Dateien, Fotos, Aufgaben und Notizen an einem Ort. Inspiriert von OpenCloud, kompatibel mit WebDAV-Clients und per Docker Compose installiert.
stack: [Rust, SQLite, tantivy, Docker Compose]
availability: Open Source · Apache-2.0
status: In Entwicklung · 0.33
repo: https://github.com/thaberkern/Mokka-Barista
install:
  - label: Linux & macOS · Docker Compose
    code: |-
      git clone https://github.com/thaberkern/mokka-barista.git
      cd mokka-barista
      ./scripts/install.sh
image: ../../../assets/projects/mb-photos.jpg
imageAlt: Photo Stream von Mokka Barista mit nach Tagen gruppierten Fotos und Zeitleiste im dunklen Modus
gallery:
  - src: ../../../assets/projects/mb-files.jpg
    alt: Dateibrowser mit Ordnern, Spaces und Papierkorb in der Seitenleiste
    caption: Dateien und gemeinsame Spaces
  - src: ../../../assets/projects/mb-tasks.jpg
    alt: Aufgabenliste mit Prioritäten, Fälligkeiten und geöffnetem Detailbereich
    caption: Aufgaben mit Listen, Fälligkeiten und Tags
  - src: ../../../assets/projects/mb-notes.jpg
    alt: Notiz in geteilter Ansicht mit Markdown links und Vorschau rechts
    caption: Notizen in Markdown mit Live-Vorschau
  - src: ../../../assets/projects/mb-search.jpg
    alt: Suchergebnisse mit markierten Treffern im Text
    caption: Volltextsuche mit markierten Fundstellen
features:
  - title: Dateien und Spaces
    text: Persönliche Dateien, gemeinsame Spaces und Freigaben an Personen oder Gruppen. Ganze Ordner hochladen, Gelöschtes aus dem Papierkorb zurückholen.
  - title: Photo Stream
    text: Fotos und Videos nach Aufnahmetag gruppiert, mit Zeitleiste zum schnellen Springen. Kameradaten und Aufnahmeort stehen direkt am Bild.
  - title: Aufgaben und Notizen
    text: Listen mit Fälligkeit, Priorität, Tags und verknüpften Dateien. Notizen in Markdown mit Checklisten und Bildern – beides lässt sich teilen.
  - title: Suche, die mitliest
    text: Findet Text in Office-Dateien und PDFs, dazu per Texterkennung in Scans und Fotos. Auf Wunsch erkennt eine lokale KI auch Bildinhalte.
  - title: Offen für Clients und KI
    text: WebDAV, fortsetzbare Uploads und OpenCloud-kompatible Schnittstellen. Ein MCP-Server gibt KI-Agenten Zugriff – mit begrenzten Rechten und Protokoll.
  - title: Office und Editoren
    text: Office-Dokumente in Collabora Online, Text und Markdown direkt im Browser. Hell oder dunkel, auf Deutsch und Englisch.
---

Mokka Barista ist für alle, die ihre Daten selbst hosten wollen. Kleine Rust-Dienste für Dateien, Weboberfläche, Vorschaubilder und Suche laufen zusammen per Docker Compose. Ein Sync-Client gleicht auf Wunsch einen lokalen Ordner in beide Richtungen ab.

Ein Installationsskript erzeugt die Konfiguration mit zufälligen Schlüsseln, baut die Dienste und startet sie. Skripte für Update, Backup und Wiederherstellung sind dabei. Für den Betrieb im Netz gehört der Server hinter einen Reverse Proxy mit TLS – wie das geht, erklärt die [Dokumentation](https://thaberkern.github.io/Mokka-Barista/) (auf Englisch).

Das Projekt befindet sich noch in Entwicklung. Mokka Barista ist ein unabhängiges Projekt und steht in keiner Verbindung zur OpenCloud GmbH.
