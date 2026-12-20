import { useState } from "react";
 
export default function AjouterArticle() {
  const [formData, setFormData] = useState({
    nom: "",
    categorie: "Périphériques",
    prix: "",
    description: "",
  });

  // Mettre à jour les données en temps réel
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Article enregistré :", formData);
    setFormData({
    nom: "",
    categorie: "Périphériques",
    prix: "",
    description: "",
  });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-start justify-center pt-12 px-4">
      <div className="w-full max-w-lg bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          Ajouter un nouvel article
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="nom"
              className="block text-xs font-medium text-gray-600 mb-1"
            >
              Nom de l'article
            </label>
            <input
              type="text"
              id="nom"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              placeholder="Ex: Souris test"
              required
              className="w-full px-3.5 py-2 text-sm text-gray-700 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
            />
          </div>

          <div>
            <label
              htmlFor="categorie"
              className="block text-xs font-medium text-gray-600 mb-1"
            >
              Catégorie
            </label>
            <select
              id="categorie"
              name="categorie"
              value={formData.categorie}
              onChange={handleChange}
              className="w-full px-3.5 py-2 text-sm text-gray-700 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
            >
              <option value="Périphériques">Périphériques</option>
              <option value="Ordinateurs">Ordinateurs</option>
              <option value="Accessoires">Accessoires</option>
              <option value="Audio">Audio</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="prix"
              className="block text-xs font-medium text-gray-600 mb-1"
            >
              Prix (en FCFA)
            </label>
            <input
              type="number"
              id="prix"
              name="prix"
              value={formData.prix}
              onChange={handleChange}
              placeholder="1200"
              required
              className="w-full px-3.5 py-2 text-sm text-gray-700 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-xs font-medium text-gray-600 mb-1"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              placeholder="test ajout article"
              required
              className="w-full px-3.5 py-2 text-sm text-gray-700 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
            ></textarea>
          </div>

          <div className="flex items-center justify-end gap-4 pt-3">
            <button
              type="button"
              onClick={() => window.history.back()}
              className="text-sm font-medium text-gray-600 hover:text-gray-800 transition cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              onClick={handleSubmit}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-md shadow-xs transition cursor-pointer"
            >
              Enregistrer l'article
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
