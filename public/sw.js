// Service Worker for high-performance image caching
const CACHE_NAME = "aadesh-images-v1";

self.addEventListener("install", (event) => {
  // Activate immediately without waiting for existing clients to close
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  // Purge outdated caches and claim clients immediately
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((name) => {
            if (name !== CACHE_NAME && name.startsWith("aadesh-images-")) {
              return caches.delete(name);
            }
          }),
        );
      })
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  // Only intercept GET requests
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Check if the request is an image or video frame
  const isImageOrFrame =
    request.destination === "image" ||
    /\.(png|jpe?g|webp|avif|svg|gif|ico)$/i.test(url.pathname) ||
    url.pathname.startsWith("/gallery/") ||
    url.pathname.startsWith("/frames/") ||
    url.pathname.startsWith("/frames-mobile/") ||
    url.pathname.startsWith("/projects/");

  if (isImageOrFrame) {
    // Cache-First strategy for images
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cachedResponse = await cache.match(request);
        if (cachedResponse) {
          return cachedResponse;
        }

        try {
          const networkResponse = await fetch(request);
          // Only cache successful basic or cors responses
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            (networkResponse.type === "basic" || networkResponse.type === "cors")
          ) {
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        } catch (error) {
          // If network fails and nothing in cache, return fallback if available
          return cachedResponse || Promise.reject(error);
        }
      }),
    );
  }
});
