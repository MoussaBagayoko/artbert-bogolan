import { etapes } from '@/data/site';

export default function HowToOrder() {
  return (
    <section id="commander" className="px-6 py-10">
      <h2 className="mb-6 text-center text-3xl font-bold">Comment commander ?</h2>
      <ol className="grid gap-4 md:grid-cols-4">
        {etapes.map((e, i) => (
          <li key={e} className="rounded-lg bg-white p-4 text-center shadow">
            <span className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#4a2511] text-white">
              {i + 1}
            </span>
            <p>{e}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}