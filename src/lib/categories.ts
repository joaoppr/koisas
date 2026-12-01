import { Lamp, Smartphone, UtensilsCrossed, LayoutGrid, Sparkles, type LucideIcon } from "lucide-react";
import type { CategoryId } from "@/types";

export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
  icon: LucideIcon;
  tone: "plum" | "sun";
}

export const categories: Category[] = [
  { id: "casa-cozinha", name: "Casa e Cozinha", tagline: "Itens práticos para o preparo, o serviço e o dia a dia da casa.", icon: UtensilsCrossed, tone: "sun" },
  { id: "organizacao", name: "Organização", tagline: "Soluções para deixar cada espaço mais funcional e em ordem.", icon: LayoutGrid, tone: "plum" },
  { id: "tecnologia", name: "Tecnologia", tagline: "Acessórios e gadgets para a rotina conectada.", icon: Smartphone, tone: "plum" },
  { id: "utilidades", name: "Utilidades", tagline: "Pequenas coisas que resolvem grandes situações.", icon: Sparkles, tone: "sun" },
  { id: "decoracao", name: "Decoração", tagline: "Detalhes que dão personalidade e acolhimento aos ambientes.", icon: Lamp, tone: "plum" },
];
