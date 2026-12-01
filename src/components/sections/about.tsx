import { Reveal } from "@/components/brand/reveal";

const values = [
  ["Responsabilidade", "Assumimos e honramos nossos compromissos."],
  ["Integridade", "Agimos com transparência, ética e honestidade."],
  ["Respeito", "Cultivamos a consideração pelo outro."],
  ["Inovação", "Buscamos soluções criativas para evoluir o convencional."],
  ["União", "O coletivo prevalece sobre o individual."],
  ["Coragem", "Temos força e confiança para superar limites."],
];

const timeline = [
  { year: "2015", text: "Abre a primeira loja física, a Móveis Casa Rústica, e nasce a vontade de crescer e desbravar novos horizontes." },
  { year: "2021", text: "A Koisas ganha vida como plataforma de vendas online, apostando no poder transformador da tecnologia." },
  { year: "Hoje", text: "Presente em mais de 18 marketplaces, com mais de 1.000 produtos e entrega para todo o Brasil." },
];

export function About() {
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="bg-plum-50 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sun-600">Sobre a Koisas</p>
            <h2 id="titulo-sobre" className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-plum-900 text-balance md:text-5xl">
              De uma loja física a uma marca presente no Brasil inteiro.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-plum-700">
              A Koisas nasceu da sinergia de quatro amigos e de seis anos de preparo. Hoje atua com foco na inovação das pequenas e grandes coisas, sempre instigada a gerar mais com menos.
            </p>
            <figure className="mt-8 rounded-3xl bg-white p-7 shadow-soft ring-1 ring-plum-800/5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-plum-500">Nosso propósito</p>
              <blockquote className="mt-3 font-display text-xl font-semibold leading-snug text-plum-900">
                Conectar compradores e vendedores em uma comunidade digital acessível, prática e segura.
              </blockquote>
            </figure>
          </Reveal>
          <ol className="relative space-y-8 border-l-2 border-dashed border-plum-300 pl-8">
            {timeline.map((t, i) => (
              <li key={t.year} className="relative">
                <Reveal delay={i * 100}>
                  <span className="absolute -left-[2.62rem] top-1 grid size-5 place-items-center rounded-full bg-sun-500 ring-4 ring-plum-50" aria-hidden />
                  <p className="font-display text-3xl font-extrabold text-plum-800">{t.year}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-plum-700 md:text-base">{t.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <Reveal className="mt-20">
          <h3 className="font-display text-2xl font-bold tracking-tight text-plum-900">Nossos valores</h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([name, text]) => (
              <li key={name} className="rounded-2xl bg-white p-5 ring-1 ring-plum-800/5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft">
                <p className="font-display text-lg font-bold text-plum-800">{name}</p>
                <p className="mt-1 text-sm leading-relaxed text-plum-700">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
