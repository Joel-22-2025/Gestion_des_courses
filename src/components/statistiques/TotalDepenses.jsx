export default function TotalDepenses({ total }) {
  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-semibold">Total des dépenses</h2>
      <p className="text-lg">{total} €</p>
    </div>
  );
}
