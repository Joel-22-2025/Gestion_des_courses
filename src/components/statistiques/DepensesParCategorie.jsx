export default function DepensesParCategorie({ data }) {
  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-semibold">Dépenses par catégorie</h2>
      <ul className="list-disc pl-6">
        {Object.entries(data).map(([categorie, montant]) => (
          <li key={categorie}>
            {categorie} : {montant} €
          </li>
        ))}
      </ul>
    </div>
  );
}
