import { useState } from "react";

export default function AchatForm({ onAdd }) {
  const [form, setForm] = useState({
    date: "",
    produit: "",
    categorie: "",
    quantite: 1,
    prix: 0,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
    setForm({ date: "", produit: "", categorie: "", quantite: 1, prix: 0 });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 p-4 border rounded mb-4">
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        className="border p-2 w-full"
        required
      />
      <input
        type="text"
        name="produit"
        placeholder="Produit"
        value={form.produit}
        onChange={handleChange}
        className="border p-2 w-full"
        required
      />
      <input
        type="text"
        name="categorie"
        placeholder="Catégorie"
        value={form.categorie}
        onChange={handleChange}
        className="border p-2 w-full"
        required
      />
      <input
        type="number"
        name="quantite"
        placeholder="Quantité"
        value={form.quantite}
        onChange={handleChange}
        className="border p-2 w-full"
        min="1"
        required
      />
      <input
        type="number"
        name="prix"
        placeholder="Prix"
        value={form.prix}
        onChange={handleChange}
        className="border p-2 w-full"
        min="0.01"
        step="0.01"
        required
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Ajouter
      </button>
    </form>
  );
}
