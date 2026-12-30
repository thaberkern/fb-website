# Screenshots für Splidz und StockHarbor

Die Bilder in `src/assets/projects/` stammen aus den echten Apps, aber aus **eigenen Demo-Datenbanken**:
`stockharbor_demo` (Postgres von StockHarbor, Port 5432) und `bravo_demo` (Postgres von Splidz, Port 5433; die
technischen Namen der App heißen weiter `bravo`). Deine eigenen Daten werden dabei nicht verwendet.

- `shoot.mjs` steuert das installierte Google Chrome ohne Fenster (doppelte Auflösung). Aufruf: `node shoot.mjs jobs.json`,
  jobs = `[{ "url", "out", "width", "height", "wait", "js", "theme" }]`. Mit `SPLIDZ_LOGIN=<datei>` meldet es sich bei Splidz an.
- `splidz-demo.mjs` legt ein Demo-Konto an und lädt 8 Wochen erfundene Läufe und Radfahrten (TCX) hoch.
  Das Passwort wird zufällig erzeugt und nur in `splidz-demo-login.json` (nicht versioniert) gespeichert.
- `thresholds.mjs` setzt Schwellenwerte, damit Splidz Belastung (TSS) und Form berechnet.
- Adressen über `SPLIDZ_API` (Standard `http://localhost:4000`) und `SPLIDZ_WEB` (Standard `http://localhost:3200`).

StockHarbor (im Projektordner):

```bash
DATABASE_URL=…/stockharbor_demo npm run seed:demo && npm run sync
DATABASE_URL=…/stockharbor_demo AUTH_DISABLED=true SYNC_INTERVAL_HOURS=0 npx next dev -p 3100
```

Splidz läuft dafür als eigene Instanz neben dem normalen Dev-Server (der Dev-Server lässt keine zweite Instanz zu):

- API (in `apps/api`): `DATABASE_URL=…/bravo_demo API_PORT=4100 WEB_ORIGIN=http://localhost:3300 QUEUE_MODE=inline
  STORAGE_DIR=<eigener Ordner> REDIS_URL=redis://localhost:6380/7 PUSH_ENABLED=false SMTP_HOST= node --import tsx src/server.ts`
- Web (in `apps/web`): `API_INTERNAL_URL=http://localhost:4100 npx next build && API_INTERNAL_URL=http://localhost:4100 npx next start --port 3300`
- Dann `SPLIDZ_API=http://localhost:4100 SPLIDZ_WEB=http://localhost:3300` für die Skripte setzen.

Die Bilder danach mit `sips -s format jpeg -s formatOptions 85 -Z 2400` nach `src/assets/projects/` übernehmen.

## Mokka Barista

Eigener Stack mit eigenen Volumes und Ports (3191/8190), aus den lokal gebauten Images `mokkabarista-*`. Die normale Instanz bleibt unberührt.

1. `docker compose -f mokka-compose.yaml up -d`
2. Demo-Fotos: `mokka-photo.html?<n>#<n>` für n = 0–25 in verschiedenen Größen mit `shoot.mjs` aufnehmen und mit `sips` in JPEG umwandeln.
3. `node mokka-demo.mjs <Foto-Ordner>` legt Dateien, Spaces, Aufgaben und Notizen an.
4. Anmeldung: Benutzer und Passwort stehen in `mokka-compose.yaml` (nur für die Demo). Seiten: `/browse`, `/browse/Photos`, `/tasks`, `/notes`, `/search?q=coffee`.
5. `docker compose -f mokka-compose.yaml down -v`
