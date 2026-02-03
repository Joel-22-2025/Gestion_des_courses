import { useEffect, useState } from "react";
import { getAchats, addAchat, updateAchat, deleteAchat } from "../api/api";
import AchatForm from "../components/achats/AchatForm";
import AchatList from "../components/achats/AchatList";

export default function Achats() {
  const [achats, setAchats] = useState([]);

  useEffect(() => {
    getAchats().then(setAchats);
  }, []);

  const handleAdd = async (achat) => {
    const newAchat = await addAchat(achat);
    setAchats([...achats, newAchat]);
  };

  const handleUpdate = async (achat) => {
    await updateAchat(achat);
    setAchats(achats.map(a => a.id === achat.id ? achat : a));
  };

  const handleDelete = async (id) => {
    if (confirm("Supprimer cet achat ?")) {
      await deleteAchat(id);
      setAchats(achats.filter(a => a.id !== id));
    }
  };

  return (
    <div className="p-6">
      <AchatForm onAdd={handleAdd} />
      <AchatList achats={achats} onUpdate={handleUpdate} onDelete={handleDelete} />
    </div>
  );
}
