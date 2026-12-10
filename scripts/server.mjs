// Serve la cartella out/ dopo "npm run build".
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';

const radice = resolve('out');
const porta = Number(process.env.PORT) || 3000;
const TIPI = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.txt': 'text/plain', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2' };

createServer((req, res) => {
  try {
    let file = join(radice, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (file !== radice && !file.startsWith(radice + sep)) throw new Error('fuori cartella');
    if (statSync(file).isDirectory()) file = join(file, 'index.html');
    statSync(file);
    res.writeHead(200, { 'content-type': TIPI[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
    createReadStream(file).pipe(res);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Non trovato');
  }
}).listen(porta, () => console.log(`Fisio Coach su http://localhost:${porta}`));
