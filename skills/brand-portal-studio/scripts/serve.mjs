#!/usr/bin/env node
// Shows a folder in the browser, on this computer only.   node serve.mjs <project or site folder> [port]
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { join, resolve, extname, sep } from 'node:path';
let dir = resolve(process.argv[2] || '.'); if (existsSync(join(dir, 'site', 'index.html'))) dir = join(dir, 'site');
const port = +(process.argv[3] || 5300), TYPES = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', otf: 'font/otf', mp4: 'video/mp4', webm: 'video/webm', mp3: 'audio/mpeg', json: 'application/json', md: 'text/markdown; charset=utf-8', txt: 'text/plain; charset=utf-8', pdf: 'application/pdf', zip: 'application/zip' };
createServer((q, r) => {
  let p = join(dir, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (p !== dir && !p.startsWith(dir + sep)) { r.writeHead(403).end(); return; }
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html'); if (!existsSync(p)) { r.writeHead(404).end('Not here'); return; }
  const size = statSync(p).size, m = /bytes=(\d*)-(\d*)/.exec(q.headers.range || ''), a = m ? (m[1] ? +m[1] : size - +m[2]) : 0, b = m && m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  r.writeHead(m ? 206 : 200, { 'content-type': TYPES[extname(p).slice(1).toLowerCase()] || 'application/octet-stream', 'content-length': b - a + 1, 'accept-ranges': 'bytes', 'cache-control': 'no-cache', ...(m ? { 'content-range': `bytes ${a}-${b}/${size}` } : {}) }); createReadStream(p, { start: a, end: b }).pipe(r);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}   (${dir})`));
