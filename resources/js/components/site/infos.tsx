export default function Infos() {
  return (
    <section id="infos" className="px-6 pb-6">
      <div className="rounded-lg bg-white p-6 shadow">
        <h2 className="mb-3 text-2xl font-bold">Infos pratiques</h2>
        <ul className="space-y-1 text-sm">
          <li>Adresse : Bamako, Mali</li>
          <li>Horaires d'appel : 8h - 20h</li>
          <li>Horaires d'ouverture : 8h - 18h</li>
          <li>Zones de livraison : Bamako et environs</li>
          <li>Paiement : espèces, Mobile Money, virement</li>
          <li>Échange : sous conditions</li>
        </ul>
        <iframe
          title="Carte de la boutique"
          className="mt-4 h-48 w-full rounded"
          src="https://www.google.com/maps?q=Bamako&output=embed"
          referrerPolicy="no-referrer-when-downgrade"
          loading="lazy"
        />
      </div>
    </section>
  );
}