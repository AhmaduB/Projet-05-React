import React from "react";
import { useParams, Link } from "react-router-dom";
import { produits } from "../data/produits";

export default function ProductDetail() {
  const { id } = useParams();
  const produit = produits.find((p) => p.id === parseInt(id));

  if (!produit) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center">
        <p className="text-slate-600 mb-4">Produit introuvable.</p>
        <Link to="/catalogue" className="text-[#10B981] font-medium hover:underline">
          ← Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F8FAFC] font-sans text-slate-900 min-h-screen">

      <main className="max-w-xl mx-auto px-6 py-12">
        <div className="bg-white rounded-lg border border-slate-100 shadow-sm p-8">
          <span className="block text-[13px] font-bold uppercase tracking-wider text-[#10B981] mb-2">
            {produit.categorie}
          </span>

          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            {produit.nom}
          </h1>

          <p className="text-2xl font-bold text-[#10B981] mb-8">
            {produit.prix}
          </p>

          <p className="text-xm text-slate-500 leading-relaxed mb-8">
            {produit.description}
          </p>

          <Link
            to="/catalogue"
            className="inline-flex items-center gap-1.5 text-xm font-medium text-[#10B981] hover:text-[#059669] transition"
          >
            <span>←</span> Retour au catalogue
          </Link>
        </div>
      </main>
    </div>
  );
}
