/* Momma Seasoned — zero-dependency static server.
   Serves clean URLs (/about, /services, /gallery, /booking) and .html files.
   Run: node server.js   (PORT env var supported, default 5173) */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('.', import.meta.url));
const PORT = process.env.PORT || 5173;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const CLEAN = {
  '/': 'index.html',
  '/about': 'about.html',
  '/services': 'services.html',
  '/menu': 'services.html',
  '/gallery': 'gallery.html',
  '/booking': 'booking.html',
  '/contact': 'booking.html',
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    let path = decodeURIComponent(url.pathname);

    if (CLEAN[path]) path = '/' + CLEAN[path];
    if (path.endsWith('/')) path += 'index.html';

    const filePath = normalize(join(ROOT, path));
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403).end('Forbidden');
      return;
    }

    const data = await readFile(filePath);
    const type = MIME[extname(filePath).toLowerCase()] || 'application/octet-stream';
    const isHtml = extname(filePath) === '.html';
    res.writeHead(200, {
      'Content-Type': type,
      'Cache-Control': isHtml ? 'no-cache' : 'public, max-age=86400',
    });
    res.end(data);
  } catch {
    try {
      const fallback = await readFile(join(ROOT, '404.html'));
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(fallback);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Page not found — Momma Seasoned');
    }
  }
});

server.listen(PORT, () => {
  console.log(`Momma Seasoned site running at http://localhost:${PORT}`);
});
