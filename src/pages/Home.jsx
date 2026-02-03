export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-2xl p-10 max-w-lg text-center">
        <h1 className="text-4xl font-extrabold text-indigo-600 mb-4">
          🛒 Gestion des courses familiales
        </h1>
        <p className="text-gray-700 text-lg mb-6">
          Bienvenue dans votre application de suivi des achats.<br />
          Suivez vos dépenses, analysez vos habitudes et gardez le contrôle.
        </p>
        <div className="flex justify-center gap-4">
          <a
            href="/achats"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg shadow-md transition"
          >
            Voir les achats
          </a>
          <a
            href="/statistiques"
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-lg shadow-md transition"
          >
            Statistiques
          </a>
        </div>
      </div>
    </div>
  );
}
