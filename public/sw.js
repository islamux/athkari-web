// Service Worker for Athkarix PWA
const CACHE_NAME = 'athkarix-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/manifest.json',
  '/globals.css',
  '/fonts/Amiri/Amiri-Regular.ttf',
  '/fonts/Amiri/Amiri-Bold.ttf',
  '/fonts/Cairo/Cairo-Regular.ttf',
  '/fonts/Cairo/Cairo-Bold.ttf',
  '/fonts/Tajawal/Tajawal-Regular.ttf',
  '/fonts/Tajawal/Tajawal-Bold.ttf',
  '/assets/json/athkar_sabah.json',
  '/assets/json/athkar_massa.json',
  '/assets/json/athkar_after_salat.json',
  '/assets/json/assma-hussna.json',
  '/assets/json/dua_men_quran.json',
  '/assets/json/dua_men_sunnah.json',
  '/assets/json/estigfar.json',
  '/assets/json/hamd.json',
  '/assets/json/tasbih.json',
  '/assets/json/salat_ala_rasoul.json',
  '/assets/json/athkar_nawm.json',
  '/assets/json/athkar_istiqadh.json',
  '/assets/json/athkar_other.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(ASSETS_TO_CACHE);
      })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        
        // Clone the request
        const fetchRequest = event.request.clone();
        
        return fetch(fetchRequest).then((response) => {
          // Check if we received a valid response
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          
          // Clone the response
          const responseToCache = response.clone();
          
          caches.open(CACHE_NAME)
            .then((cache) => {
              cache.put(event.request, responseToCache);
            });
          
          return response;
        });
      })
  );
});

self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});