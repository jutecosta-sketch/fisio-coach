// Dopo la build scrive out/sw.js con l'elenco di tutti i file da tenere offline.
import { createHash } from 'node:crypto';
import { copyFileSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const elenca = (cartella) => readdirSync(cartella).flatMap((n) => {
  const p = join(cartella, n);
  return statSync(p).isDirectory() ? elenca(p) : [p];
});

// Su Windows Next esporta "__next.a/b/__PAGE__.txt" ma il browser chiede "__next.a.b.__PAGE__.txt".
for (const p of elenca('out')) {
  const parti = p.split(sep);
  const i = parti.findIndex((x, n) => x.startsWith('__next.') && n < parti.length - 1);
  if (i >= 0) copyFileSync(p, join(...parti.slice(0, i), parti.slice(i).join('.')));
}

const file = elenca('out').filter((p) => !p.endsWith('sw.js'));
const impronta = createHash('sha256');
file.forEach((p) => impronta.update(p).update(readFileSync(p)));
// percorsi relativi al service worker, così vale anche in una sottocartella
const percorsi = file.map((p) => './' + relative('out', p).replaceAll('\\', '/').replace(/(^|\/)index\.html$/, '$1'));

writeFileSync('out/sw.js', `const CACHE = 'fisio-${impronta.digest('hex').slice(0, 10)}';
const FILE = ${JSON.stringify(percorsi)};

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((k) => Promise.all(k.filter((n) => n.startsWith('fisio-') && n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) =>
    (await c.match(e.request, { ignoreSearch: true })) ?? fetch(e.request).catch(async () =>
      (e.request.mode === 'navigate' && (await c.match('./'))) || Response.error())));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((w) => (w[0] ? w[0].focus() : self.clients.openWindow('./'))));
});
`);
console.log(`Service worker: ${percorsi.length} file per l'uso offline`);
