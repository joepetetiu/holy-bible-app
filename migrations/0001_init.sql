-- The Holy Bible — Cloudflare D1 Schema (Migration 0001)
-- Stores the 35-edition Bible catalog, 73-book metadata, and cross-device user study sync

CREATE TABLE IF NOT EXISTS bible_editions (
  id TEXT PRIMARY KEY,
  lang TEXT NOT NULL,
  lang_label TEXT NOT NULL,
  pill_label TEXT NOT NULL,
  short_code TEXT NOT NULL,
  edition_name TEXT NOT NULL,
  region TEXT NOT NULL,
  dir TEXT NOT NULL DEFAULT 'ltr',
  psalm_system TEXT NOT NULL DEFAULT 'hebrew',
  has_deuterocanon INTEGER NOT NULL DEFAULT 0,
  total_books INTEGER NOT NULL,
  total_chapters INTEGER NOT NULL,
  total_verses INTEGER NOT NULL,
  bundle_bytes INTEGER NOT NULL DEFAULT 0,
  bundle_path TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_bible_editions_region ON bible_editions(region);
CREATE INDEX IF NOT EXISTS idx_bible_editions_lang ON bible_editions(lang);

CREATE TABLE IF NOT EXISTS bible_books (
  id TEXT PRIMARY KEY,
  ord INTEGER NOT NULL,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  testament TEXT NOT NULL,
  section TEXT NOT NULL,
  is_deuterocanon INTEGER NOT NULL DEFAULT 0,
  chapters_standard INTEGER NOT NULL DEFAULT 0,
  chapters_full INTEGER NOT NULL DEFAULT 0,
  intro TEXT NOT NULL DEFAULT ''
);

CREATE INDEX IF NOT EXISTS idx_bible_books_ord ON bible_books(ord);
CREATE INDEX IF NOT EXISTS idx_bible_books_testament ON bible_books(testament, is_deuterocanon);

CREATE TABLE IF NOT EXISTS user_study_sync (
  sync_code TEXT PRIMARY KEY,
  payload_json TEXT NOT NULL,
  bookmarks_count INTEGER NOT NULL DEFAULT 0,
  highlights_count INTEGER NOT NULL DEFAULT 0,
  notes_count INTEGER NOT NULL DEFAULT 0,
  read_chapters_count INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_user_study_sync_updated ON user_study_sync(updated_at);
