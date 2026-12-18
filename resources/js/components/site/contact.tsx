import { EMAIL, TEL, TEL_AFFICHE } from '@/data/site';
import { Link } from '@inertiajs/react';

export default function Contact() {
  return (
    <section id="contact" className="px-6 pb-10">
      <div className="rounded-lg bg-white p-6 shadow">
        <h2 className="mb-3 text-2xl font-bold">Nous contacter</h2>
        <ul className="space-y-2 text-sm">
          <li><Link href={`tel:${TEL}`}>Téléphone : {TEL_AFFICHE}</Link></li>
          <li><Link href={`https://wa.me/${TEL.replace('+', '')}`}>WhatsApp : {TEL_AFFICHE}</Link></li>
          <li><Link href={`mailto:${EMAIL}`}>{EMAIL}</Link></li>
        </ul>
      </div>
    </section>
  );
}