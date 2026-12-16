const CACHE_NAME = 'posyandu-pondokjaya-v19';
const ASSETS = ['./', './index.html', './manifest.json'];


self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(cachedRes => {
            return cachedRes || fetch(event.request).catch(() => caches.match('./index.html'));

    })
  );
});
