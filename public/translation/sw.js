const CACHE_NAME = "kaoyan-translation-v2026-3";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./questions.js",
  "./practice.js",
  "./app.webmanifest",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

async function revalidate(request) {
  try {
    const response = await fetch(request);
    if (response && response.ok && response.type === "basic") {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    return null;
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    const isOfflineDownload = url.pathname.endsWith("/offline.html");
    event.respondWith(
      (async () => {
        if (isOfflineDownload) {
          return (await fetch(request).catch(() => null)) || (await caches.match(request)) || (await caches.match("./index.html"));
        }
        const cached = (await caches.match("./index.html")) || (await caches.match("./"));
        if (cached) {
          event.waitUntil(revalidate(new Request("./index.html")));
          return cached;
        }
        return (await revalidate(request)) || Response.error();
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(request);
      if (cached) {
        event.waitUntil(revalidate(request));
        return cached;
      }
      const fresh = await revalidate(request);
      return fresh || Response.error();
    })()
  );
});
