self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open('bio-lib-cache').then(function(cache) {
      return cache.addAll([
        '/',
        '/index.html',
        '/downloads.html',
        '/standard-books.html',
        '/semester-books.html',
        '/notes.html',
        '/schedule.html',
        '/manifest.json',
        '/icon-192.png',
        '/icon-512.png'
      ]);
    })
  );
});

self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request).then(function(response) {
      return response || fetch(event.request);
    })
  );
});
