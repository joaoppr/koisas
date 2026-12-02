import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: {
    width: 110,
    height: 45,
    maxW: 120,
    maxH: 40,
    containerClass: "w-[105px] h-[36px] sm:w-[115px] sm:h-[40px]",
    imgClass: "h-8 sm:h-9 w-auto max-h-9 max-w-[115px]",
  },
  md: {
    width: 140,
    height: 58,
    maxW: 155,
    maxH: 52,
    containerClass: "w-[135px] h-[48px] sm:w-[145px] sm:h-[52px]",
    imgClass: "h-11 sm:h-12 w-auto max-h-12 max-w-[145px]",
  },
  lg: {
    width: 220,
    height: 91,
    maxW: 240,
    maxH: 85,
    containerClass: "w-[200px] h-[75px] sm:w-[230px] sm:h-[85px]",
    imgClass: "h-16 sm:h-20 w-auto max-h-20 max-w-[230px]",
  },
} as const;

export function Logo({
  className,
  priority = false,
  size = "md",
}: {
  className?: string;
  priority?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const cfg = SIZES[size];
  return (
    <Link
      href="/"
      aria-label="Koisas, página inicial"
      className={cn(
        "relative inline-flex items-center shrink-0 overflow-hidden transition-opacity hover:opacity-90",
        cfg.containerClass,
        className,
      )}
      style={{ maxWidth: `${cfg.maxW}px`, maxHeight: `${cfg.maxH}px` }}
    >
      <Image
        src="/brand/logo-420.webp"
        alt="Koisas!"
        width={cfg.width}
        height={cfg.height}
        priority={priority}
        className={cn(cfg.imgClass, "object-contain object-left select-none")}
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          width: "auto",
          height: "auto",
        }}
      />
    </Link>
  );
}
