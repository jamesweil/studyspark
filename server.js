'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');

const PORT = Number.parseInt(process.env.PORT || '8080', 10);
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_DIR = path.resolve(__dirname, 'public');
const STARTED_AT = new Date().toISOString();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
};

const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.svg', '.txt']);

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function resolveStaticPath(urlPath) {
  const safePath = decodeURIComponent(urlPath.split('?')[0]);
  const relative = safePath === '/' ? 'index.html' : safePath.replace(/^\/+/, '');
  const fullPath = path.resolve(PUBLIC_DIR, relative);
  if (!fullPath.startsWith(PUBLIC_DIR + path.sep) && fullPath !== PUBLIC_DIR) {
    return null;
  }
  return fullPath;
}

const server = http.createServer((req, res) => {
  const method = req.method || 'GET';
  const reqUrl = req.url || '/';
  const pathname = reqUrl.split('?')[0];

  if (pathname === '/health' || pathname === '/healthz') {
    return sendJson(res, 200, {
      status: 'ok',
      service: 'studyspark',
      startedAt: STARTED_AT,
      uptimeSeconds: Math.round(process.uptime()),
    });
  }

  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, { ...SECURITY_HEADERS, Allow: 'GET, HEAD' });
    return res.end('Method Not Allowed');
  }

  let filePath = resolveStaticPath(reqUrl);
  if (!filePath) {
    res.writeHead(403, SECURITY_HEADERS);
    return res.end('Forbidden');
  }

  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      // SPA fallback for extension-less routes
      if (!path.extname(pathname)) {
        filePath = path.join(PUBLIC_DIR, 'index.html');
        return serveFile(filePath, req, res);
      }
      res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not Found');
    }
    return serveFile(filePath, req, res);
  });
});

function serveFile(filePath, req, res) {
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Internal Server Error');
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheControl = ext === '.html' ? 'public, max-age=60' : 'public, max-age=3600';
    const acceptEncoding = String(req.headers['accept-encoding'] || '');

    const headers = {
      ...SECURITY_HEADERS,
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      Vary: 'Accept-Encoding',
    };

    if (COMPRESSIBLE.has(ext) && acceptEncoding.includes('gzip')) {
      zlib.gzip(content, (zErr, zipped) => {
        if (zErr) {
          headers['Content-Length'] = content.length;
          res.writeHead(200, headers);
          return res.end(req.method === 'HEAD' ? undefined : content);
        }
        headers['Content-Encoding'] = 'gzip';
        headers['Content-Length'] = zipped.length;
        res.writeHead(200, headers);
        res.end(req.method === 'HEAD' ? undefined : zipped);
      });
      return;
    }

    headers['Content-Length'] = content.length;
    res.writeHead(200, headers);
    res.end(req.method === 'HEAD' ? undefined : content);
  });
}

server.listen(PORT, HOST, () => {
  console.log(`StudySpark web service listening on http://${HOST}:${PORT}`);
});

function shutdown(signal) {
  console.log(`Received ${signal}, shutting down gracefully...`);
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 5000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
