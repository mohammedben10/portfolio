import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, relative, resolve, sep } from 'node:path';

const root = resolve('out');
const notFoundPage = join(root, '404.html');
const basePath = '/portfolio/';
const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

function respondWithFile(response, file, status = 200) {
  const stats = statSync(file);
  response.writeHead(status, {
    'Content-Length': stats.size,
    'Content-Type': mimeTypes[extname(file)] ?? 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff',
  });
  createReadStream(file).pipe(response);
}

function notFound(response) {
  respondWithFile(response, notFoundPage, 404);
}

createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  if (pathname === '/portfolio') {
    response.writeHead(308, { Location: basePath }).end();
    return;
  }
  if (!pathname.startsWith(basePath)) {
    notFound(response);
    return;
  }

  const requestedPath = resolve(root, pathname.slice(basePath.length));
  const relativePath = relative(root, requestedPath);
  if (relativePath.startsWith(`..${sep}`) || relativePath === '..') {
    notFound(response);
    return;
  }

  let file = requestedPath;
  try {
    if (statSync(file).isDirectory()) file = join(file, 'index.html');
    statSync(file);
  } catch {
    notFound(response);
    return;
  }

  if (request.method === 'HEAD') {
    const stats = statSync(file);
    response.writeHead(200, {
      'Content-Length': stats.size,
      'Content-Type': mimeTypes[extname(file)] ?? 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
    }).end();
    return;
  }

  respondWithFile(response, file);
}).listen(4174, '127.0.0.1', () => {
  console.log('Serving out/ at http://127.0.0.1:4174/portfolio/');
});
