/**
 * Configuração central da marca. Para trocar contatos, redes e domínio,
 * edite aqui ou use as variáveis NEXT_PUBLIC_* (ver .env.example).
 */
const env = (key: string) => process.env[key]?.trim() || undefined;

export const site = {
  name: "Koisas",
  legalName: "Koisas E-commerce Ltda",
  cnpj: "41.817.798/0001-46",
  url: env("NEXT_PUBLIC_SITE_URL") ?? "https://koisas.net",
  slogan: "Seu melhor presente é aqui!",
  title: "Koisas.net | Casa, cozinha, organização e tecnologia nos maiores marketplaces",
  description:
    "Mais de 1.000 produtos selecionados para casa, cozinha, organização, decoração, tecnologia e dia a dia. A Koisas está em mais de 18 marketplaces e entrega para todo o Brasil.",
  foundedPhysical: 2015,
  foundedOnline: 2021,
  contact: {
    email: env("NEXT_PUBLIC_CONTACT_EMAIL"),
    whatsapp: env("NEXT_PUBLIC_WHATSAPP_URL"),
  },
  social: {
    instagram: env("NEXT_PUBLIC_INSTAGRAM_URL"),
    facebook: env("NEXT_PUBLIC_FACEBOOK_URL"),
  },
} as const;

export const nav = [
  { href: "#categorias", label: "Categorias" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#onde-comprar", label: "Onde comprar" },
  { href: "#sobre", label: "Sobre" },
] as const;
