import { Headset, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { Reveal } from "@/components/brand/reveal";

const items = [
  { icon: ShieldCheck, title: "Compra segura", text: "Seu pedido fica registrado e você acompanha a entrega do início ao fim, direto na plataforma em que comprou." },
  { icon: Truck, title: "Entrega para todo o Brasil", text: "Logística pensada para chegar ao seu endereço, da capital ao interior, com a qualidade que o seu presente merece." },
  { icon: PackageCheck, title: "Produtos selecionados", text: "Mais de 1.000 itens escolhidos com critério, com ampla diversidade para cada necessidade e ocasião." },
  { icon: Headset, title: "Atendimento especializado", text: "Chat e canais de atendimento para tirar dúvidas e apoiar você na hora de decidir a compra." },
];

export function Differentials() {
  return (
    <section id="diferenciais" aria-labelledby="titulo-diferenciais" className="bg-plum-50 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sun-600">Diferenciais</p>
          <h2 id="titulo-diferenciais" className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-plum-900 text-balance md:text-5xl">
            Comprar fica simples quando tudo funciona.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-plum-700">Quatro compromissos que sustentam a experiência Koisas em cada pedido.</p>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <li key={it.title}>
                <Reveal delay={i * 80} className="h-full">
                  <article className="group h-full rounded-[1.75rem] bg-white p-7 shadow-soft ring-1 ring-plum-800/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                    <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-sun-400 to-sun-500 text-white shadow-[0_10px_24px_-10px_rgb(243_107_16/0.8)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-plum-900">{it.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-plum-700">{it.text}</p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
