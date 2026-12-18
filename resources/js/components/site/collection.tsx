import { useState } from 'react';
import ProductCard from '@/components/site/product-card';
import { categories, produits, type Categorie } from '@/data/site';

export default function Collection() {
  const [actif, setActif] = useState<Categorie>('Tous');

  const liste =
    actif === 'Tous' ? produits : produits.filter((p) => p.categorie === actif);

  return (
    <section id="collection" className="px-6 py-10">
      <h2 className="mb-6 text-center text-3xl font-bold">Nos modèles en vedette</h2>

      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActif(c)}
            aria-pressed={actif === c}
            className={`rounded-full border border-[#4a2511] px-4 py-1 text-sm ${
              actif === c ? 'bg-[#4a2511] text-white' : 'bg-white text-[#4a2511]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {liste.map((p) => (
          <ProductCard key={p.ref} produit={p} />
        ))}
      </div>

      {liste.length === 0 && (
        <p className="text-center text-sm">Aucun modèle dans cette catégorie.</p>
      )}
    </section>
  );
}