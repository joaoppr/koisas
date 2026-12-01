"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-3 flex h-16 max-w-6xl items-center justify-between rounded-full bg-white/80 px-4 pl-5 shadow-soft ring-1 ring-plum-800/5 backdrop-blur-xl md:px-3 md:pl-6 max-md:mx-3">
        <Logo size="sm" priority className="max-h-9" />
        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="rounded-full px-4 py-2 text-sm font-medium text-plum-700 transition-colors hover:bg-plum-50 hover:text-plum-900">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button href="#onde-comprar" size="sm" className="hidden sm:inline-flex">Onde comprar</Button>
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full text-plum-800 transition-colors hover:bg-plum-50 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      <div
        id="menu-mobile"
        className={cn("mx-3 mt-2 origin-top overflow-hidden rounded-3xl bg-white/95 shadow-lift ring-1 ring-plum-800/5 backdrop-blur-xl transition-all duration-300 md:hidden", open ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0")}
      >
        <nav aria-label="Menu móvel" className="flex flex-col p-3">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3.5 font-display text-lg font-semibold text-plum-800 hover:bg-plum-50">
              {n.label}
            </a>
          ))}
          <Button href="#onde-comprar" onClick={() => setOpen(false)} className="mt-2">Onde comprar</Button>
        </nav>
      </div>
    </header>
  );
}
