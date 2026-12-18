import { Head, Link } from '@inertiajs/react';
import { Menu, Phone, Shirt, X } from 'lucide-react';
import { PropsWithChildren, useState } from 'react';
import { EMAIL, menu, TEL } from '@/data/site';

type Props = PropsWithChildren<{ title: string; description?: string }>;

export default function PublicLayout({ title, description, children }: Props) {
  const [ouvert, setOuvert] = useState(false);

  return (
    <>
      <Head title={title}>
        {description && <meta name="description" content={description} />}
      </Head>

      <div className="scroll-smooth bg-[#fbf6ee] pb-24 text-[#3b2314]">
        <header className="sticky top-0 z-10 border-b-2 border-yellow-400 bg-[#4a2511] text-white shadow-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="#accueil" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 text-[#3b2314]">
                <Shirt size={20} />
              </span>
              <strong className="text-xl tracking-wide">Yeleen-creation</strong>
            </Link>

            <nav className="hidden items-center gap-1 text-sm md:flex">
              {menu.map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  className="rounded-full px-3 py-2 transition hover:bg-yellow-400 hover:text-[#3b2314]"
                >
                  {m.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              className="md:hidden"
              onClick={() => setOuvert(!ouvert)}
              aria-label="Ouvrir le menu"
              aria-expanded={ouvert}
            >
              {ouvert ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {ouvert && (
            <nav className="flex flex-col border-t border-white/20 bg-[#4a2511] px-4 pb-3 md:hidden">
              {menu.map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  onClick={() => setOuvert(false)}
                  className="border-b border-white/10 py-3"
                >
                  {m.label}
                </Link>
              ))}
            </nav>
          )}
        </header>

        <main>{children}</main>

        <footer className="bg-[#4a2511] px-4 py-4 text-center text-sm text-white">
          © {new Date().getFullYear()} Yeleen-creation . Tous droits réservés. · {EMAIL}
        </footer>

        {/* <Link
          href={`tel:${TEL}`}
          className="fixed bottom-3 left-3 right-3 z-20 flex items-center justify-center gap-2 rounded-full bg-yellow-400 py-3 text-lg font-bold text-[#3b2314] shadow-lg"
        >
          <Phone size={20} /> Appeler
        </Link> */}
      </div>
    </>
  );
}