#!/bin/sh
# Restores a backup into an EMPTY database, never over existing data:
#   DATABASE_URL=…/new_empty_database BACKUP_PASSPHRASE=… sh apps/api/scripts/restore.sh /other-disk/hlj-2026-12-27.dump.gpg
set -eu
umask 077
: "${DATABASE_URL:?}" "${BACKUP_PASSPHRASE:?}" "${1:?backup file}"
tables=$(psql "$DATABASE_URL" -Atc "select count(*) from pg_tables where schemaname not in ('pg_catalog','information_schema')")
[ "$tables" = 0 ] || { echo "The target database is not empty ($tables tables)" >&2; exit 1; }
work=$(mktemp -d); GNUPGHOME=$work; export GNUPGHOME
trap 'rm -rf "$work"' EXIT
printf '%s' "$BACKUP_PASSPHRASE" | gpg --batch --quiet --pinentry-mode loopback --passphrase-fd 0 --decrypt -o "$work/db.dump" "$1"
pg_restore --no-owner --no-privileges --exit-on-error -d "$DATABASE_URL" "$work/db.dump"
echo "Restored $1"
