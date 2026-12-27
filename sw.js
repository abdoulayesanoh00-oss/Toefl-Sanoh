/* Lets the app open without a connection: network first, saved copy otherwise. */
const CACHE = 'toefl-sanoh-1';
const FILES = ['./', 'index.html', 'css/style.css', 'js/bank.js', 'js/course.js', 'js/audio.js', 'js/app.js', 'bank/vocabulary.js', 'bank/grammar.js', 'bank/reading.js', 'bank/listening.js', 'bank/production.js', 'course/part1.js', 'course/part2.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('toefl-sanoh-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // no-cache: always check whether a newer version exists.
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => {
    if (r.ok) {
      const copy = r.clone();
      e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy)));
    }
    return r;
  }).catch(() => caches.match(e.request).then((r) => r || Response.error())));
});
