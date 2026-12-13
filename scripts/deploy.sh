#!/bin/bash
# Manual deploy from a local machine. CI does the same on every push to main.
# Needs: lftp, and FTP_HOST, FTP_USER, FTP_PASSWORD in the environment or in .env.deploy.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f .env.deploy ] && source .env.deploy
: "${FTP_HOST:?FTP_HOST not set}" "${FTP_USER:?FTP_USER not set}" "${FTP_PASSWORD:?FTP_PASSWORD not set}"
rm -rf dist && npm run build
LFTP_PASSWORD="$FTP_PASSWORD" lftp --env-password -u "$FTP_USER" -e "set ftp:ssl-force true; set ssl:verify-certificate false; cd public_html; lcd dist; mirror -R --delete --exclude-glob _data/ --verbose=1; quit" "ftp://$FTP_HOST:21"
echo "Deployed: https://konrad.malinowski.ct8.pl"
