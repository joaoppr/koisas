import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/brand/reveal";
import { categories } from "@/lib/categories";
import { cn } from "@/lib/utils";

export function Categories() {
  return (
    <section id="categorias" aria-labelledby="titulo-categorias" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sun-600">Categorias</p>
        <h2 id="titulo-categorias" className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-plum-900 text-balance md:text-5xl">
          Tudo o que o seu dia a dia pede.
        </h2>
        <p className="mt-5 text-lg text-plum-700">Cinco universos de produtos pensados para tornar a casa mais prática, bonita e conectada.</p>
      </Reveal>
      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {categories.map((c, i) => {
          const Icon = c.icon;
          const wide = i < 2;
          return (
            <li key={c.id} className={cn(wide ? "lg:col-span-3" : "lg:col-span-2")}>
              <Reveal delay={i * 70} className="h-full">
                <a
                  href="#onde-comprar"
                  className={cn(
                    "group relative flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-[2rem] p-7 ring-1 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift md:p-8",
                    c.tone === "sun" ? "bg-sun-50 ring-sun-100" : "bg-plum-50 ring-plum-100",
                  )}
                >
                  <span aria-hidden className={cn("absolute -right-10 -top-10 size-44 rounded-full opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100", c.tone === "sun" ? "bg-sun-300" : "bg-plum-300")} />
                  <span className={cn("relative grid size-14 place-items-center rounded-2xl text-white shadow-soft transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110", c.tone === "sun" ? "bg-sun-500" : "bg-plum-700")}>
                    <Icon className="size-7" aria-hidden />
                  </span>
                  <span className="relative mt-10 block">
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-display text-2xl font-bold tracking-tight text-plum-900">{c.name}</span>
                      <ArrowUpRight className="size-5 shrink-0 text-plum-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sun-600" aria-hidden />
                    </span>
                    <span className="mt-2 block max-w-sm text-[15px] leading-relaxed text-plum-700">{c.tagline}</span>
                  </span>
                </a>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
