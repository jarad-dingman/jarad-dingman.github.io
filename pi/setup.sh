#!/usr/bin/env bash
# Runs on the Pi, once. Started by: ./deploy.sh setup
set -euo pipefail
cd "$(dirname "$0")"

sudo apt-get update
sudo apt-get install -y nginx rsync

# Your user owns the folder, so deploys don't need sudo.
sudo mkdir -p /var/www/blog
sudo chown "$(id -un):$(id -gn)" /var/www/blog

sudo install -m 644 nginx.conf /etc/nginx/sites-available/blog
sudo ln -sf /etc/nginx/sites-available/blog /etc/nginx/sites-enabled/blog
# Turn off nginx's welcome page. The original stays in sites-available.
if [ -L /etc/nginx/sites-enabled/default ]; then
  sudo rm /etc/nginx/sites-enabled/default
fi

sudo nginx -t
sudo systemctl enable nginx
sudo systemctl reload-or-restart nginx
echo "The Pi is ready. Run ./deploy.sh to publish."
