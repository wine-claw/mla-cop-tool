const CACHE_NAME = 'mla-cop-v1';
const ASSETS = [
  '/mla-cop-tool/',
  '/mla-cop-tool/index.html',
  '/mla-cop-tool/app.html',
  '/css/main.css',
  '/css/print.css',
  '/js/storage.js',
  '/js/case-studies.js',
  '/js/app.js',
  '/js/results.js',
  '/js/import.js',
  '/js/analytics.js',
  '/manifest.json',
  '/assets/mla_logo.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => 
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request).then(response => {
        if (response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      });
    }).catch(() => {
      if (event.request.mode === 'navigate') {
        return caches.match('/app.html');
      }
    })
  );
});