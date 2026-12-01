export type MarketplaceStatus = "ativo" | "em-breve";

export interface Marketplace {
  id: string;
  name: string;
  status: MarketplaceStatus;
  featured?: boolean;
  url?: string;
  hue?: string;
}

/** Base para a futura loja própria (catálogo, carrinho, checkout). */
export interface Product {
  id: string;
  slug: string;
  title: string;
  category: CategoryId;
  priceCents: number;
  images: string[];
  marketplaceLinks: Partial<Record<string, string>>;
}

export type CategoryId = "casa-cozinha" | "organizacao" | "tecnologia" | "utilidades" | "decoracao";
