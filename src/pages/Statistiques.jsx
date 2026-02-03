import { useEffect, useState } from "react";
import { getAchats } from "../api/api";
import { totalDepenses, depensesParCategorie, produitLePlusConsomme } from "../services/statsService";
import TotalDepenses from "../components/statistiques/TotalDepenses";
import DepensesParCategorie from "../components/statistiques/DepensesParCategorie";
import ProduitsPlusConsommes from "../components/statistiques/ProduitsPlusConsommes";

export default function Statistiques() {
  const [achats, setAchats] = useState([]);

  useEffect(() => {
    getAchats().then(setAchats).catch(err => console.error(err));
  }, []);

  const total = totalDepenses(achats);
  const parCategorie = depensesParCategorie(achats);
  const produit = achats.length > 0 ? produitLePlusConsomme(achats.map(a => a.produit)) : "Aucun";

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Statistiques</h1>
      <TotalDepenses total={total} />
      <DepensesParCategorie data={parCategorie} />
      <ProduitsPlusConsommes produit={produit} />
    </div>
  );
}
