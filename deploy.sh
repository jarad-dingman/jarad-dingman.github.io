#!/usr/bin/env bash
# ./deploy.sh setup   prepare the Pi (once)
# ./deploy.sh         build the site and copy it to the Pi
set -euo pipefail
cd "$(dirname "$0")"

if [ ! -f .deploy.env ]; then
  echo "Missing .deploy.env. Run: cp .deploy.env.example .deploy.env, then edit it." >&2
  exit 1
fi
source .deploy.env
: "${PI_SSH:?Set PI_SSH in .deploy.env}" "${BLOG_URL:?Set BLOG_URL in .deploy.env}"

case "${1:-}" in
  setup)
    ssh "$PI_SSH" 'mkdir -p ~/blog-setup'
    scp pi/setup.sh pi/nginx.conf "$PI_SSH:blog-setup/"
    ssh -t "$PI_SSH" 'bash ~/blog-setup/setup.sh'
    ;;
  "")
    zola build --base-url "$BLOG_URL"
    rsync -az --delete public/ "$PI_SSH:/var/www/blog/"
    echo "Published to $BLOG_URL"
    ;;
  *)
    echo "Usage: ./deploy.sh [setup]" >&2
    exit 1
    ;;
esac
