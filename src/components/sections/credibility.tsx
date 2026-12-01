import { Reveal } from "@/components/brand/reveal";

const stats = [
  { value: "+1.000", label: "produtos selecionados", note: "Casa, cozinha, organização e mais" },
  { value: "+18", label: "marketplaces", note: "No Brasil e no mundo" },
  { value: "1.000", label: "pedidos em e-commerces", note: "Uma marca histórica celebrada" },
  { value: "2015", label: "raízes no varejo", note: "Da loja física ao digital" },
];

export function Credibility() {
  return (
    <section aria-labelledby="credibilidade" className="relative overflow-hidden bg-plum-900 py-20 text-white md:py-28">
      <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-plum-600/40 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-32 -left-16 size-96 rounded-full bg-sun-500/20 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sun-300">Experiência que se vê</p>
          <h2 id="credibilidade" className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            Uma marca que cresceu vendendo online, pedido a pedido.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-plum-200">
            Integrada aos principais hubs, ERPs e plataformas de e-commerce, a Koisas combina variedade, atendimento próximo e logística para entregar em todo o país.
          </p>
        </Reveal>
        <dl className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="bg-plum-900/80 p-7 backdrop-blur md:p-9">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-display text-5xl font-extrabold tracking-tight text-white md:text-6xl">{s.value}</span>
                <span className="mt-3 block font-semibold text-sun-300">{s.label}</span>
                <span className="mt-1 block text-sm text-plum-300">{s.note}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
