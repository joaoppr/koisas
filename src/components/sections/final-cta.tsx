import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/brand/reveal";

export function FinalCta() {
  return (
    <section aria-labelledby="titulo-cta" className="px-5 pb-24 md:pb-32">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-plum-900 px-7 py-16 text-center text-white md:px-16 md:py-24">
        <div className="pointer-events-none absolute -left-20 -top-20 size-96 rounded-full bg-plum-600/50 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-24 -right-10 size-96 rounded-full bg-sun-500/30 blur-3xl" aria-hidden />
        <div className="grain absolute inset-0 opacity-30" aria-hidden />
        <div className="relative">
          <h2 id="titulo-cta" className="mx-auto max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance md:text-6xl">
            Seu melhor presente é aqui.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-plum-200">Escolha o marketplace, encontre o que você precisa e receba onde estiver, em todo o Brasil.</p>
          <div className="mt-10 flex justify-center">
            <Button href="#onde-comprar" size="lg">
              Ir para os marketplaces <ArrowRight className="size-5 transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden />
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
