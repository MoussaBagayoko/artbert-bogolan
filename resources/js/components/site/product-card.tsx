import { Produit, TEL } from '@/data/site';
import { Link } from '@inertiajs/react';

export default function ProductCard({ produit }: { produit: Produit }) {
  return (
    <article className="overflow-hidden rounded-lg bg-white shadow">
      <img src={`/images/${produit.img}`} alt={produit.nom} className="h-64 w-full object-cover" />
      <div className="p-4">
        <p className="text-xs text-gray-500">Réf. {produit.ref}</p>
        <h3 className="font-semibold">{produit.nom}</h3>
        <p className="text-sm">À partir de : {produit.prix}</p>
        <p className="text-sm">Tailles : {produit.tailles}</p>
        <p className="text-sm text-green-700">Disponible</p>
        <Link href={`tel:${TEL}`} className="mt-3 block rounded bg-[#4a2511] py-2 hover:bg-yellow-400 text-bold text-center text-white">
          Appeler pour commander
        </Link>
      </div>
    </article>
  );
}