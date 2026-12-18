#!/bin/sh
set -e

# DATABASE_URL looks like "file:/data/prod.db" - strip the scheme to get a path.
DB_PATH="${DATABASE_URL#file:}"

# A brand-new database (no file yet) means this is the first run.
FRESH=0
[ -f "$DB_PATH" ] || FRESH=1

# Keep the schema in sync. Safe to run on every deploy (additive by default).
npx prisma db push --skip-generate

# Seed the demo data (admin + students + rooms) only once, on first boot.
if [ "$FRESH" -eq 1 ]; then
  echo "Fresh database detected - seeding initial data..."
  npm run seed
fi

# Run the backend exactly like development does: ts-node in transpile-only mode.
# The project has never been compiled to dist/ (tsc reports pre-existing type
# errors), so running from source is the only correct way to start it.
exec node --require ts-node/register/transpile-only src/server.ts
