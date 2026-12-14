// Tumbleweed service worker: keeps the app working offline once it has been opened.
const CACHE = 'tumbleweed-new-v105';
const SHELL = ['./', 'index.html', 'app.js?v=105', 'stories/friendship.js?v=105', 'stories/family.js?v=105', 'stories/arts-and-crafts.js?v=105', 'stories/nature.js?v=105', 'stories/love.js?v=105', 'stories/sanctuary.js?v=105', 'bummers.js?v=105', 'data.js?v=105', 'keyboard.js?v=105', 'motion.js?v=105', 'manifest.webmanifest', 'icon-192.png?v=22', 'icon-512.png?v=22', 'icon-180.png?v=22', 'young-serif-latin-400-normal.woff2', 'figtree-latin-400-normal.woff2', 'figtree-latin-500-normal.woff2', 'figtree-latin-600-normal.woff2', 'figtree-latin-700-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tumbleweed-new-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // always ask the site for the latest copy (GitHub Pages lets phones keep an old page for 10 minutes otherwise)
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request).then(hit => hit || caches.match('index.html'))));
});
