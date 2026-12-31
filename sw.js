// Réseau d'abord ; copie locale si l'appareil est hors ligne ou si le réseau est trop lent.
const CACHE = 'bilan-pro-v1.7';
const FICHIERS = ["./", "contenu.bin", "icone-180.png", "icone-192.png", "icone-512.png", "index.html", "lib/html2canvas.min.js", "lib/jspdf.umd.min.js", "lib/pdf.min.js", "lib/pdf.worker.min.js", "manifest.webmanifest", "polices.css", "polices/inter-latin-ext-wght-normal.woff2", "polices/inter-latin-wght-normal.woff2", "polices/jetbrains-mono-latin-ext-wght-normal.woff2", "polices/jetbrains-mono-latin-wght-normal.woff2", "polices/oswald-latin-ext-wght-normal.woff2", "polices/oswald-latin-wght-normal.woff2"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('bilan-pro-') && k !== CACHE) await caches.delete(k); await clients.claim(); })()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const local = async () => (await caches.open(CACHE)).match(e.request, { ignoreSearch: true });
  const reseau = fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request.url.split('?')[0], c)); } return r; });
  const lent = new Promise(ok => setTimeout(ok, 2500)).then(local).then(r => r || reseau);
  e.respondWith(Promise.race([reseau.catch(async x => { const r = await local(); if (r) return r; throw x; }), lent]));
});
