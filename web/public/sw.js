const CACHE_NAME = 'srca-v1';
const STATIC_CACHE = 'srca-static-v1';
const DYNAMIC_CACHE = 'srca-dynamic-v1';

const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/icon-192x192.png',
  '/icon-512x512.png',
  '/offline.html',
];

const API_CACHE_PATTERNS = [
  /^https?:\/\/.*\/api\/analytics\/dashboard/,
  /^https?:\/\/.*\/api\/connectivity\/locations/,
];

// Install event
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate event
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => {
        return Promise.all(
          keys
            .filter(
              (key) =>
                key !== CACHE_NAME &&
                key !== STATIC_CACHE &&
                key !== DYNAMIC_CACHE
            )
            .map((key) => caches.delete(key))
        );
      })
      .then(() => self.clients.claim())
  );
});

// Fetch event with network-first strategy for API, cache-first for static assets
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Skip non-GET requests and non-http(s) schemes
  if (request.method !== 'GET' || !request.url.startsWith('http')) return;

  // API requests - network first with cache fallback
  if (request.url.includes('/api/')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Cache successful API responses for offline access
          if (
            response.ok &&
            API_CACHE_PATTERNS.some((pattern) => pattern.test(request.url))
          ) {
            const responseClone = response.clone();
            caches.open(DYNAMIC_CACHE).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          return caches.match(request).then((cachedResponse) => {
            return (
              cachedResponse ||
              new Response(JSON.stringify({ error: 'Offline', cached: true }), {
                headers: { 'Content-Type': 'application/json' },
              })
            );
          });
        })
    );
    return;
  }

  // Static assets - cache first
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      return fetch(request)
        .then((response) => {
          if (response.ok) {
            const responseClone = response.clone();
            caches.open(DYNAMIC_CACHE).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          // Return offline page for navigation requests
          if (request.mode === 'navigate') {
            return caches.match('/offline.html');
          }
        });
    })
  );
});

// Background sync for USSD reports
self.addEventListener('sync', (event) => {
  if (event.tag === 'ussd-report') {
    event.waitUntil(syncUSSDReports());
  }
});

async function syncUSSDReports() {
  const reports = await getStoredReports();
  for (const report of reports) {
    try {
      await fetch('/api/ussd/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(report),
      });
      await removeStoredReport(report.id);
    } catch (error) {
      console.log('Sync failed, will retry later');
    }
  }
}

async function getStoredReports() {
  // Implementation would use IndexedDB
  return [];
}

async function removeStoredReport(id) {
  // Implementation would use IndexedDB
}
