export function totalDepenses(achats) {
  return achats.reduce((sum, a) => sum + a.prix * a.quantite, 0);
}

export function depensesParCategorie(achats) {
  return achats.reduce((acc, a) => {
    acc[a.categorie] = (acc[a.categorie] || 0) + a.prix * a.quantite;
    return acc;
  }, {});
}

export function produitLePlusConsomme(produits) {
  const freq = {};
  produits.forEach(p => freq[p] = (freq[p] || 0) + 1);
  return Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0];
}
