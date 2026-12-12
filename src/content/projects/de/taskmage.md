---
title: TaskMage
order: 3
color: "#5B3FD6"
ink: light
category: Produktivität · Open Source
summary: Aufgaben im Terminal und im Browser – als Liste oder Kanban. Gespeichert als Markdown, lesbar in jedem Editor und direkt nutzbar für KI-Agenten.
lead: Aufgabenverwaltung im Terminal, im Browser oder über einen KI-Agenten. Schnell wie die Kommandozeile, übersichtlich wie eine moderne App – und die Daten bleiben lesbares Markdown.
stack: [Rust, Ratatui]
availability: Open Source · MIT-Lizenz · Version 1.0
status: Version 1.0 · Jetzt verfügbar
repo: https://github.com/thaberkern/TaskMage
install:
  - label: macOS · Homebrew
    code: |-
      brew tap thaberkern/tap
      brew install taskmage
  - label: macOS & Linux · Cargo
    code: cargo install --git https://github.com/thaberkern/TaskMage.git
  - label: Claude Code · MCP-Server
    code: claude mcp add taskmage -- taskmage mcp
terminal: |-
  ▶ [ ] Build feature        !high
        #backend  📅 2026-12-31
    [ ] Write documentation  !low
        #docs
    [✓] Initial setup

  $ taskmage list --json
  $ taskmage serve
features:
  - title: Markdown als Speicher
    text: Aufgaben liegen in einer normalen .md-Datei – lesbar in Obsidian, Logseq oder VS Code und versionierbar mit Git. Änderungen von außen erscheinen sofort.
  - title: Liste und Kanban
    text: Mit 1 und 2 zwischen Liste und Board wechseln, Karten per Tastatur verschieben. Prioritäten, Tags und Fristen sortieren automatisch.
  - title: Web-Oberfläche
    text: Eingebaut ins Programm, ohne Node.js oder Internet. Kanban mit Drag & Drop, Suche und dieselben Funktionen wie im Terminal.
  - title: Für KI-Agenten
    text: Eigener MCP-Server und Befehle mit JSON-Ausgabe – Claude Code oder OpenCode legen Aufgaben an und haken sie ab, das Terminal zeigt es live.
  - title: Eigener Workflow
    text: Status-Pipeline frei definieren, umbenennen und sortieren – direkt in den Einstellungen.
  - title: 10 Themes, zwei Sprachen
    text: Fünf dunkle und fünf helle Farbschemata mit Live-Vorschau. Deutsch und Englisch, passend zur Systemsprache.
---

TaskMage verbindet die Geschwindigkeit des Terminals mit dem Komfort einer modernen Oberfläche. Mit Version 1.0 kommen eine Web-Oberfläche, eine REST-API und ein MCP-Server dazu – alles in einem Programm. Weil alles in Markdown liegt, bleibt nichts in einem proprietären Format gefangen.
