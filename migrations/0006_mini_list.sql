-- People who want to hear about the next mini session dates (/api/minis/, src/lib/mini-list.ts).
-- Site-specific: this table is not in the starter.
-- Copied from MINI_LIST_DDL in src/lib/mini-list.ts; mini-list.test.ts fails if the two differ,
-- so edit the DDL there and copy it here.
--
-- Apply it to the same CONTACT_DB database as 0001 to 0005:
--   npx wrangler d1 migrations apply erin-schmerr-photography-contact --remote
-- (locally: --local, see OPERATIONS.md "Email")

CREATE TABLE IF NOT EXISTS mini_list (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT,
  joined_at TEXT NOT NULL
);
