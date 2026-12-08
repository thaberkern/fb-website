#!/usr/bin/env bash
# Veröffentlicht die Seite auf dem eigenen Server.
#
#   bash deploy/deploy.sh             # bauen, hochladen, umschalten, prüfen
#   bash deploy/deploy.sh --rollback  # vorherige Version wieder starten
#
# Einstellungen: deploy/server.env (Vorlage: deploy/server.env.example).
# Auf dem Server werden nur Docker mit Compose und SSH-Zugang gebraucht.
set -euo pipefail

cd "$(dirname "$0")/.."
ENV_FILE=deploy/server.env
[[ -f $ENV_FILE ]] || { echo "Fehlt: $ENV_FILE (Vorlage: deploy/server.env.example)" >&2; exit 1; }
# shellcheck source=/dev/null
source "$ENV_FILE"
: "${DEPLOY_HOST:?DEPLOY_HOST fehlt in $ENV_FILE}"
DEPLOY_DIR=${DEPLOY_DIR:-/opt/fantastic-bits}

# Ruft remote.sh auf dem Server auf und reicht die Einstellungen durch
remote() {
  local vars
  vars=$(printf "%q " "WEB_PORT=${WEB_PORT:-8080}" "DOCKER_PREFIX=${DOCKER_PREFIX:-}" \
    "TRAEFIK_NETWORK=${TRAEFIK_NETWORK:-proxy}" "TRAEFIK_ENTRYPOINT=${TRAEFIK_ENTRYPOINT:-websecure}" \
    "TRAEFIK_CERTRESOLVER=${TRAEFIK_CERTRESOLVER:-letsencrypt}")
  ssh -o BatchMode=yes "$DEPLOY_HOST" "cd $(printf %q "$DEPLOY_DIR") && env $vars bash deploy/remote.sh $*"
}
tagfile() { ssh -o BatchMode=yes "$DEPLOY_HOST" "cat $(printf %q "$DEPLOY_DIR/.$1-tag") 2>/dev/null" || true; }
settag() { ssh -o BatchMode=yes "$DEPLOY_HOST" "echo $2 > $(printf %q "$DEPLOY_DIR/.$1-tag")"; }

start() { # <tag>
  remote up "$1" && settag current "$1"
  echo "→ Prüfe die Seite …"
  remote health
}

if [[ ${1:-} == --rollback ]]; then
  prev=$(tagfile previous)
  [[ -n $prev ]] || { echo "Keine vorherige Version bekannt." >&2; exit 1; }
  echo "→ Starte vorherige Version $prev …"
  start "$prev" && echo "✓ Version $prev ist online." && exit 0
  echo "✗ Auch die vorherige Version antwortet nicht." >&2; exit 1
fi

tag=$(date +%Y%m%d-%H%M%S)
if git rev-parse --short HEAD >/dev/null 2>&1; then tag="$tag-$(git rev-parse --short HEAD)"; fi

echo "→ Baue lokal zur Probe …"
npm run build >/dev/null

echo "→ Lade Quellen nach $DEPLOY_HOST:$DEPLOY_DIR …"
ssh -o BatchMode=yes "$DEPLOY_HOST" "mkdir -p $(printf %q "$DEPLOY_DIR")"
rsync -az --delete \
  --exclude node_modules --exclude dist --exclude .astro --exclude .git --exclude .claude \
  --exclude deploy/server.env --exclude /docker-compose.traefik.yml \
  --exclude /.previous-tag --exclude /.current-tag \
  ./ "$DEPLOY_HOST:$DEPLOY_DIR/"

echo "→ Baue Image fantastic-bits:$tag auf dem Server (die alte Version läuft weiter) …"
remote build "$tag"

current=$(tagfile current)
[[ -n $current ]] && settag previous "$current"

echo "→ Schalte um auf $tag …"
if start "$tag"; then
  echo "✓ Version $tag ist online."
  remote prune
else
  echo "✗ Version $tag antwortet nicht." >&2
  if [[ -n $current ]]; then
    echo "↩ Gehe zurück auf $current …" >&2
    start "$current" && echo "✓ Version $current läuft wieder." >&2
  fi
  exit 1
fi
