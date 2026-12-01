import type { Marketplace } from "@/types";

/**
 * Marketplaces citados na comunicação da marca (documento "Quem somos").
 * IMPORTANTE: as URLs abaixo são buscas pela marca "koisas" em cada plataforma.
 * Substitua pelo link oficial da loja de cada marketplace quando disponível.
 */
export const marketplaces: Marketplace[] = [
  { id: "mercado-livre", name: "Mercado Livre", status: "ativo", featured: true, url: "https://lista.mercadolivre.com.br/koisas", hue: "#ffd400" },
  { id: "shopee", name: "Shopee", status: "ativo", featured: true, url: "https://shopee.com.br/search?keyword=koisas", hue: "#ee4d2d" },
  { id: "magalu", name: "Magalu", status: "ativo", featured: true, url: "https://www.magazineluiza.com.br/busca/koisas/", hue: "#0086ff" },
  { id: "americanas", name: "Americanas", status: "ativo", featured: true, url: "https://www.americanas.com.br/busca/koisas", hue: "#e60014" },
  { id: "amazon", name: "Amazon", status: "em-breve", featured: true, hue: "#ff9900" },
  { id: "submarino", name: "Submarino", status: "ativo", url: "https://www.submarino.com.br/busca/koisas", hue: "#0b6cff" },
  { id: "shoptime", name: "Shoptime", status: "ativo", url: "https://www.shoptime.com.br/busca/koisas", hue: "#ff3b6b" },
  { id: "casas-bahia", name: "Casas Bahia", status: "ativo", url: "https://www.casasbahia.com.br/koisas/b", hue: "#0b3fa8" },
  { id: "ponto", name: "Ponto Frio", status: "ativo", url: "https://www.pontofrio.com.br/koisas/b", hue: "#d6001c" },
  { id: "extra", name: "Extra", status: "ativo", url: "https://www.extra.com.br/koisas/b", hue: "#e4002b" },
  { id: "leroy-merlin", name: "Leroy Merlin", status: "ativo", url: "https://www.leroymerlin.com.br/search?term=koisas", hue: "#78be20" },
  { id: "netshoes", name: "Netshoes", status: "em-breve" },
  { id: "olx", name: "OLX", status: "em-breve" },
  { id: "enjoei", name: "Enjoei", status: "em-breve" },
  { id: "carrefour", name: "Carrefour", status: "em-breve" },
  { id: "google-shopping", name: "Google Shopping", status: "em-breve" },
];

export const featured = marketplaces.filter((m) => m.featured);
export const otherActive = marketplaces.filter((m) => !m.featured && m.status === "ativo");
export const upcoming = marketplaces.filter((m) => !m.featured && m.status === "em-breve");
