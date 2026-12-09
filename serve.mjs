import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const pages = { '/': './index.html', '/index.html': './index.html', '/app.html': './app.html', '/uber-eats.html': './uber-eats.html' };

createServer(async (req, res) => {
  const path = req.url.split('?')[0];
  if (!Object.hasOwn(pages, path)) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
  res.end(await readFile(new URL(pages[path], import.meta.url)));
}).listen(Number(process.env.PORT) || 4315, '127.0.0.1');
