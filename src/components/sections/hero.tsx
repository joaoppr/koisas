import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HeroVisual } from "@/components/brand/hero-visual";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-plum-50 via-paper to-paper pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="grain pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div>
          <Badge className="mb-6 bg-white ring-1 ring-plum-800/10">
            <span className="size-1.5 rounded-full bg-sun-500" aria-hidden /> Marca brasileira · Presente em +18 marketplaces
          </Badge>
          <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-plum-900 text-balance sm:text-6xl lg:text-[4.4rem]">
            Seu melhor presente <span className="relative whitespace-nowrap text-sun-500">é aqui.<Squiggle /></span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-plum-700 sm:text-xl">
            Mais de 1.000 produtos selecionados para casa, cozinha, organização, decoração e tecnologia, nos marketplaces que você já conhece, com entrega para todo o Brasil.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#onde-comprar" size="lg">
              Ver onde comprar <ArrowRight className="size-5 transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden />
            </Button>
            <Button href="#sobre" variant="ghost" size="lg">Conheça a Koisas</Button>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-plum-700">
            {["Compra segura", "Entrega para todo o Brasil", "Atendimento especializado"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-full bg-sun-100 text-sun-600"><Check className="size-3.5" strokeWidth={3} aria-hidden /></span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

function Squiggle() {
  return (
    <svg aria-hidden viewBox="0 0 220 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-sun-300">
      <path d="M2 9c18-8 34 6 52-1s34-7 52 0 34 7 52 0 34-7 56 0" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
