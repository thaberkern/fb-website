# Screenshots für BRAVO und StockHarbor

Die Bilder in `src/assets/projects/` stammen aus den echten Apps, aber aus **eigenen Demo-Datenbanken**:
`stockharbor_demo` (Postgres von StockHarbor, Port 5432) und `bravo_demo` (Postgres von BRAVO, Port 5433).
Deine eigenen Daten werden dabei nicht verwendet.

- `shoot.mjs` steuert das installierte Google Chrome ohne Fenster (doppelte Auflösung). Aufruf: `node shoot.mjs jobs.json`,
  jobs = `[{ "url", "out", "width", "height", "wait", "js", "theme" }]`. Mit `BRAVO_LOGIN=<datei>` meldet es sich bei BRAVO an.
- `bravo-demo.mjs` legt auf `localhost:4000` ein Demo-Konto an und lädt 8 Wochen erfundene Läufe und Radfahrten (TCX) hoch.
  Das Passwort wird zufällig erzeugt und nur in `bravo-demo-login.json` (nicht versioniert) gespeichert.
- `thresholds.mjs` setzt Schwellenwerte, damit BRAVO Belastung (TSS) und Form berechnet.

StockHarbor (im Projektordner):

```bash
DATABASE_URL=…/stockharbor_demo npm run seed:demo && npm run sync
DATABASE_URL=…/stockharbor_demo AUTH_DISABLED=true SYNC_INTERVAL_HOURS=0 npx next dev -p 3100
```

BRAVO API (in `apps/api`) mit `DATABASE_URL=…/bravo_demo QUEUE_MODE=inline STORAGE_DIR=<eigener Ordner> REDIS_URL=redis://localhost:6380/7`,
Web wie gewohnt mit `npx next dev --port 3200`.

Die Bilder danach mit `sips -s format jpeg -s formatOptions 85 -Z 2400` nach `src/assets/projects/` übernehmen.
