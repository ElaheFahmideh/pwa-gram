const STATIC_VERSION = "8";
const DYNAMIC_VERSION = "3";
const STATIC_CACHE_V = `static-v${STATIC_VERSION}`;
const DYNAMIC_CACHE_V = `dynamic-v${DYNAMIC_VERSION}`;
const CACHES_FILE = [
  "/",
  "./index.html",
  "./offline.html",
  "./src/js/app.js",
  "./src/js/feed.js",
  "./src/js/fetch.js",
  "./src/js/promise.js",
  "./src/js/material.min.js",
  "./src/css/app.css",
  "./src/css/feed.css",
  "./src/images/main-image.jpg",
  "https://fonts.googleapis.com/css?family=Roboto:400,700",
  "https://fonts.googleapis.com/icon?family=Material+Icons",
  "https://cdnjs.cloudflare.com/ajax/libs/material-design-lite/1.3.0/material.indigo-pink.min.css",
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(STATIC_CACHE_V).then((cache) => {
      cache.addAll(CACHES_FILE);
    }),
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== STATIC_CACHE_V && key !== DYNAMIC_CACHE_V) {
            return caches.delete(key);
          }
        }),
      );
    }),
  );
  return self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  event.respondWith(
    caches.match(event.request).then((res) => {
      if (res) {
        return res;
      } else {
        return fetch(event.request)
          .then((response) => {
            return caches.open(DYNAMIC_CACHE_V).then((cache) => {
              cache.put(event.request.url, response.clone());
              return response;
            });
          })
          .catch((err) => {
            return caches.open(STATIC_CACHE_V).then((cache) => {
              return cache.match("./offline.html");
            });
          });
      }
    }),
  );
});
