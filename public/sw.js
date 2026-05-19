self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open("static-pre-caching").then((cache) => {
      cache.add("./index.html");
    }),
  );
});

self.addEventListener("activate", function (event) {
  return self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  event.respondWith(fetch(event.request));
});
