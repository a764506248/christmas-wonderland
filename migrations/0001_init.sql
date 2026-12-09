CREATE TABLE IF NOT EXISTS calendars (
  code TEXT PRIMARY KEY,
  owner_name TEXT NOT NULL,
  theme TEXT NOT NULL DEFAULT 'aurora',
  opened_ids TEXT NOT NULL DEFAULT '[1,2,3,4]',
  wish TEXT NOT NULL DEFAULT '',
  gifts_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS wishes (
  id TEXT PRIMARY KEY,
  calendar_code TEXT,
  author TEXT NOT NULL,
  sticker TEXT NOT NULL,
  text TEXT NOT NULL,
  wrap_style TEXT NOT NULL DEFAULT 'gold',
  likes INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_wishes_created ON wishes (created_at DESC);
