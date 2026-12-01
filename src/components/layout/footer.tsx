import { Mail, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { nav, site } from "@/lib/site";

type IconProps = { className?: string; "aria-hidden"?: boolean };
const Instagram = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
);
const Facebook = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" /></svg>
);

export function Footer() {
  const socials = [
    { href: site.social.instagram, label: "Instagram da Koisas", Icon: Instagram },
    { href: site.social.facebook, label: "Facebook da Koisas", Icon: Facebook },
  ].filter((s) => s.href);
  const contacts = [
    { href: site.contact.email ? `mailto:${site.contact.email}` : undefined, label: site.contact.email, Icon: Mail },
    { href: site.contact.whatsapp, label: "WhatsApp", Icon: MessageCircle },
  ].filter((c) => c.href);

  return (
    <footer className="border-t border-plum-100 bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo size="md" />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-plum-700">{site.slogan} Casa, cozinha, organização, decoração e tecnologia, com entrega para todo o Brasil.</p>
        </div>
        <nav aria-label="Rodapé">
          <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-plum-500">Navegue</p>
          <ul className="mt-4 space-y-2.5">
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} className="text-[15px] font-medium text-plum-800 transition-colors hover:text-sun-600">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-plum-500">Contato</p>
          <ul className="mt-4 space-y-2.5 text-[15px] text-plum-800">
            <li>Atendimento pelos canais de cada marketplace</li>
            {contacts.map(({ href, label, Icon }) => (
              <li key={href}><a href={href} className="inline-flex items-center gap-2 font-medium transition-colors hover:text-sun-600"><Icon className="size-4" aria-hidden />{label}</a></li>
            ))}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full bg-plum-50 text-plum-700 transition-all hover:-translate-y-0.5 hover:bg-sun-500 hover:text-white"><Icon className="size-5" aria-hidden /></a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-plum-100">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs leading-relaxed text-plum-600">
          © {new Date().getFullYear()} {site.legalName} · CNPJ {site.cnpj}. Todos os direitos reservados. Marcas de marketplaces citadas pertencem aos respectivos titulares.
        </p>
      </div>
    </footer>
  );
}
