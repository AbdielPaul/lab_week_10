var cacheName = 'petstore-v1';
var cacheFiles = [
    'index.html',
    'product.js',
    'petstorewebmanifest',
    'images/yarn.jpeg',
    'images/litter.jpeg',
    'images/catfood.png',
    'images/sandjpeg.jpeg',
    'images/icon-store-512.jpeg',
];

self.addEventListener('install', (e) => {
    console.log('[ServiceWorker] Installed');
    e.waitUntil(
        cacheFiles.open(cacheName).then((cache) => {
            console.log('[ServiceWorker] Caching all the files');
            return cache.addAll(cacheFiles);
        })
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then(function (r){
            return r || fetch(e.request).then(function(response){
                return caches.open(cacheName).then(function(cache){
                    cache.put(e.request, response.clone());
                    return response;
                });
            });
        })
    );
});