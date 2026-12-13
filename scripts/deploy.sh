#!/bin/bash
# Build i wgranie na ct8 (FTP przez lftp). Dane: .env.deploy (FTP_URL, FTP_REMOTE_DIR).
set -e
cd "$(dirname "$0")/.."
[ -f .env.deploy ] || { echo "ERROR: .env.deploy not found"; exit 1; }
source .env.deploy
rm -rf dist && npm run build
lftp -e "set ftp:ssl-force true; set ssl:verify-certificate false; cd ${FTP_REMOTE_DIR}; lcd dist; mirror -R --delete --exclude-glob _data/ --verbose=1; quit" "${FTP_URL}"
echo "Deploy complete: https://konrad.malinowski.ct8.pl"
