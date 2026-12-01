import { Boxes, Lamp, Smartphone, UtensilsCrossed, ShieldCheck, Truck, Star } from "lucide-react";

/** Composição exclusiva: sacola da marca em uma vitrine orbital, com cartões flutuantes. Sem imagens externas. */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]" aria-hidden>
      <div className="absolute inset-[6%] rounded-full bg-gradient-to-br from-plum-200 via-plum-100 to-sun-100 blur-2xl" />
      <svg viewBox="0 0 520 520" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="tile" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5e2a9c" /><stop offset="1" stopColor="#260a47" /></linearGradient>
          <linearGradient id="bag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff8a3d" /><stop offset="1" stopColor="#f36b10" /></linearGradient>
          <radialGradient id="glow" cx=".5" cy=".4" r=".6"><stop offset="0" stopColor="#c4a0ee" stopOpacity=".55" /><stop offset="1" stopColor="#c4a0ee" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="260" cy="260" r="236" fill="none" stroke="#381060" strokeOpacity=".14" strokeDasharray="2 9" strokeLinecap="round" strokeWidth="2.5" />
        <circle cx="260" cy="260" r="180" fill="none" stroke="#381060" strokeOpacity=".1" strokeWidth="1.5" />
        <rect x="110" y="104" width="300" height="320" rx="68" fill="url(#tile)" />
        <rect x="110" y="104" width="300" height="320" rx="68" fill="url(#glow)" />
        <g transform="rotate(-8 260 270)">
          <path d="M214 214c0-48 26-76 56-76s56 28 56 76" fill="none" stroke="#ffe9d9" strokeWidth="14" strokeLinecap="round" />
          <path d="M196 214h128l22 138a14 14 0 0 1-14 16H188a14 14 0 0 1-14-16z" fill="url(#bag)" />
          <path d="M196 214h128l5 30H191z" fill="#fff" fillOpacity=".18" />
          <circle cx="226" cy="238" r="7.5" fill="#fff" /><circle cx="294" cy="238" r="7.5" fill="#fff" />
          <path d="M214 300q46 34 92 0" fill="none" stroke="#fff" strokeOpacity=".9" strokeWidth="9" strokeLinecap="round" />
        </g>
        {[[96, 150, 7, "#f36b10"], [440, 92, 5, "#a56fe0"], [452, 330, 8, "#ffb07a"], [70, 372, 5, "#a56fe0"], [388, 448, 6, "#f36b10"]].map(([x, y, r, c], i) => (
          <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} />
        ))}
        {[[132, 70], [472, 210], [58, 276]].map(([x, y], i) => (
          <path key={i} transform={`translate(${x} ${y})`} d="M0-11l3.2 7.6L11 0l-7.8 3.4L0 11l-3.2-7.6L-11 0l7.8-3.4z" fill="#f36b10" fillOpacity=".85" />
        ))}
      </svg>

      <Chip className="left-[-2%] top-[18%] animate-float" icon={<ShieldCheck className="size-5 text-plum-600" />} title="Compra segura" sub="Pedido acompanhado" />
      <Chip className="right-[-3%] top-[44%] animate-float [animation-delay:-2.3s]" icon={<Truck className="size-5 text-sun-600" />} title="Todo o Brasil" sub="Entrega nacional" />
      <Chip className="bottom-[8%] left-[6%] animate-float [animation-delay:-4.1s]" icon={<Star className="size-5 text-sun-500" />} title="+1.000 produtos" sub="Selecionados" />

      <Bubble className="right-[14%] top-[6%]" delay="-1s"><UtensilsCrossed className="size-5" /></Bubble>
      <Bubble className="left-[10%] bottom-[34%]" delay="-3s"><Boxes className="size-5" /></Bubble>
      <Bubble className="right-[8%] bottom-[12%]" delay="-5s"><Smartphone className="size-5" /></Bubble>
      <Bubble className="left-[30%] top-[2%]" delay="-6s"><Lamp className="size-5" /></Bubble>
    </div>
  );
}

function Chip({ className, icon, title, sub }: { className?: string; icon: React.ReactNode; title: string; sub: string }) {
  return (
    <div className={`absolute flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-3 shadow-lift ring-1 ring-plum-800/5 backdrop-blur ${className}`}>
      <span className="grid size-10 place-items-center rounded-xl bg-plum-50">{icon}</span>
      <span className="leading-tight"><span className="block font-display text-sm font-bold text-plum-900">{title}</span><span className="block text-xs text-plum-600">{sub}</span></span>
    </div>
  );
}

function Bubble({ className, children, delay }: { className?: string; children: React.ReactNode; delay: string }) {
  return (
    <span style={{ animationDelay: delay }} className={`absolute grid size-12 animate-float place-items-center rounded-full bg-white text-plum-700 shadow-soft ring-1 ring-plum-800/5 ${className}`}>
      {children}
    </span>
  );
}
