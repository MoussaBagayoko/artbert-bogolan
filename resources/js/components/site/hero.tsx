import { TEL } from '@/data/site';
import { Link } from '@inertiajs/react';

export default function Hero() {
  return (
    <section
      id="accueil"
      className="flex min-h-[420px] items-center bg-[#4a2511] bg-cover bg-center px-6 text-white"
      style={{ backgroundImage: "url('/images/hero.jpg')" }}
    >
      <div className="max-w-xl">
        <h1 className="text-4xl font-bold md:text-5xl">
          Le Bogolan, <span className="text-yellow-400">notre identité !</span>
        </h1>
        <p className="mt-4 italic">Des vêtements traditionnels africains élégants et authentiques.</p>
        <Link href={`tel:${TEL}`} className="mt-6 inline-block rounded-full bg-yellow-400 px-6 py-3 font-semibold text-[#3b2314]">
          Appeler la boutique
        </Link>
      </div>
    </section>
  );
}