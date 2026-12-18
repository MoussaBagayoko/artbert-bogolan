export default function History() {
  return (
    <section id="histoire" className="grid bg-[#4a2511] text-white md:grid-cols-2">
      <img src="/images/tissu.jpg" alt="Tissu bogolan" className="h-64 w-full object-cover md:h-full" />
      <div className="p-8">
        <h2 className="text-3xl font-bold text-yellow-400">Notre histoire</h2>
        <p className="mt-4">
          Le bogolan est un tissu africain unique, teint à la main selon un savoir-faire ancestral.
          Dans notre boutique, nous valorisons cet art traditionnel avec des vêtements modernes et élégants, faits avec passion au Mali.
        </p>
      </div>
    </section>
  );
}