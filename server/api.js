import express from 'express';
import { db } from './db.js';
import {
  requireAuth, requireAdminHeader, getSessionUser,
  setSessionCookie, clearSessionCookie,
  hashPassword, verifyPassword,
  checkLoginRateLimit, resetLoginRateLimit,
} from './auth.js';
import { sanitizeHtml, isValidSlug, slugify } from './sanitize.js';
import { upload } from './uploads.js';

export const apiApp = express();
apiApp.use(express.json({ limit: '1mb' }));

function clientIp(req) {
  return req.socket.remoteAddress || 'unknown';
}

function toPublicPage(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    metaDescription: row.meta_description,
    heroImage: row.hero_image,
    bodyHtml: row.body_html,
    gallery: JSON.parse(row.gallery || '[]'),
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// ---------- Auth ----------

apiApp.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'Username and password are required.' });

  const rateKey = `${clientIp(req)}:${String(username).toLowerCase()}`;
  if (!checkLoginRateLimit(rateKey)) {
    return res.status(429).json({ error: 'Too many attempts. Try again in a few minutes.' });
  }

  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user) return res.status(401).json({ error: 'Incorrect username or password.' });

  verifyPassword(password, user.password_hash).then((ok) => {
    if (!ok) return res.status(401).json({ error: 'Incorrect username or password.' });
    resetLoginRateLimit(rateKey);
    setSessionCookie(res, user, req);
    res.json({ username: user.username });
  });
});

apiApp.post('/api/auth/logout', (req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

apiApp.get('/api/auth/me', (req, res) => {
  const user = getSessionUser(req);
  if (!user) return res.status(401).json({ error: 'Not signed in.' });
  res.json({ username: user.username });
});

// ---------- Users (manage who can log in to the admin) ----------

apiApp.get('/api/users', requireAuth, (req, res) => {
  const rows = db.prepare('SELECT id, username, created_at FROM users ORDER BY created_at').all();
  res.json(rows);
});

apiApp.post('/api/users', requireAuth, requireAdminHeader, async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password || password.length < 8) {
    return res.status(400).json({ error: 'Username and an 8+ character password are required.' });
  }
  const exists = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (exists) return res.status(409).json({ error: 'That username is already taken.' });

  const hash = await hashPassword(password);
  const info = db.prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)').run(username, hash);
  res.status(201).json({ id: Number(info.lastInsertRowid), username });
});

apiApp.delete('/api/users/:id', requireAuth, requireAdminHeader, (req, res) => {
  const id = Number(req.params.id);
  if (id === req.user.id) return res.status(400).json({ error: "You can't delete your own account while signed in." });
  const count = db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
  if (count <= 1) return res.status(400).json({ error: 'At least one admin account must remain.' });
  db.prepare('DELETE FROM users WHERE id = ?').run(id);
  res.json({ ok: true });
});

// ---------- Pages: public read ----------

apiApp.get('/api/pages/public', (req, res) => {
  const rows = db.prepare(
    "SELECT * FROM pages WHERE status = 'published' ORDER BY updated_at DESC"
  ).all();
  res.json(rows.map(toPublicPage));
});

apiApp.get('/api/pages/public/:slug', (req, res) => {
  const row = db.prepare(
    "SELECT * FROM pages WHERE slug = ? AND status = 'published'"
  ).get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Page not found.' });
  res.json(toPublicPage(row));
});

// ---------- Pages: admin CRUD ----------

apiApp.get('/api/pages', requireAuth, (req, res) => {
  const rows = db.prepare('SELECT * FROM pages ORDER BY updated_at DESC').all();
  res.json(rows.map(toPublicPage));
});

apiApp.get('/api/pages/:id', requireAuth, (req, res) => {
  const row = db.prepare('SELECT * FROM pages WHERE id = ?').get(Number(req.params.id));
  if (!row) return res.status(404).json({ error: 'Page not found.' });
  res.json(toPublicPage(row));
});

function validatePagePayload(body, { isNew }) {
  const { title, slug, metaDescription, heroImage, bodyHtml, gallery, status } = body || {};
  if (!title || !String(title).trim()) return 'A title is required.';
  const finalSlug = slug ? slugify(slug) : slugify(title);
  if (!isValidSlug(finalSlug)) return 'The slug must be lowercase letters, numbers and hyphens only.';
  if (status && !['draft', 'published'].includes(status)) return 'Status must be "draft" or "published".';
  if (gallery && !Array.isArray(gallery)) return 'Gallery must be a list of image URLs.';
  return null;
}

apiApp.post('/api/pages', requireAuth, requireAdminHeader, (req, res) => {
  const error = validatePagePayload(req.body, { isNew: true });
  if (error) return res.status(400).json({ error });

  const { title, slug, metaDescription, heroImage, bodyHtml, gallery, status } = req.body;
  const finalSlug = slug ? slugify(slug) : slugify(title);

  const existing = db.prepare('SELECT id FROM pages WHERE slug = ?').get(finalSlug);
  if (existing) return res.status(409).json({ error: 'A page with that slug already exists.' });

  const info = db.prepare(`
    INSERT INTO pages (slug, title, meta_description, hero_image, body_html, gallery, status, created_by)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    finalSlug,
    title.trim(),
    metaDescription || '',
    heroImage || null,
    sanitizeHtml(bodyHtml),
    JSON.stringify(gallery || []),
    status === 'published' ? 'published' : 'draft',
    req.user.id,
  );

  const row = db.prepare('SELECT * FROM pages WHERE id = ?').get(Number(info.lastInsertRowid));
  res.status(201).json(toPublicPage(row));
});

apiApp.put('/api/pages/:id', requireAuth, requireAdminHeader, (req, res) => {
  const id = Number(req.params.id);
  const current = db.prepare('SELECT * FROM pages WHERE id = ?').get(id);
  if (!current) return res.status(404).json({ error: 'Page not found.' });

  const error = validatePagePayload(req.body, { isNew: false });
  if (error) return res.status(400).json({ error });

  const { title, slug, metaDescription, heroImage, bodyHtml, gallery, status } = req.body;
  const finalSlug = slug ? slugify(slug) : current.slug;

  if (finalSlug !== current.slug) {
    const clash = db.prepare('SELECT id FROM pages WHERE slug = ? AND id != ?').get(finalSlug, id);
    if (clash) return res.status(409).json({ error: 'A page with that slug already exists.' });
  }

  db.prepare(`
    UPDATE pages SET
      slug = ?, title = ?, meta_description = ?, hero_image = ?, body_html = ?,
      gallery = ?, status = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    finalSlug,
    title.trim(),
    metaDescription || '',
    heroImage || null,
    sanitizeHtml(bodyHtml),
    JSON.stringify(gallery || []),
    status === 'published' ? 'published' : 'draft',
    id,
  );

  const row = db.prepare('SELECT * FROM pages WHERE id = ?').get(id);
  res.json(toPublicPage(row));
});

apiApp.delete('/api/pages/:id', requireAuth, requireAdminHeader, (req, res) => {
  const info = db.prepare('DELETE FROM pages WHERE id = ?').run(Number(req.params.id));
  if (info.changes === 0) return res.status(404).json({ error: 'Page not found.' });
  res.json({ ok: true });
});

// ---------- Image uploads ----------

apiApp.post('/api/uploads', requireAuth, requireAdminHeader, (req, res) => {
  upload.array('files', 10)(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    const files = (req.files || []).map((f) => ({ url: `/uploads/${f.filename}` }));
    res.json({ files });
  });
});

// ---------- Fallbacks ----------

apiApp.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }));
apiApp.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on the server.' });
});
