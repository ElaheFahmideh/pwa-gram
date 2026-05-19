var deferredPrompt;

// add polly fills if Promise does not exist
if (!window.Promise) {
  window.Promise = Promise;
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/public/sw.js")
    .then(() => {
      // console.log("Service worker registered!");
    })
    .catch((err) => {
      //console.log(err);
    });
}

window.addEventListener("beforeinstallprompt", function (event) {
  event.preventDefault();
  deferredPrompt = event;
  return false;
});
