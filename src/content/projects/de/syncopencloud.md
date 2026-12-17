---
title: SyncOpenCloud
order: 4
color: "#042C53"
ink: light
category: macOS · Open Source
summary: Inoffizieller, nativer Mac-Client für OpenCloud. Spaces erscheinen direkt im Finder, Ordner werden einzeln synchronisiert.
lead: OpenCloud dort, wo Dateien auf dem Mac hingehören – im Finder. Mit Ordner-Synchronisation, die sich für jeden Ordner einzeln einstellen lässt.
stack: [Swift, File Provider, WebDAV, OpenID Connect]
availability: Open Source · Apache-2.0 · ab macOS 26
status: Frühe Version · 0.4
repo: https://github.com/thaberkern/SyncOpenCloud
download: https://github.com/thaberkern/SyncOpenCloud/releases/latest
image: ../../../assets/projects/soc-finder.png
imageAlt: Einstellungen von SyncOpenCloud mit zwei Spaces, Finder-Schalter und synchronisierten Ordnern
gallery:
  - src: ../../../assets/projects/soc-setup.png
    alt: Erster Schritt des Einrichtungsassistenten mit der Freigabe für das lokale Netzwerk
    caption: Ein Assistent führt durch die Einrichtung
  - src: ../../../assets/projects/soc-setup-done.png
    alt: Letzter Schritt des Einrichtungsassistenten mit dem Status aller Berechtigungen
    caption: Alle Berechtigungen auf einen Blick
features:
  - title: Spaces im Finder
    text: Jeder OpenCloud-Space kann als eigener Ort im Finder erscheinen. Dateien werden erst beim Öffnen geladen.
  - title: Speicherplatz im Griff
    text: Pro Space festlegen, ob Dateien auf dem Mac bleiben oder nach dem Upload durch einen Platzhalter ersetzt werden.
  - title: Ordner synchronisieren
    text: Beliebige Serverordner mit lokalen Ordnern verbinden – in beide Richtungen oder nur als Upload.
  - title: Umbenennen ohne Neu-Upload
    text: Umbenannte und verschobene Dateien werden auf der anderen Seite möglichst nur verschoben, nicht erneut übertragen.
  - title: Anmeldung im Browser
    text: Anmeldung per OpenID Connect. Die App sieht das Passwort nie, Zugangstoken liegen im Schlüsselbund.
  - title: Status und Protokoll
    text: Das Menüleisten-Symbol zeigt den Verbindungszustand, ein Protokoll erklärt Verbindungsfehler verständlich. Auf Deutsch und Englisch.
---

SyncOpenCloud verbindet den Mac mit einem OpenCloud-Server – nativ in Swift entwickelt, ohne fremde Bibliotheken und ohne Analysedienste. Die App spricht nur mit dem eigenen Server und dessen Anmeldedienst.

Das Projekt ist noch jung und bisher nur mit einem Server getestet. Die App kann Dateien auf dem Mac und auf dem Server ändern und löschen, ein Backup ist deshalb Pflicht.

Die App gibt es als DMG-Datei zum Herunterladen: öffnen, SyncOpenCloud in den Ordner „Programme“ ziehen und starten. Ein Assistent führt durch die Einrichtung. Der Quellcode steht auf GitHub.

SyncOpenCloud ist ein unabhängiges Projekt und steht in keiner Verbindung zur OpenCloud GmbH.
