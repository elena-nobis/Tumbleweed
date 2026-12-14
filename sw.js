// Tumbleweed service worker: keeps the app working offline once it has been opened.
const CACHE = 'tumbleweed-new-v95';
const SHELL = ['./', 'index.html', 'app.js?v=95', 'stories/friendship.js?v=95', 'stories/family.js?v=95', 'stories/arts-and-crafts.js?v=95', 'stories/nature.js?v=95', 'stories/love.js?v=95', 'stories/sanctuary.js?v=95', 'bummers.js?v=95', 'data.js?v=95', 'keyboard.js?v=95', 'motion.js?v=95', 'manifest.webmanifest', 'icon-192.png?v=22', 'icon-512.png?v=22', 'icon-180.png?v=22', 'young-serif-latin-400-normal.woff2', 'figtree-latin-400-normal.woff2', 'figtree-latin-500-normal.woff2', 'figtree-latin-600-normal.woff2', 'figtree-latin-700-normal.woff2', 'caveat-latin-500-normal.woff2'];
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
