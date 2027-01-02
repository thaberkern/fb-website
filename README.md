# fantastic-bits.de

Statische Website (Astro) für die Projekte Splidz, StockHarbor, TaskMage und SyncOpenCloud – auf Deutsch und Englisch.

## Lokal starten

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # fertige Seite in dist/
```

`dist/` ist reines HTML/CSS und kann auf jedem Webserver oder Static-Hoster liegen.

## Inhalte pflegen

| Was | Wo |
|---|---|
| Projekte | `src/content/projects/de/<slug>.md` und `…/en/<slug>.md` (gleicher Dateiname = gleiches Projekt) |
| Spiele | wie Projekte, mit `section: games` im Kopf der Datei |
| Publikationen | `src/content/publications/de/<slug>.md` und `…/en/<slug>.md` |
| Texte der Oberfläche, „Über mich“ | `src/i18n/ui.ts` |
| Impressum, Datenschutz | `src/pages/de/impressum.astro`, `…/datenschutz.astro` (und EN) |
| Screenshots, Cover | `public/images/…`, im Projekt als `image: /images/splidz.png` |

Die Felder eines Projekts oder einer Publikation stehen mit Erklärung in `src/content.config.ts`.

### Beispiel: Publikation

```markdown
---
kind: paper          # oder: book
title: Titel des Papers
year: 2025
venue: Name der Konferenz
authors: T. Haberkern, …
summary: Ein, zwei Sätze.
links:
  - { label: PDF, url: /papers/titel.pdf }
  - { label: DOI, url: https://doi.org/… }
---
```

Sobald die erste Datei existiert, zeigt die Seite „Publikationen“ sie an, und der Hinweis „Kommt bald“ verschwindet.

### Downloads

`downloads:` im Kopf eines Projekts zeigt einen Abschnitt „Herunterladen“, in dem der Hinweis auf Buy Me a Coffee immer
vor den Dateien steht. Die Links zeigen auf Dateien eines bestimmten GitHub-Releases. Bei einer neuen Version deshalb
Links, Version und Dateigröße in der DE- und EN-Datei anpassen (derzeit Men on the Ground und Talwind).

## Aufbau

- `src/views/` enthält die Seiten, `src/pages/de` und `src/pages/en` binden sie mit der Sprache ein.
- Schriften (Bricolage Grotesque, Inter) werden selbst ausgeliefert – keine Anfragen an Google.
- **Statistik:** [GoatCounter](https://fantastic-bits.goatcounter.com) ohne Cookies, eingebunden in `src/layouts/Base.astro`.
  `public/js/count.js` ist eine unveränderte Kopie von `https://gc.zgo.at/count.js`. Der Zählaufruf ist in der CSP in
  `public/.htaccess` und `deploy/nginx.conf` freigegeben. Aufrufe von localhost werden nicht gezählt; eigene Besuche
  schaltet `https://www.fantastic-bits.de/de/#toggle-goatcounter` ab (pro Browser).
- **Sprache:** `/` leitet nach Sprache weiter – zuerst nach der gemerkten Wahl (Cookie `lang`, gesetzt nur beim Klick
  auf DE/EN), sonst nach der bevorzugten Browsersprache (`Accept-Language`), sonst Englisch. Dieselbe Regel steht an drei
  Stellen und muss bei Änderungen überall angepasst werden: `public/.htaccess` (Apache, z.B. goneo),
  `deploy/nginx.conf` (Docker) und `src/pages/index.astro` (Rückfall im Browser). Alle anderen Seiten bleiben statisch
  und werden nie umgeleitet.

## Deploy zu goneo (GitHub Action)

`.github/workflows/deploy.yml` baut die Seite bei jedem Push auf `main` und spiegelt `dist/` per **FTPS**
(FTP mit TLS, Zertifikat wird geprüft) oder **SFTP** auf den goneo-Webspace. Bei Pull Requests wird nur
gebaut, nicht hochgeladen. Von Hand starten: GitHub → *Actions* → *Build & Deploy* → *Run workflow*; mit
*Nur anzeigen…* (Dry Run) sieht man vorab, was hochgeladen und gelöscht würde.

> **Achtung:** Der Upload löscht im Zielverzeichnis alles, was nicht im Build steht (außer `.well-known/`).
> `GONEO_PATH` muss deshalb ein Verzeichnis sein, das nur diese Seite enthält – am besten ein eigener
> FTP-Benutzer, der auf genau dieses Verzeichnis beschränkt ist. Beim ersten Mal den Dry Run nutzen.

**Einmalig einrichten** (GitHub → *Settings* → *Secrets and variables* → *Actions*, oder mit `gh`):

| Name | Art | Inhalt |
| --- | --- | --- |
| `GONEO_HOST` | Secret | FTP-/SFTP-Server laut goneo-Kundencenter |
| `GONEO_USER` | Secret | FTP-Benutzer |
| `GONEO_PASSWORD` | Secret | Passwort des FTP-Benutzers |
| `GONEO_PATH` | Variable | Zielverzeichnis, z.B. `/fantastic-bits.de` (Dokumentenwurzel der Domain) |
| `GONEO_PROTOCOL` | Variable | `ftps` (Standard) oder `sftp` (ab goneo-Tarif mit SSH) |
| `GONEO_KNOWN_HOSTS` | Secret | nur für SFTP: Ausgabe von `ssh-keyscan <host>` |

```bash
gh secret set GONEO_HOST
```

```bash
gh secret set GONEO_USER
```

```bash
gh secret set GONEO_PASSWORD
```

```bash
gh variable set GONEO_PATH --body "/fantastic-bits.de"
```

`gh secret set` fragt den Wert verdeckt ab, er landet so nicht in der Shell-History.

## Alternativ: eigener Server mit Docker

Die Seite läuft als kleiner Docker-Container (nginx, ohne root, schreibgeschützt) auf `127.0.0.1:8080`.
HTTPS übernimmt der Reverse Proxy davor.

**Einmalig:**

1. `cp deploy/server.env.example deploy/server.env` und `DEPLOY_HOST` (SSH-Ziel) eintragen.
2. Reverse Proxy auf dem Server einrichten – je nachdem, was dort schon läuft:
   - **Caddy:**
     ```
     www.fantastic-bits.de { reverse_proxy 127.0.0.1:8080 }
     fantastic-bits.de { redir https://www.fantastic-bits.de{uri} permanent }
     ```
   - **Traefik (Docker):** `docker-compose.traefik.example.yml` auf dem Server als
     `/opt/fantastic-bits/docker-compose.traefik.yml` ablegen und die `TRAEFIK_*`-Werte in
     `deploy/server.env` setzen. Der Container hängt sich dann ins Traefik-Netz, Port 8080 wird nicht geöffnet.
3. DNS: `fantastic-bits.de` und `www.fantastic-bits.de` zeigen auf den Server.

**Veröffentlichen:**

```bash
bash deploy/deploy.sh
```

Das Skript baut zur Probe lokal, lädt die Quellen per `rsync` hoch, baut das Image auf dem Server, während
die alte Version weiterläuft, schaltet um und prüft den Container. Antwortet er nicht, geht es automatisch
auf die vorherige Version zurück. Von Hand zurück: `bash deploy/deploy.sh --rollback`.
Die letzten drei Images bleiben auf dem Server.
