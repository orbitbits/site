/**
 * Service Worker — orbitbits
 * Strategy: Cache-first for static assets, Network-first for HTML pages.
 */

const CACHE_NAME = "orbitbits-" + __BUILD_ID__;
const STATIC_ASSETS = [
  "/",
  "/assets/css/styles.css",
  "/assets/images/orbitbits-dark.png",
];

// Install: pre-cache critical static assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }),
  );
  self.skipWaiting();
});

// Activate: clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      ),
  );
  self.clients.claim();
});

// Fetch: Cache-first for assets, Network-first for navigation
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET and cross-origin requests
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  const isNavigation = request.mode === "navigate";
  const isAsset = /\.(css|js|svg|png|jpg|jpeg|webp|woff2|woff|ico)$/i.test(
    url.pathname,
  );

  if (isAsset) {
    // Cache-first
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return response;
        });
      }),
    );
  } else if (isNavigation) {
    // Network-first, fallback to cache
    event.respondWith(fetch(request).catch(() => caches.match(request)));
  }
});
