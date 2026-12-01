import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/brand/reveal";

export const faqs = [
  { q: "Onde posso comprar os produtos da Koisas?", a: "Nos marketplaces em que a Koisas está presente, como Mercado Livre, Shopee, Magalu, Americanas, Submarino, Shoptime, Casas Bahia, Ponto Frio, Extra e Leroy Merlin. Veja a seção Onde comprar." },
  { q: "A Koisas entrega para todo o Brasil?", a: "Sim. Entregamos para todo o país, e o prazo e o frete são informados na página do produto de cada marketplace." },
  { q: "Como acompanho o meu pedido?", a: "Seu pedido fica registrado e você acompanha a entrega do início ao fim na própria plataforma em que realizou a compra." },
  { q: "Como falo com o atendimento?", a: "Pelos canais de atendimento e chat disponíveis no marketplace onde você comprou, com apoio para as dúvidas que surgirem antes e depois da compra." },
];

export function Faq() {
  return (
    <section aria-labelledby="titulo-faq" className="mx-auto max-w-3xl px-5 py-24 md:py-32">
      <Reveal className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sun-600">Dúvidas frequentes</p>
        <h2 id="titulo-faq" className="mt-4 font-display text-4xl font-extrabold tracking-tight text-plum-900 md:text-5xl">Antes de comprar</h2>
      </Reveal>
      <Reveal className="mt-10 rounded-[2rem] bg-white px-6 shadow-soft ring-1 ring-plum-800/5 md:px-10">
        <Accordion type="single" collapsible>
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`i${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
