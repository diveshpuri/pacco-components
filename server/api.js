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
import { SECTION_KEYS } from './siteSections.js';
import { seedMainPages } from './seedPages.js';

seedMainPages();

export const apiApp = express();
apiApp.use(express.json({ limit: '1mb' }));

function clientIp(req) {
  return req.socket.remoteAddress || 'unknown';
}

function toPublicPage(row) {
  let content = {};
  try {
    content = JSON.parse(row.content_json || '{}');
  } catch {
    content = {};
  }
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    metaDescription: row.meta_description,
    heroImage: row.hero_image,
    bodyHtml: row.body_html,
    gallery: JSON.parse(row.gallery || '[]'),
    status: row.status,
    section: row.section || 'general',
    isSystem: Boolean(row.is_system),
    routePath: row.route_path || `/pages/${row.slug}`,
    parentId: row.parent_id ?? null,
    sortOrder: row.sort_order ?? 0,
    pageType: row.page_type || 'custom',
    content,
    showInNav: Boolean(row.show_in_nav),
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

apiApp.get('/api/site/page/:slug', (req, res) => {
  const row = db.prepare(
    "SELECT * FROM pages WHERE slug = ? AND status = 'published'"
  ).get(req.params.slug);
  if (!row) return res.status(404).json({ error: 'Page not found.' });
  res.json(toPublicPage(row));
});

apiApp.get('/api/site/nav', (req, res) => {
  const rows = db.prepare(
    "SELECT id, slug, title, route_path, parent_id, sort_order, section, is_system FROM pages WHERE status = 'published' ORDER BY sort_order ASC, title ASC"
  ).all();
  res.json(rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    routePath: r.route_path || `/pages/${r.slug}`,
    parentId: r.parent_id ?? null,
    sortOrder: r.sort_order ?? 0,
    section: r.section || 'general',
    isSystem: Boolean(r.is_system),
  })));
});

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
  const { title, slug, metaDescription, heroImage, bodyHtml, gallery, status, section } = body || {};
  if (!title || !String(title).trim()) return 'A title is required.';
  const finalSlug = slug ? slugify(slug) : slugify(title);
  if (!isValidSlug(finalSlug)) return 'The slug must be lowercase letters, numbers and hyphens only.';
  if (status && !['draft', 'published'].includes(status)) return 'Status must be "draft" or "published".';
  if (section && !SECTION_KEYS.includes(section)) return 'Invalid section selected.';
  if (gallery && !Array.isArray(gallery)) return 'Gallery must be a list of image URLs.';
  return null;
}

apiApp.post('/api/pages', requireAuth, requireAdminHeader, (req, res) => {
  const error = validatePagePayload(req.body, { isNew: true });
  if (error) return res.status(400).json({ error });

  const { title, slug, metaDescription, heroImage, bodyHtml, gallery, status, section, parentId, showInNav, sortOrder, content } = req.body;
  const finalSlug = slug ? slugify(slug) : slugify(title);
  const finalSection = section && SECTION_KEYS.includes(section) ? section : 'general';
  const finalParentId = parentId ? Number(parentId) : null;
  let routePath = `/pages/${finalSlug}`;
  if (finalParentId) {
    const parent = db.prepare('SELECT route_path, section FROM pages WHERE id = ?').get(finalParentId);
    if (parent && parent.route_path && parent.route_path !== '/') {
      routePath = `${parent.route_path.replace(/\/$/, '')}/${finalSlug}`;
    }
  }

  const existing = db.prepare('SELECT id FROM pages WHERE slug = ?').get(finalSlug);
  if (existing) return res.status(409).json({ error: 'A page with that slug already exists.' });

  const info = db.prepare(`
    INSERT INTO pages (
      slug, title, meta_description, hero_image, body_html, gallery,
      status, section, is_system, route_path, parent_id, sort_order,
      page_type, content_json, show_in_nav, created_by
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, 'custom', ?, ?, ?)
  `).run(
    finalSlug,
    title.trim(),
    metaDescription || '',
    heroImage || null,
    sanitizeHtml(bodyHtml),
    JSON.stringify(gallery || []),
    status === 'published' ? 'published' : 'draft',
    finalSection,
    routePath,
    finalParentId,
    Number(sortOrder) || 0,
    JSON.stringify(content || {}),
    showInNav === false ? 0 : 1,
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

  const { title, slug, metaDescription, heroImage, bodyHtml, gallery, status, section, parentId, showInNav, sortOrder, content } = req.body;
  const finalSlug = current.is_system ? current.slug : (slug ? slugify(slug) : current.slug);
  const finalSection = section && SECTION_KEYS.includes(section) ? section : (current.section || 'general');
  const finalParentId = current.is_system ? null : (parentId !== undefined ? (parentId ? Number(parentId) : null) : current.parent_id);

  let finalRoutePath = current.route_path;
  if (!current.is_system) {
    finalRoutePath = `/pages/${finalSlug}`;
    if (finalParentId) {
      const parent = db.prepare('SELECT route_path FROM pages WHERE id = ?').get(finalParentId);
      if (parent && parent.route_path && parent.route_path !== '/') {
        finalRoutePath = `${parent.route_path.replace(/\/$/, '')}/${finalSlug}`;
      }
    }
  }

  if (finalSlug !== current.slug) {
    const clash = db.prepare('SELECT id FROM pages WHERE slug = ? AND id != ?').get(finalSlug, id);
    if (clash) return res.status(409).json({ error: 'A page with that slug already exists.' });
  }

  const finalContentJson = content !== undefined ? JSON.stringify(content) : (current.content_json || '{}');

  db.prepare(`
    UPDATE pages SET
      slug = ?, title = ?, meta_description = ?, hero_image = ?, body_html = ?,
      gallery = ?, status = ?, section = ?, parent_id = ?, route_path = ?,
      sort_order = ?, content_json = ?, show_in_nav = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(
    finalSlug,
    title.trim(),
    metaDescription || '',
    heroImage || null,
    sanitizeHtml(bodyHtml),
    JSON.stringify(gallery || []),
    status === 'published' ? 'published' : 'draft',
    finalSection,
    finalParentId,
    finalRoutePath,
    sortOrder !== undefined ? (Number(sortOrder) || 0) : (current.sort_order || 0),
    finalContentJson,
    showInNav !== undefined ? (showInNav ? 1 : 0) : (current.show_in_nav || 0),
    id,
  );

  const row = db.prepare('SELECT * FROM pages WHERE id = ?').get(id);
  res.json(toPublicPage(row));
});

apiApp.delete('/api/pages/:id', requireAuth, requireAdminHeader, (req, res) => {
  const id = Number(req.params.id);
  const current = db.prepare('SELECT is_system FROM pages WHERE id = ?').get(id);
  if (!current) return res.status(404).json({ error: 'Page not found.' });
  if (current.is_system) return res.status(400).json({ error: 'Main site pages cannot be deleted.' });

  db.prepare('DELETE FROM pages WHERE id = ?').run(id);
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
