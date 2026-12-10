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

CREATE TABLE IF NOT EXISTS gifts (
  code TEXT PRIMARY KEY,
  child_name TEXT NOT NULL,
  sender_name TEXT NOT NULL,
  theme TEXT NOT NULL DEFAULT 'aurora',
  toys TEXT NOT NULL DEFAULT '["snowglobe","musicbox","fireworks"]',
  sticker TEXT NOT NULL DEFAULT '🦌',
  note TEXT NOT NULL DEFAULT '',
  include_calendar INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS gift_notes (
  id TEXT PRIMARY KEY,
  gift_code TEXT NOT NULL,
  author TEXT NOT NULL,
  sticker TEXT NOT NULL DEFAULT '🎄',
  text TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_wishes_created ON wishes (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_gift_notes_code ON gift_notes (gift_code, created_at DESC);
