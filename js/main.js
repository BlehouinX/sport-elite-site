/* =========================
   MAIN.JS - LOGIQUE GLOBALE
   Sport Elite International
========================= */

// Animation d’apparition au chargement
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".hero, .card");

  elements.forEach((el, index) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";

    setTimeout(() => {
      el.style.transition = "all 0.8s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, index * 200);
  });
});

// Scroll fluide pour les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Effet bouton (hover dynamique)
const buttons = document.querySelectorAll(".btn, button");
buttons.forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.05)";
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
  });
});

// Message de bienvenue (accueil uniquement)
if (window.location.pathname.includes("index.html")) {
  console.log("Bienvenue sur Sport Elite International 🚀");
}
