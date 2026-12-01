import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { MarketplaceMarquee } from "@/components/sections/marquee";
import { Credibility } from "@/components/sections/credibility";
import { Categories } from "@/components/sections/categories";
import { Differentials } from "@/components/sections/differentials";
import { WhereToBuy } from "@/components/sections/where-to-buy";
import { About } from "@/components/sections/about";
import { Faq, faqs } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${site.url}/#org`, name: "Koisas", legalName: site.legalName, url: site.url, logo: `${site.url}/brand/logo.png`, slogan: site.slogan, foundingDate: String(site.foundedPhysical), taxID: site.cnpj, areaServed: "BR" },
    { "@type": "WebSite", "@id": `${site.url}/#site`, url: site.url, name: "Koisas.net", inLanguage: "pt-BR", publisher: { "@id": `${site.url}/#org` } },
    { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <MarketplaceMarquee />
        <Credibility />
        <Categories />
        <Differentials />
        <WhereToBuy />
        <About />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
