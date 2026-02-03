const BASE_URL = import.meta.env.VITE_API_URL || "/api";


export async function getAchats() {
  const res = await fetch(`${BASE_URL}/achats`);
  return res.json();
}

export async function addAchat(achat) {
  const res = await fetch(`${BASE_URL}/achats`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(achat),
  });
  return res.json();
}

export async function updateAchat(achat) {
  const res = await fetch(`${BASE_URL}/achats/${achat.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(achat),
  });
  return res.json();
}

export async function deleteAchat(id) {
  const res = await fetch(`${BASE_URL}/achats/${id}`, { method: "DELETE" });
  return res.json();
}
