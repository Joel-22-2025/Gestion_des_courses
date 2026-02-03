import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Achats from "./pages/Achats";
import Statistiques from "./pages/Statistiques";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="bg-blue-600 text-white p-4 flex gap-4">
        <a href="/">Accueil</a>
        <a href="/achats">Achats</a>
        <a href="/statistiques">Statistiques</a>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/achats" element={<Achats />} />
        <Route path="/statistiques" element={<Statistiques />} />
      </Routes>
    </BrowserRouter>
  );
}
