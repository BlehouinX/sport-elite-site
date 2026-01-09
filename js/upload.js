const uploadForm = document.getElementById("uploadForm");
const message = document.getElementById("uploadMessage");

uploadForm.addEventListener("submit", e => {
  e.preventDefault();
  message.textContent = "✅ Devoir envoyé avec succès (simulation)";
});
