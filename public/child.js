const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const placeholder = document.getElementById("placeholder");
const allowButton = document.getElementById("permissions-button");
const startButton = document.getElementById("start-button");
const startLabel = document.getElementById("start-label");
const uploadButton = document.getElementById("upload-button");
const imageData = document.getElementById("imageData");
const mealForm = document.getElementById("meal-form");
const mealLoader = document.getElementById("meal-loader")

let captured = false;


allowButton.addEventListener("click", () => {
  navigator.mediaDevices
    .getUserMedia({ video: true, audio: false })
    .then((stream) => {
      video.srcObject = stream;
      video.play();
      placeholder.classList.add("d-none");
      video.classList.remove("d-none");
      startButton.disabled = false;
    })
    .catch((err) => {
      console.error(`An error occurred: ${err}`);
    });
});


startButton.addEventListener("click", () => {
  if (!captured) {
    takePicture();
  } else {
    retake();
  }
});

function takePicture() {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);

  imageData.value = canvas.toDataURL("image/png");

  video.classList.add("d-none");
  canvas.classList.remove("d-none");
  uploadButton.disabled = false;
  startLabel.textContent = "Retake";
  startButton.setAttribute("aria-label", "Retake photo");
  captured = true;
}

function retake() {
  canvas.classList.add("d-none");
  video.classList.remove("d-none");
  imageData.value = "";
  uploadButton.disabled = true;
  startLabel.textContent = "Snap";
  startButton.setAttribute("aria-label", "Take photo");
  captured = false;
}

mealForm.addEventListener("submit", (e) => {                // NEW: e parameter
  if (!document.getElementById("imageData").value) {        // NEW: empty-photo guard
    e.preventDefault()
    return
  }
  mealLoader.hidden = false                                 // CHANGED: replaces d-none + removeAttribute
  uploadButton.disabled = true                              // NEW: stop double submit
})