let shareImageButton = document.querySelector("#share-image-button");
let createPostArea = document.querySelector("#create-post");
let closeCreatePostModalButton = document.querySelector(
  "#close-create-post-modal-btn",
);
let sharedMomentsArea = document.querySelector("#shared-moments");

function openCreatePostModal() {
  createPostArea.style.display = "block";
  if (deferredPrompt) {
    deferredPrompt.prompt();

    deferredPrompt.userChoice.then(function (choiceResult) {
      console.log(choiceResult.outcome);

      if (choiceResult.outcome === "dismissed") {
        console.log("User cancelled installation");
      } else {
        console.log("User added to home screen");
      }
    });

    deferredPrompt = null;
  }
}

function closeCreatePostModal() {
  createPostArea.style.display = "none";
}

shareImageButton.addEventListener("click", openCreatePostModal);

closeCreatePostModalButton.addEventListener("click", closeCreatePostModal);

const saveButtonHandler = () => {
  console.log("clicked");
  // cache on Demanad
  //   const assets_arr = ["./src/images/sf-boat.jpg"];
  //   if ("caches" in window) {
  //     caches.open("user-requested").then((cache) => {
  //       cache.addAll(assets_arr);
  //     });
  // }
};

function createCard() {
  let cardWrapper = document.createElement("div");
  cardWrapper.className = "shared-moment-card mdl-card mdl-shadow--2dp";
  let cardTitle = document.createElement("div");
  cardTitle.className = "mdl-card__title";
  cardTitle.style.backgroundImage = 'url("./src/images/sf-boat.jpg")';
  cardTitle.style.backgroundSize = "cover";
  cardTitle.style.height = "180px";
  cardWrapper.appendChild(cardTitle);
  let cardTitleTextElement = document.createElement("h2");
  cardTitleTextElement.className = "mdl-card__title-text";
  cardTitleTextElement.textContent = "San Francisco Trip";
  cardTitle.appendChild(cardTitleTextElement);
  let cardSupportingText = document.createElement("div");
  cardSupportingText.className = "mdl-card__supporting-text";
  cardSupportingText.textContent = "In San Francisco";
  cardSupportingText.style.textAlign = "center";
  cardWrapper.appendChild(cardSupportingText);
  let saveButton = document.createElement("button");
  saveButton.textContent = "save";
  cardSupportingText.appendChild(saveButton);
  saveButton.addEventListener("click", saveButtonHandler);
  componentHandler.upgradeElement(cardWrapper);
  sharedMomentsArea.appendChild(cardWrapper);
}

const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("ok");
  }, 3000);
});

myPromise.then(() => {
  createCard();
});

// fetch("https://httpbin.org/get")
//   .then(function (res) {
//     return res.json();
//   })
//   .then(function (data) {
//   });
