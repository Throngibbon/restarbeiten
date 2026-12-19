// Offline-Cache für „Restarbeiten“
// Bei jeder neuen Version VERSION erhöhen (gleich wie in index.html).
const VERSION = '1.6.0';
const CACHE = 'letzter-handgriff-' + VERSION;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'lib/jspdf.umd.min.js',
  'lib/ocr/tesseract.min.js', 'lib/ocr/worker.min.js', 'lib/ocr/tesseract-core-simd-lstm.wasm.js', 'lib/ocr/deu.traineddata.gz'];

self.addEventListener('install', e => {
  // Neue Version laden, aber erst aktivieren, wenn der Nutzer „Aktualisieren“ tippt
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'update') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(r => {
    // Weitere Dateien der Texterkennung beim ersten Abruf mitspeichern
    if (r.ok && new URL(e.request.url).pathname.includes('/lib/')) c.put(e.request, r.clone());
    return r;
  }))));
});
