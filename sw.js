// Always fetch the newest page; use the saved copy only when offline.
const CACHE = 'penerjemah-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(r);
      if (res.ok) e.waitUntil(cache.put(r, res.clone()));
      return res;
    } catch (err) {
      const saved = await cache.match(r, { ignoreSearch: true });
      if (saved) return saved;
      throw err;
    }
  })());
});
