import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { apiApp } from './server/api.js';
import { UPLOADS_DIR } from './server/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, 'dist');

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  execSync('npm run build', { cwd: __dirname, stdio: 'inherit' });
}

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

const gzipCache = new Map();

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let safePath;
  try {
    safePath = decodeURIComponent(urlPath);
  } catch {
    res.writeHead(400);
    res.end('Bad Request');
    return;
  }

  if (req.headers['x-forwarded-proto'] === 'http') {
    res.writeHead(301, { Location: `https://${req.headers.host}${req.url}` });
    return res.end();
  }
  res.setHeader('Strict-Transport-Security', 'max-age=31536000');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Content-Security-Policy-Report-Only', "default-src 'self'; connect-src 'self' https://api.emailjs.com; frame-src https://www.google.com https://maps.google.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; frame-ancestors 'self'");

  // The CMS API (login, pages, uploads) is a separate Express app, kept
  // out of the static file logic below so the existing caching,
  // compression and range-request behavior for the built site is
  // untouched. See server/api.js.
  if (safePath.startsWith('/api/')) {
    apiApp(req, res);
    return;
  }

  // Uploaded images live on disk under public/uploads, outside the Vite
  // build output, so they need their own (much simpler) static path.
  if (safePath.startsWith('/uploads/')) {
    const uploadPath = path.join(UPLOADS_DIR, safePath.slice('/uploads/'.length));
    if (!uploadPath.startsWith(UPLOADS_DIR) || !fs.existsSync(uploadPath) || fs.statSync(uploadPath).isDirectory()) {
      res.writeHead(404);
      return res.end('Not Found');
    }
    const uploadExt = path.extname(uploadPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': mimeTypes[uploadExt] || 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable',
    });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(uploadPath).pipe(res);
    return;
  }

  let filePath = path.join(distDir, safePath === '/' ? 'index.html' : safePath);
  if (!filePath.startsWith(distDir)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    if (path.extname(safePath)) {
      res.writeHead(404);
      return res.end('Not Found');
    }
    filePath = path.join(distDir, 'index.html');
  }

  res.setHeader('Cache-Control', filePath.endsWith('index.html') ? 'no-cache'
    : safePath.startsWith('/assets/') ? 'public, max-age=31536000, immutable'
    : 'public, max-age=86400');

  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';
  const stat = fs.statSync(filePath);
  const range = req.headers.range;

  if (range) {
    const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
    const start = parseInt(startStr, 10);
    const end = endStr ? parseInt(endStr, 10) : stat.size - 1;

    if (Number.isNaN(start) || start >= stat.size || end >= stat.size) {
      res.writeHead(416, { 'Content-Range': `bytes */${stat.size}` });
      res.end();
      return;
    }

    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': end - start + 1,
      'Content-Type': contentType,
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  const compressible = ['.html', '.js', '.mjs', '.css', '.json', '.svg'].includes(ext);
  if (compressible && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
    const key = `${filePath}:${stat.mtimeMs}`;
    if (!gzipCache.has(key)) gzipCache.set(key, zlib.gzipSync(fs.readFileSync(filePath), { level: 6 }));
    const body = gzipCache.get(key);
    res.writeHead(200, {
      'Content-Length': body.length,
      'Content-Type': contentType,
      'Content-Encoding': 'gzip',
      'Vary': 'Accept-Encoding',
    });
    return res.end(req.method === 'HEAD' ? undefined : body);
  }

  res.writeHead(200, {
    'Content-Length': stat.size,
    'Content-Type': contentType,
    'Accept-Ranges': 'bytes',
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  fs.createReadStream(filePath).pipe(res);
});

const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
