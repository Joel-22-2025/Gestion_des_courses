export default function AchatList({ achats, onUpdate, onDelete }) {
  return (
    <table className="w-full border">
      <thead>
        <tr>
          <th>Date</th>
          <th>Produit</th>
          <th>Catégorie</th>
          <th>Quantité</th>
          <th>Prix</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {achats.map((a) => (
          <tr key={a.id}>
            <td>{a.date}</td>
            <td>{a.produit}</td>
            <td>{a.categorie}</td>
            <td>{a.quantite}</td>
            <td>{a.prix}</td>
            <td>
              <button onClick={() => onUpdate(a)}>Modifier</button>
              <button onClick={() => onDelete(a.id)}>Supprimer</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
