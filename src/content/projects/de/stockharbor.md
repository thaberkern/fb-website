---
title: StockHarbor
order: 2
color: "#0E7C7B"
ink: light
category: Finanzen · Self-hosted
summary: Persönlicher Portfolio-Tracker auf dem eigenen Server. Kurse, Dividenden und Wechselkurse laufen automatisch ein.
lead: Ein Portfolio-Tracker für den eigenen Server, der Renditen nachvollziehbar rechnet – über mehrere Depots und Währungen.
stack: [TypeScript, Next.js, Prisma, PostgreSQL, Docker]
availability: Closed Beta · bald verfügbar
status: Closed Beta · Bald verfügbar
image: ../../../assets/projects/sh-dashboard.jpg
imageAlt: StockHarbor-Dashboard mit Depotwert, Aufteilung, Wertentwicklung und Top-Movern
gallery:
  - src: ../../../assets/projects/sh-security.jpg
    alt: Wertpapierseite von Apple mit Renditeverlauf und eigenen Positionen
    caption: Jedes Wertpapier mit Rendite, Positionen und Dividenden
  - src: ../../../assets/projects/sh-transactions.jpg
    alt: Transaktionen nach Monaten gruppiert mit Steuern, Gebühren und Beträgen
    caption: Transaktionen nach Monaten, mit Steuern und Gebühren
  - src: ../../../assets/projects/sh-taxes.jpg
    alt: Steuerseite mit Gewinnen, Verlusten, Freibetrag und Freistellungsaufträgen
    caption: Steuerseite mit Freibetrag und Verlustvortrag
  - src: ../../../assets/projects/sh-recap.jpg
    alt: Karte aus dem Jahresrückblick mit der Rendite im Vergleich zum MSCI World
    caption: Das Börsenjahr als Story, mit oder ohne Beträge teilbar
features:
  - title: Alles aus Transaktionen
    text: Abrechnungen als PDF (z. B. Trade Republic) oder CSV-Export (z. B. Parqet) einlesen. Bestände, Einstand und Gewinne entstehen daraus nach FIFO – je Depot.
  - title: Ehrliche Renditen
    text: Zeitgewichtete Rendite (TTWROR) und persönlicher Zinsfuß (IZF), getrennt nach Kurs, Dividende, Gebühren und Steuern.
  - title: Dividenden
    text: Erhaltene Dividenden je Monat und Jahr, eine Prognose für die nächsten fünf Jahre und die Dividendenrendite im historischen Vergleich.
  - title: Steuern im Blick
    text: Eine eigene Steuerseite mit Freistellungsaufträgen und Erträgen aus weiteren Konten wie Tagesgeld. Offene Tranchen zeigen bei Krypto, ab wann ein Verkauf steuerfrei ist.
  - title: Alarme und Termine
    text: Kursalarme kommen als Push, sobald eine Position den Schwellwert überschreitet. Erinnerungen, Ex-Tage, Zahltage und Bilanztermine im Kalender.
  - title: Seiten nach Wunsch
    text: "Dashboard, Depot- und Wertpapierseite selbst zusammenstellen: Bereiche ein- und ausblenden und per Ziehen sortieren."
---

StockHarbor ist eine Alternative zu Portfolio-Diensten in der Cloud: Die Daten bleiben auf dem eigenen Server. Mehrere Depots und Währungen (EUR, USD, GBP) werden gemeinsam oder einzeln ausgewertet, die Aufteilung reicht bis in die Inhalte von ETFs.

Kurse, Dividenden und Wechselkurse laden im Hintergrund. Die Berechnungen sind mit Unit-Tests abgesichert und lassen sich jederzeit nachrechnen. Zum Jahresende fasst ein Rückblick das Börsenjahr als Story zusammen – mit Rendite gegen den MSCI World, bestem Monat und Lieblingen im Depot.
