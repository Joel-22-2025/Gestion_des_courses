export default function ProduitsPlusConsommes({ produit }) {
  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-semibold">Produit le plus consommé</h2>
      <p className="text-lg">{produit}</p>
    </div>
  );
}
