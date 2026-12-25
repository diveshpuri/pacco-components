import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const DATA_DIR = path.join(__dirname, '..', 'data');
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const DB_PATH = path.join(DATA_DIR, 'cms.db');

// node:sqlite ships with Node 22.5+ and needs no native build step or
// npm install, unlike better-sqlite3. It's still marked experimental by
// Node; it has worked reliably in testing, but keep an eye on Node's
// release notes if you upgrade Node versions.
export const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA journal_mode = WAL;');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS pages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    meta_description TEXT NOT NULL DEFAULT '',
    hero_image TEXT,
    body_html TEXT NOT NULL DEFAULT '',
    gallery TEXT NOT NULL DEFAULT '[]',
    status TEXT NOT NULL DEFAULT 'draft',
    section TEXT NOT NULL DEFAULT 'general',
    is_system INTEGER NOT NULL DEFAULT 0,
    route_path TEXT,
    parent_id INTEGER REFERENCES pages(id),
    sort_order INTEGER NOT NULL DEFAULT 0,
    page_type TEXT NOT NULL DEFAULT 'custom',
    content_json TEXT NOT NULL DEFAULT '{}',
    show_in_nav INTEGER NOT NULL DEFAULT 0,
    created_by INTEGER REFERENCES users(id),
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// Lightweight column migration for existing databases created before
// hierarchy/system-page/structured-content support was added.
const existingCols = new Set(
  db.prepare('PRAGMA table_info(pages)').all().map((c) => c.name)
);
if (!existingCols.has('section')) {
  db.exec("ALTER TABLE pages ADD COLUMN section TEXT NOT NULL DEFAULT 'general';");
}
if (!existingCols.has('is_system')) {
  db.exec('ALTER TABLE pages ADD COLUMN is_system INTEGER NOT NULL DEFAULT 0;');
}
if (!existingCols.has('route_path')) {
  db.exec('ALTER TABLE pages ADD COLUMN route_path TEXT;');
}
if (!existingCols.has('parent_id')) {
  db.exec('ALTER TABLE pages ADD COLUMN parent_id INTEGER REFERENCES pages(id);');
}
if (!existingCols.has('sort_order')) {
  db.exec('ALTER TABLE pages ADD COLUMN sort_order INTEGER NOT NULL DEFAULT 0;');
}
if (!existingCols.has('page_type')) {
  db.exec("ALTER TABLE pages ADD COLUMN page_type TEXT NOT NULL DEFAULT 'custom';");
}
if (!existingCols.has('content_json')) {
  db.exec("ALTER TABLE pages ADD COLUMN content_json TEXT NOT NULL DEFAULT '{}';");
}
if (!existingCols.has('show_in_nav')) {
  db.exec('ALTER TABLE pages ADD COLUMN show_in_nav INTEGER NOT NULL DEFAULT 0;');
}
