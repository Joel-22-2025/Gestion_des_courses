// API serverless pour Vercel
let achats = []; // Données en mémoire (non persistantes)

export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json(achats);
  }

  if (req.method === "POST") {
    const { date, produit, categorie, quantite, prix } = req.body;
    if (!date || !produit || !categorie || quantite <= 0 || prix <= 0) {
      return res.status(400).json({ error: "Validation échouée" });
    }
    const newAchat = { id: Date.now(), date, produit, categorie, quantite, prix };
    achats.push(newAchat);
    return res.status(201).json(newAchat);
  }

  if (req.method === "PUT") {
    const { id, ...rest } = req.body;
    achats = achats.map(a => a.id === id ? { ...a, ...rest } : a);
    return res.status(200).json({ success: true });
  }

  if (req.method === "DELETE") {
    const { id } = req.query;
    achats = achats.filter(a => a.id != id);
    return res.status(200).json({ success: true });
  }

  return res.status(405).json({ error: "Méthode non autorisée" });
}
