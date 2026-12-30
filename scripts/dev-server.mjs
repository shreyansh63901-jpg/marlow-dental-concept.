import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT || 4173);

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

const apiHandlers = new Map();

async function loadHandler(name) {
  const filePath = path.join(ROOT, 'api', `${name}.js`);
  if (!fs.existsSync(filePath)) return null;
  if (!apiHandlers.has(name)) {
    const mod = await import(pathToFileURL(filePath).href);
    apiHandlers.set(name, mod.default);
  }
  return apiHandlers.get(name);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = url.pathname;

  if (pathname.startsWith('/api/')) {
    const name = pathname.slice(5).replace(/\/$/, '');
    if (!name || name.startsWith('_') || name.includes('..') || name.includes('/')) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json');
      return res.end(JSON.stringify({ error: 'Not found' }));
    }
    try {
      const handler = await loadHandler(name);
      if (!handler) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json');
        return res.end(JSON.stringify({ error: 'API route not found' }));
      }
      await handler(req, res);
    } catch (err) {
      console.error('API error:', err);
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Internal server error' }));
      }
    }
    return;
  }

  let filePath = path.join(ROOT, pathname === '/' ? 'index.html' : decodeURIComponent(pathname));
  if (!filePath.startsWith(ROOT)) {
    res.statusCode = 403;
    return res.end('Forbidden');
  }
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // SPA clean-URL fallback
    const cleanRoutes = new Set(['/treatments', '/team', '/results', '/reviews', '/consultation']);
    if (cleanRoutes.has(pathname) || pathname === '/') {
      filePath = path.join(ROOT, 'index.html');
    } else {
      res.statusCode = 404;
      return res.end('Not found');
    }
  }

  const ext = path.extname(filePath).toLowerCase();
  res.statusCode = 200;
  res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Marlow Dental dev server listening at http://127.0.0.1:${PORT}`);
});
