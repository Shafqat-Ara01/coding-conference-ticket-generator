// Selectors
const avatarInput = document.querySelector("#Avatar");
const uploadLabel = document.querySelector(".Upload-label");
const uploadIcon = document.querySelector(".upload-icon");
const previewArea = document.querySelector(".previewArea");
const previewImg = document.querySelector("#preview-img");
const changeBtn = document.querySelector(".change-btn");
const removeBtn = document.querySelector(".remove-btn");
const emailInput = document.querySelector("#email");

const form = document.querySelector(".form");
const formStage = document.querySelector(".form-stage");
const successState = document.querySelector(".success-state");

// Handlers
avatarInput.addEventListener("change", handleFileChange);
uploadIcon.addEventListener("click", () => avatarInput.click());
changeBtn.addEventListener("click", () => avatarInput.click());
removeBtn.addEventListener("click", resetPreview);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  emailVerification();
  const errorVisible = (document.querySelector(".email-error").style.display ===
    "block");
  if (errorVisible) {
    return;
  }

  updatingTicket();
  updatingDate();
  randomNumber();

  formStage.classList.add("hidden");
  successState.classList.remove("hidden");
});
//function
function handleFileChange() {
  const file = avatarInput.files[0];
  if (!file) return;

  if (file.size > 500 * 1024) {
    document.querySelector(".upload-error").style.display = "block";
    return;
  }

  document.querySelector(".upload-error").style.display = "none";
  const reader = new FileReader();

  reader.addEventListener("load", () => {
    previewImg.src = reader.result;
    uploadLabel.style.display = "none";
    uploadIcon.style.display = "none";
    previewArea.style.display = "flex";
  });

  reader.readAsDataURL(file);
}

// reset the actual file input
function resetPreview() {
  previewArea.style.display = "none";
  uploadLabel.style.display = "block";
  uploadIcon.style.display = "block";
  avatarInput.value = "";
}

//email-error

function emailVerification() {
  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(emailValue)) {
    document.querySelector(".email-error").style.display = "block";
  } else {
    document.querySelector(".email-error").style.display = "none";
  }
}

//updatine-ticketImage & data

function updatingTicket() {
  //getting form values
  const userName = document.querySelector("#nameInput").value.trim();
  const email = document.querySelector("#email").value.trim();
  const gitHub = document.querySelector("#github-userName").value.trim();
  //updating ticket
  document.getElementById("Username").innerText = userName;
  document.getElementById("user-email").innerText = email;
  document.getElementById("ticket-name").innerText = userName;
  document.querySelector(".user-github").innerText = "@" + gitHub;

  //image preview
  if (avatarInput.files[0]) {
    const reader = new FileReader();

    reader.addEventListener("load", () => {
      document.querySelector("#user-avatar").src = reader.result;
    });
    reader.readAsDataURL(avatarInput.files[0]);
  }
}
//getting today's date

function updatingDate() {
  const today = new Date();
  const dateText = today.toLocaleDateString("en-PK", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  document.querySelector(".date").innerText = dateText + " / Pakistan, karachi";
}
// random number
function randomNumber() {
  const randomNumber = Math.floor(10000 + Math.random() * 90000);
  document.querySelector(".ticket-number").innerText = "#" + randomNumber;
}
