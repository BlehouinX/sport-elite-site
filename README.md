# 🏋️ Sport Elite International

Plateforme professionnelle de formation en ligne dédiée aux passionnés de sport et aux futurs professionnels.

👉 Cours, certifications, communauté engagée et monétisation via abonnements et formations payantes.

---

## 🚀 Description du projet

**Sport Elite International** est une plateforme e-learning moderne qui permet aux utilisateurs de :

- 📚 Suivre des formations sportives en ligne
- 🧾 S’inscrire et se connecter à un compte personnel
- 🏆 Obtenir des certificats après validation des formations
- 💳 Acheter des formations ou s’abonner (Stripe – à venir)
- 🌍 Accéder à une plateforme multilingue (Français / autres langues)

Ce dépôt correspond à la **version web (frontend)** du projet.

---

## 🧱 Technologies utilisées (version actuelle)

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Git & GitHub

### Backend (prévu – phase suivante)
- Node.js / NestJS
- PostgreSQL
- Authentification JWT
- Paiement Stripe

---

## 📁 STRUCTURE FINALE (PRO)
sport-elite-international/
│
├── frontend/
│   └── (ton code actuel)
│
├── index.html
├── login.html
├── register.html
├── dashboard.html        ← NOUVEAU (espace étudiant)
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── auth.js
│   └── upload.js         ← NOUVEAU
│
├── assets/
│   └── images/
│
└── README.md
│
└── backend/
    ├── server.js
    ├── package.json
    ├── .env
    ├── config/
    │   └── db.js
    ├── routes/
    │   └── auth.routes.js
    ├── controllers/
    │   └── auth.controller.js
    └── models/
        └── User.js