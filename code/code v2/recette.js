// Page détail : lit ?id=… dans l'adresse, retrouve la recette dans data.json et remplit la page.
const id = new URLSearchParams(location.search).get('id');
const article = document.getElementById('recette');
const erreur = document.getElementById('erreur');

// Crée <balise class="…">texte</balise> (le texte est inséré en texte brut, pas en HTML)
function element(balise, texte, classe) {
  const el = document.createElement(balise);
  el.textContent = texte;
  if (classe) el.className = classe;
  return el;
}

chargerRecettes()
  .then((recettes) => {
    const r = recettes.find((x) => x.id === id);
    if (!r) throw new Error('recette inconnue');

    document.title = `${r.titre} – Greenplate`;
    document.querySelector('meta[name="description"]').content =
      `${r.titre} : ${r.duree} minutes, ${r.niveau.toLowerCase()}, ingrédients et étapes.`;

    document.querySelector('.recette__image').replaceChildren(creerVisuel(r, r.titre));
    document.getElementById('titre').textContent = r.titre;

    const infos = document.getElementById('infos');
    infos.insertAdjacentHTML('beforeend', '<li><svg class="icone" aria-hidden="true"><use href="#i-horloge"/></svg></li>');
    infos.firstElementChild.append(`${r.duree} min`);
    infos.append(element('li', `Difficulté : ${r.niveau}`));

    // Une case à cocher par ingrédient
    document.getElementById('ingredients').append(...r.ingredients.map((texte) => {
      const li = document.createElement('li');
      li.innerHTML = '<label class="ingredient"><input type="checkbox"><span></span></label>';
      li.querySelector('span').textContent = texte;
      return li;
    }));

    document.getElementById('etapes').append(...r.etapes.map((texte) => element('li', texte)));

    // Crédit de la photo (auteur et source), affiché seulement s'il est rempli dans data.json
    if (r.credit) {
      const credit = document.getElementById('credit');
      credit.textContent = r.credit;
      credit.hidden = false;
    }
    article.hidden = false;
  })
  .catch((e) => {
    // id absent / inconnu → « introuvable » ; fichier non chargé → consigne pour ouvrir via un serveur
    erreur.textContent = e.message === 'recette inconnue' ? 'Cette recette est introuvable.' : MESSAGE_ERREUR;
    erreur.hidden = false;
  });
