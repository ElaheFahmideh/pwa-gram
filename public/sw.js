const CACHES_FILE = [
  "/",
  "./index.html",
  "./src/js/app.js",
  "./src/js/feed.js",
  "./src/js/fetch.js",
  "./src/js/promise.js",
  "./src/js/material.min.js",
  "./src/css/app.css",
  "./src/css/feed.css",
  "./src/images/main-image.jpg",
  "./src/images/sf-boat.jpg",
  "https://fonts.googleapis.com/css?family=Roboto:400,700",
  "https://fonts.googleapis.com/icon?family=Material+Icons",
  "https://cdnjs.cloudflare.com/ajax/libs/material-design-lite/1.3.0/material.indigo-pink.min.css",
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open("static-pre-caching").then((cache) => {
      cache.addAll(CACHES_FILE);
    }),
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request).then((res) => {
      if (res) {
        return res;
      } else {
        return fetch(event.request);
      }
    }),
  );
});
