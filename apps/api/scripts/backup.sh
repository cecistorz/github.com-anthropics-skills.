#!/bin/sh
# Daily encrypted copy of the database, kept for 14 days. It is stored only after it has been decrypted and read back.
# Schedule it once a day, on a machine that does not host the database:
#   DATABASE_URL=… BACKUP_PASSPHRASE=… BACKUP_DIR=/other-disk sh apps/api/scripts/backup.sh
# Needs pg_dump (same major version as the server) and gpg.
set -eu
umask 077
: "${DATABASE_URL:?}" "${BACKUP_DIR:?}" "${BACKUP_PASSPHRASE:?}"
[ "${#BACKUP_PASSPHRASE}" -ge 16 ] || { echo "BACKUP_PASSPHRASE needs at least 16 characters" >&2; exit 1; }
work=$(mktemp -d); GNUPGHOME=$work; export GNUPGHOME
trap 'rm -rf "$work"' EXIT
crypt() { printf '%s' "$BACKUP_PASSPHRASE" | gpg --batch --quiet --pinentry-mode loopback --passphrase-fd 0 "$@"; }

file="$BACKUP_DIR/hlj-$(date +%F).dump.gpg"
mkdir -p "$BACKUP_DIR"
pg_dump -Fc -f "$work/db.dump" "$DATABASE_URL"
crypt --yes --symmetric --cipher-algo AES256 -o "$file.partial" "$work/db.dump"
crypt --decrypt -o "$work/check.dump" "$file.partial"
cmp -s "$work/db.dump" "$work/check.dump"
pg_restore --list "$work/check.dump" >/dev/null
mv "$file.partial" "$file"
find "$BACKUP_DIR" -maxdepth 1 -name 'hlj-20??-??-??.dump.gpg' -mtime +13 -delete
echo "Backup written and verified: $file"
