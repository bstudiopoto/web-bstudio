// Nama cache dan daftar file yang akan disimpan
const CACHE_NAME = 'pwa-dasar-v1';
const urlsToCache = [
    '/', // Root directory
    '/index.html',
    '/style.css',
    '/app.js',
    '/manifest.json',
    // '/icon-192.png', // Jika Anda sudah membuatnya
    // '/icon-512.png'  // Jika Anda sudah membuatnya
];

// 🚀 Event: INSTALL (Saat Service Worker pertama kali diinstal)
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Cache berhasil dibuka');
                return cache.addAll(urlsToCache);
            })
    );
    self.skipWaiting(); // Memaksa Service Worker baru segera aktif
});

// 🌐 Event: FETCH (Mencegat permintaan jaringan)
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Cache hit - kembalikan response dari cache
                if (response) {
                    return response;
                }
                // Cache miss - ambil dari jaringan
                return fetch(event.request);
            })
    );
});