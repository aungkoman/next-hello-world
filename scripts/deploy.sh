#!/usr/bin/env bash
set -euo pipefail

root="$HOME/qr-menu"
release=$(pwd -P)
[[ "$release" == "$root/releases/"* && -s "$root/shared/.env" ]]
command -v pm2 >/dev/null
node -e 'if (Number(process.versions.node.split(".")[0]) < 24) process.exit(1)'

mkdir -p "$root/shared/uploads"
ln -s "$root/shared/.env" .env
ln -s "$root/shared/uploads" uploads
export NEXT_TELEMETRY_DISABLED=1
npm ci --include=dev
npm run build
npm run db:migrate

previous=$(readlink "$root/current" || true)
start_release() {
  if pm2 describe qr-menu >/dev/null 2>&1; then
    pm2 delete qr-menu || return 1
  fi
  pm2 start "$1/ecosystem.config.js" || return 1
  curl -fsS --max-time 10 --retry 8 --retry-delay 2 --retry-all-errors \
    "http://127.0.0.1:${PORT:-3000}/menu" -o /dev/null
}

if ! start_release "$release"; then
  echo "Release failed its health check" >&2
  if [[ -n "$previous" ]]; then
    start_release "$previous"
    pm2 save
  fi
  exit 1
fi
ln -sfn "$release" "$root/current"
pm2 save
