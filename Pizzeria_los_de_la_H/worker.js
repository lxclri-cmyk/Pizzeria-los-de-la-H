const CACHE_NAME = 'pizzeria-cache-v1';

// Lista de todos los archivos estáticos necesarios para que la app funcione offline.
const urlsToCache = [
    '/', 
    'index.html',
    // Si tienes un archivo CSS separado, cámbialo aquí:
    // 'style.css', 
    'manifest.json',
    // Recursos externos (URLs HTTPS)
    'https://cdn.jsdelivr.net/npm/sweetalert2@11', 
    'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css', 
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css', 
    'https://unpkg.com/leaflet/dist/leaflet.css',
    'https://unpkg.com/leaflet/dist/leaflet.js',
    // Íconos
    'images/pizza-icon-192.png', 
    'images/pizza-icon-512.png'
];

// 1. Instalación: Almacena los recursos estáticos.
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Service Worker: Archivos agregados a la caché');
                return cache.addAll(urlsToCache);
            })
    );
});

// 2. Fetch: Sirve desde caché si está disponible, sino va a la red.
self.addEventListener('fetch', (event) => {
    // Solo cachea peticiones de nuestro origen
    if (!event.request.url.startsWith(self.location.origin)) {
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});

// 3. Activación: Limpia cachés antiguos.
self.addEventListener('activate', (event) => {
    const cacheWhitelist = [CACHE_NAME];
    
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        console.log('Service Worker: Eliminando caché antigua:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
