// Accueil : le carrousel (mobile) et la grille « Toutes les recettes » sont construits depuis data.json.
chargerRecettes()
  .then((recettes) => {
    document.getElementById('liste').append(...recettes.map(creerCarte));

    // Carrousel : les 3 premières recettes
    document.getElementById('carrousel').append(...recettes.slice(0, 3).map((r) => {
      const li = document.createElement('li');
      li.innerHTML = '<a class="slide"><span class="slide__image"></span><span class="slide__titre"></span></a>';
      const lien = li.firstElementChild;
      lien.href = lienRecette(r);
      lien.querySelector('.slide__image').append(creerVisuel(r));
      lien.querySelector('.slide__titre').textContent = r.titre;
      return li;
    }));
  })
  .catch(() => {
    const p = document.createElement('p');
    p.textContent = MESSAGE_ERREUR;
    document.getElementById('liste').replaceWith(p);
  });
