import { Link } from "react-router-dom";
import React from "react";

const produits = [
  { id: 1, categorie: "INFORMATIQUE", nom: "Ordinateur Portable Pro 14", prix: "450 000 FCFA" },
  { id: 2, categorie: "PÉRIPHÉRIQUES", nom: "Écran IPS 27 pouces", prix: "135 000 FCFA" },
  { id: 3, categorie: "ACCESSOIRES", nom: "Clavier Mécanique Sans Fil", prix: "45 000 FCFA" },
];

export default function Catalogue() {
  return (
    <main className="max-w-5xl mx-auto px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-slate-900">Notre Catalogue</h1>
          <Link
            to="/nouvel-article"
            className="bg-[#10B981] hover:bg-[#059669] text-white text-xm font-medium px-4 py-3 rounded-md shadow-sm transition"
          >
            + Nouvel article
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-[996px]">
          {produits.map((produit) => (
            <div
              key={produit.id}
              className="bg-white rounded-lg border border-slate-100 shadow-sm p-6 flex flex-col justify-between"
            >
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#10B981] mb-3 mt-3">
                  {produit.categorie}
                </span>
                <h2 className="text-base font-bold text-slate-900 mb-2 text-xl">
                  {produit.nom}
                </h2>
                <p className="text-xs text-slate-500 mb-5">{produit.prix}</p>
              </div>
              <Link
                to={`/catalogue/${produit.id}`}
                className="w-full text-center bg-[#1E293B] hover:bg-green-700 text-white text-xm font-medium py-2.5 rounded-md transition"
              >
                Voir les détails
              </Link>
            </div>
          ))}
        </div>
      </main>

  );
}