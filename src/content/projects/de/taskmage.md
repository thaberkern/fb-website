---
title: TaskMage
order: 3
color: "#5B3FD6"
ink: light
category: Produktivität · Open Source
summary: Aufgaben im Terminal – als Liste oder Kanban. Gespeichert als Markdown, lesbar in jedem Editor und versionierbar mit Git.
lead: Aufgabenverwaltung im Terminal. Schnell wie die Kommandozeile, übersichtlich wie eine moderne App – und deine Daten bleiben lesbares Markdown.
stack: [Rust, Ratatui]
availability: Open Source · MIT-Lizenz
repo: https://github.com/thaberkern/TaskMage
install:
  - label: macOS · Homebrew
    code: |-
      brew tap thaberkern/tap
      brew install taskmage
  - label: macOS & Linux · Cargo
    code: cargo install --git https://github.com/thaberkern/TaskMage.git
terminal: |-
  ▶ [ ] Build feature        !high
        #backend  📅 2026-12-12
    [ ] Write documentation  !low
        #docs
    [✓] Initial setup
features:
  - title: Markdown als Speicher
    text: Aufgaben liegen in einer normalen .md-Datei. Lesbar in Obsidian, Logseq oder VS Code und versionierbar mit Git.
  - title: Liste und Kanban
    text: Mit 1 und 2 zwischen Liste und Board wechseln. Karten per Tastatur zwischen Status-Spalten schieben.
  - title: Eigener Workflow
    text: Status-Pipeline frei definieren, umbenennen und sortieren – direkt in den Einstellungen.
  - title: Prioritäten, Tags, Fristen
    text: Farbige Badges für Prioritäten, Tags und Fälligkeiten. Sortiert nach Status, Priorität und Datum.
  - title: Deutsch und Englisch
    text: Erkennt die Systemsprache und legt passende Vorlagen an. In den Einstellungen umschaltbar.
  - title: Flexibles Layout
    text: Liste und Detailansicht nebeneinander oder untereinander – je nach Fenstergröße.
---

TaskMage verbindet die Geschwindigkeit des Terminals mit dem Komfort einer modernen Oberfläche. Weil alles in Markdown liegt, bleibt nichts in einem proprietären Format gefangen.
