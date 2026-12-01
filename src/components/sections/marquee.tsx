import { marketplaces } from "@/lib/marketplaces";

export function MarketplaceMarquee() {
  const items = marketplaces.filter((m) => m.status === "ativo");
  const row = [...items, ...items];
  return (
    <section aria-label="Marketplaces onde a Koisas vende" className="border-y border-plum-100 bg-white py-6">
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max animate-marquee items-center gap-12 pr-12">
          {row.map((m, i) => (
            <li key={`${m.id}-${i}`} aria-hidden={i >= items.length} className="flex items-center gap-3 font-display text-lg font-bold tracking-tight text-plum-800/55">
              <span className="size-1.5 rounded-full bg-sun-400" aria-hidden />
              {m.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
