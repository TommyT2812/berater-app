// Offline-Speicher der Berater-App. Die Version setzt tools/berater-app.py bei jedem Bauen neu.
const V = 'b-20261204234821';
const DATEIEN = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'inhalt.json', 'inhalt-team.json', 'zugaenge.json',
  '22-gratis-tipps.pdf', 'spiel/rentenweg.html', 'spiel/rechner.html', 'spiel/fonts/fonts.css',
  'spiel/fonts/Figtree-latin.woff2', 'spiel/fonts/Figtree-latin-ext.woff2', 'spiel/fonts/SourceSerif4-latin.woff2', 'spiel/fonts/SourceSerif4-latin-ext.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(DATEIEN))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
// Erst Netz (damit Updates ankommen), ohne Netz aus dem Speicher
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const kopie = r.clone(); caches.open(V).then(c => c.put(e.request, kopie)); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
