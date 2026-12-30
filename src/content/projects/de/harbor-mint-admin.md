---
title: Harbor Mint Admin
order: 6
color: "#3EE8B0"
ink: dark
category: Entwicklung · Open Source
summary: Admin-Theme mit fertigen Bausteinen für React und Vue. Heller und dunkler Modus, Diagramme und Tabellen – installiert über npm.
lead: "Bausteine für Admin-Oberflächen und interne Werkzeuge: dunkelblaue Seitenleiste, ruhige Flächen und Mint als einziger Akzent. Für React und Vue, mit demselben Aussehen."
stack: [TypeScript, CSS, React, Vue]
availability: Open Source · MIT-Lizenz
status: Frühe Version · 0.1
repo: https://github.com/thaberkern/harbor-mint-admin
installLead: Für React 19 oder Vue ab 3.5.
install:
  - label: React
    code: npm install @harbor-mint/core @harbor-mint/react
  - label: Vue
    code: npm install @harbor-mint/core @harbor-mint/vue
image: ../../../assets/projects/hm-overview.jpg
imageAlt: Übersichtsseite der Harbor-Mint-Demo mit Kennzahlen und Diagrammen
gallery:
  - src: ../../../assets/projects/hm-dark.jpg
    alt: Dieselbe Übersichtsseite im dunklen Modus
    caption: Dunkler Modus, hier in der Vue-Demo
  - src: ../../../assets/projects/hm-users.jpg
    alt: Benutzerliste der Demo als Tabelle
    caption: Tabellen mit Suche, Filter und Seiten
  - src: ../../../assets/projects/hm-settings.jpg
    alt: Einstellungsseite der Demo mit Formularfeldern
    caption: Formulare, Reiter und Umschalter für das Erscheinungsbild
features:
  - title: Ein Theme, zwei Frameworks
    text: React- und Vue-Komponenten nutzen dieselben CSS-Klassen und sehen deshalb gleich aus.
  - title: Rund 30 Bausteine
    text: Vom Seitengerüst über Formulare, Tabellen und Dialoge bis zu Meldungen und Ladezuständen.
  - title: Diagramme inklusive
    text: Linien-, Balken- und Mini-Diagramme als reines SVG, ohne zusätzliche Diagramm-Bibliothek.
  - title: Hell und dunkel
    text: Folgt dem System, lässt sich umschalten und funktioniert auch für einzelne Bereiche einer Seite.
  - title: Tailwind ist optional
    text: Reines CSS genügt. Wer Tailwind 4 nutzt, bekommt die Farben über eine Brücke als Utility-Klassen.
  - title: Tastatur und Screenreader
    text: Aufgebaut auf nativen Dialogen, Popovers und Formularelementen des Browsers.
---

Harbor Mint ist aus der Oberfläche von StockHarbor entstanden und lässt sich jetzt in eigenen Projekten verwenden. Zur Laufzeit wird nur das jeweilige Framework gebraucht.

Ausprobieren geht direkt im Browser: in der [React-Demo](https://thaberkern.github.io/harbor-mint-admin/demo/react/index.html) oder der [Vue-Demo](https://thaberkern.github.io/harbor-mint-admin/demo/vue/index.html). Alle Komponenten beschreibt die [Dokumentation](https://thaberkern.github.io/harbor-mint-admin/) (auf Englisch).

Das Projekt ist noch jung: Bis Version 1.0 können sich Namen und Eigenschaften der Komponenten ändern.
