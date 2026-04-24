#!/bin/sh
set -e

echo "Syncing database schema (prisma db push)..."
npx prisma db push

exec "$@"
