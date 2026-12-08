#!/usr/bin/env bash
# Läuft auf dem Server (aufgerufen von deploy.sh): baut und startet eine Version.
#   bash deploy/remote.sh build <tag> | up <tag> | health
set -euo pipefail
cd "$(dirname "$0")/.."
DOCKER=${DOCKER_PREFIX:+$DOCKER_PREFIX }docker
files=(-f docker-compose.yml)
[[ -f docker-compose.traefik.yml ]] && files+=(-f docker-compose.traefik.yml)
export WEB_PORT=${WEB_PORT:-8080}
export TRAEFIK_NETWORK=${TRAEFIK_NETWORK:-proxy}
export TRAEFIK_ENTRYPOINT=${TRAEFIK_ENTRYPOINT:-websecure}
export TRAEFIK_CERTRESOLVER=${TRAEFIK_CERTRESOLVER:-letsencrypt}
export IMAGE_TAG=${2:-latest}

case ${1:-} in
  build) $DOCKER compose "${files[@]}" build ;;
  up)    $DOCKER compose "${files[@]}" up -d --no-build ;;
  health)
    for _ in $(seq 1 30); do
      status=$($DOCKER inspect --format '{{.State.Health.Status}}' fantastic-bits-web-1 2>/dev/null || true)
      [[ $status == healthy ]] && exit 0
      sleep 2
    done
    exit 1 ;;
  prune)
    $DOCKER images fantastic-bits --format '{{.Tag}}' | sort -r | tail -n +4 \
      | xargs -r -I{} $DOCKER rmi fantastic-bits:{} >/dev/null 2>&1 || true ;;
  *) echo "Aufruf: remote.sh build|up <tag> | health | prune" >&2; exit 2 ;;
esac
