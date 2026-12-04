// Code commun aux pages accueil, recherche et recette.
// Toutes les recettes viennent de data.json : on les écrit une seule fois, à un seul endroit.

// Charge data.json et renvoie un tableau d'objets « recette »
async function chargerRecettes() {
  const reponse = await fetch('data.json');
  if (!reponse.ok) throw new Error(`data.json introuvable (${reponse.status})`);
  return reponse.json();
}

// Message affiché quand le chargement échoue (par exemple page ouverte en double-clic, sans serveur)
const MESSAGE_ERREUR = 'Impossible de charger les recettes. Ouvre le site depuis un serveur (Live Server, GitHub Pages…), pas en double-cliquant sur le fichier.';

// Adresse de la page détail d'une recette : recette.html?id=soupe-courgettes-basilic
const lienRecette = (r) => `recette.html?id=${encodeURIComponent(r.id)}`;

// Illustration de secours (l'assiette dessinée), utilisée tant qu'une photo manque
function creerPlat() {
  const modele = document.createElement('template');
  modele.innerHTML = '<svg class="plat" aria-hidden="true"><use href="#plat"/></svg>';
  return modele.content.firstElementChild;
}

// Photo de la recette ; si le fichier est absent ou ne se charge pas, on affiche l'illustration
function creerVisuel(r, alt = '') {
  if (!r.image) return creerPlat();
  const photo = new Image();
  photo.className = 'photo';
  photo.alt = alt;                       // « » pour une carte : le titre juste à côté suffit
  photo.loading = 'lazy';
  photo.addEventListener('error', () => photo.replaceWith(creerPlat()));
  photo.src = r.image;
  return photo;
}

// Construit une carte de la grille
function creerCarte(r) {
  const carte = document.createElement('li');
  carte.className = 'carte';
  carte.innerHTML = `
    <div class="carte__image"></div>
    <div class="carte__corps">
      <h3 class="carte__titre"><a></a></h3>
      <p class="carte__meta"><svg class="icone" aria-hidden="true"><use href="#i-horloge"/></svg></p>
    </div>`;

  carte.querySelector('.carte__image').append(creerVisuel(r));

  const lien = carte.querySelector('a');
  lien.href = lienRecette(r);
  lien.textContent = r.titre;                         // textContent : le texte du JSON n'est jamais interprété comme du HTML

  carte.querySelector('.carte__meta').append(`${r.duree} min · ${r.niveau}`);
  return carte;
}
