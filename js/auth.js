// CONNEXION
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "admin@sportelite.com" && password === "1234") {
      alert("Bienvenue sur Sport Elite International");
      window.location.href = "index.html";
    } else {
      alert("Identifiants incorrects");
    }
  });
}

// INSCRIPTION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Compte créé avec succès (simulation)");
    window.location.href = "login.html";
  });
}
