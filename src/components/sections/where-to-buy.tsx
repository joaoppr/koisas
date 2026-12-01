import { ArrowUpRight, Clock } from "lucide-react";
import { Reveal } from "@/components/brand/reveal";
import { Badge } from "@/components/ui/badge";
import { featured, otherActive, upcoming } from "@/lib/marketplaces";
import { cn } from "@/lib/utils";

export function WhereToBuy() {
  return (
    <section id="onde-comprar" aria-labelledby="titulo-onde" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sun-600">Onde comprar</p>
        <h2 id="titulo-onde" className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-plum-900 text-balance md:text-5xl">
          Encontre a Koisas no marketplace que você prefere.
        </h2>
        <p className="mt-5 text-lg text-plum-700">Compre com a segurança e as formas de pagamento da plataforma que você já usa.</p>
      </Reveal>
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((m, i) => {
          const soon = m.status === "em-breve";
          const inner = (
            <>
              <span className="flex items-center justify-between">
                <span className="grid size-14 place-items-center rounded-2xl font-display text-2xl font-extrabold text-white shadow-soft" style={{ background: m.hue ?? "#381060" }}>
                  <span style={m.id === "mercado-livre" ? { color: "#2d3277" } : undefined}>{m.name[0]}</span>
                </span>
                {soon ? (
                  <Badge className="bg-sun-100 text-sun-700"><Clock className="size-3" aria-hidden /> Em breve</Badge>
                ) : (
                  <ArrowUpRight className="size-6 text-plum-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-sun-600" aria-hidden />
                )}
              </span>
              <span className="mt-8 block font-display text-2xl font-bold tracking-tight text-plum-900">{m.name}</span>
              <span className="mt-1.5 block text-[15px] text-plum-700">{soon ? "Estamos chegando por lá." : "Busque produtos Koisas no marketplace."}</span>
              {!soon && <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sun-600">Buscar Koisas <ArrowUpRight className="size-4" aria-hidden /></span>}
            </>
          );
          const cls = cn("group block h-full rounded-[1.75rem] p-7 ring-1 transition-all duration-500", soon ? "bg-plum-50 ring-plum-100" : "bg-white shadow-soft ring-plum-800/5 hover:-translate-y-1.5 hover:shadow-lift hover:ring-plum-300");
          return (
            <li key={m.id}>
              <Reveal delay={i * 70} className="h-full">
                {soon || !m.url ? <div className={cls}>{inner}</div> : (
                  <a href={m.url} target="_blank" rel="noopener noreferrer" aria-label={`Buscar Koisas no ${m.name} (abre em nova aba)`} className={cls}>{inner}</a>
                )}
              </Reveal>
            </li>
          );
        })}
        <li className="sm:col-span-2 lg:col-span-1">
          <Reveal delay={350} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-[1.75rem] bg-plum-800 p-7 text-white">
              <p className="font-display text-xl font-bold leading-snug">E também em:</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {otherActive.map((m) => (
                  <li key={m.id}>
                    {m.url ? (
                      <a href={m.url} target="_blank" rel="noopener noreferrer" aria-label={`Buscar Koisas no ${m.name} (abre em nova aba)`} className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium ring-1 ring-white/15 transition-colors hover:bg-white hover:text-plum-800">{m.name}</a>
                    ) : (
                      <span className="inline-flex rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium ring-1 ring-white/15">{m.name}</span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/15 pt-4 text-sm text-plum-200">
                Em breve: {upcoming.map((m) => m.name).join(", ")}.
              </p>
            </div>
          </Reveal>
        </li>
      </ul>
    </section>
  );
}
