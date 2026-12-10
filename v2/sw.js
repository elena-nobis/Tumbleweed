// Tumbleweed service worker: keeps the app working offline once it has been opened.
const CACHE = 'tumbleweed-new-v17';
const SHELL = ['./', 'index.html', 'app.js?v=17', 'stories/friendship.js?v=17', 'stories/family.js?v=17', 'stories/arts-and-crafts.js?v=17', 'stories/nature.js?v=17', 'stories/love.js?v=17', 'stories/sanctuary.js?v=17', 'data.js?v=17', 'keyboard.js?v=17', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'young-serif-latin-400-normal.woff2', 'figtree-latin-400-normal.woff2', 'figtree-latin-500-normal.woff2', 'figtree-latin-600-normal.woff2', 'figtree-latin-700-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tumbleweed-new-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request).then(hit => hit || caches.match('index.html'))));
});
