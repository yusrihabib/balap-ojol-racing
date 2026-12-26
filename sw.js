const CACHE_NAME = "balap-ojol-v2";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./css/fonts.css",
  "./css/style.css",
  "./css/loading.css",
  "./js/loading.js",
  "./js/game.js",
  "./assets/loading/kota.webp",
  "./assets/loading/pantai.webp",
  "./assets/loading/garasi.webp",
  "./assets/fonts/kanit-400.woff2",
  "./assets/fonts/kanit-600.woff2",
  "./assets/fonts/kanit-900.woff2",
  "./assets/fonts/kanit-700-italic.woff2",
  "./assets/fonts/kanit-900-italic.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Cache-first for static game assets (.glb.gz, .webp, .woff2, .css, .js)
  if (/\.(glb\.gz|webp|woff2|css|js)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((resp) => {
          if (resp.ok) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return resp;
        });
      })
    );
    return;
  }

  // Network-first with cache fallback for HTML
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return resp;
      })
      .catch(() => caches.match(event.request))
  );
});
