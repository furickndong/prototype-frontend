// =============================================
//  PROTOTYPE FRONT-END — Page de Profil
//  Auteur : NDONG NDONG Gédéon
//  Fichier : main.js — Point d'entrée Vite
//  Ce fichier est chargé comme module ES par Vite
// =============================================

// --- DONNÉES DES COMPÉTENCES ---
const competences = [
  { id: "html",  pourcentage: 85 },
  { id: "css",   pourcentage: 75 },
  { id: "js",    pourcentage: 60 },
  { id: "react", pourcentage: 40 },
];

// --- FONCTION : Animer les barres de compétences ---
// Chaque barre part de 0% et s'anime jusqu'à sa valeur réelle
// Un délai échelonné crée un effet visuel progressif
function animerBarres() {
  competences.forEach((competence, index) => {
    setTimeout(() => {
      const barre = document.getElementById(`bar-${competence.id}`);
      const texte = document.getElementById(`pct-${competence.id}`);

      // On applique la largeur : la transition CSS fait l'animation
      if (barre) barre.style.width = `${competence.pourcentage}%`;
      if (texte) texte.textContent  = `${competence.pourcentage}%`;

    }, 300 + index * 150);
  });
}

// --- FONCTION : Afficher / Cacher les projets ---
// Ajoute ou retire la classe "open" sur la liste des projets
// La transition CSS max-height gère l'animation d'ouverture
function toggleProjets() {
  const grille = document.getElementById("projets-grid");
  const bouton = document.getElementById("btn-projets");

  const estOuvert = grille.classList.toggle("open");
  bouton.textContent = estOuvert ? "Masquer les projets ↑" : "Voir mes projets ↓";
}

// --- INITIALISATION AU CHARGEMENT DE LA PAGE ---
document.addEventListener("DOMContentLoaded", () => {
  // Lancer l'animation des barres après un court délai
  setTimeout(animerBarres, 200);

  // Attacher l'événement clic sur le bouton projets
  const bouton = document.getElementById("btn-projets");
  if (bouton) {
    bouton.addEventListener("click", toggleProjets);
  }
});
