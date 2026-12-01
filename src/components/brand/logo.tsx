import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const SIZES = {
  sm: { width: 105, height: 43, imgClass: "h-8 sm:h-9 w-auto max-h-9" },
  md: { width: 135, height: 56, imgClass: "h-11 sm:h-12 w-auto max-h-12" },
  lg: { width: 220, height: 91, imgClass: "h-16 sm:h-20 w-auto max-h-20" },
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
      className={cn("flex items-center shrink-0 transition-opacity hover:opacity-90", className)}
    >
      <Image
        src="/brand/logo-420.webp"
        alt="Koisas!"
        width={cfg.width}
        height={cfg.height}
        priority={priority}
        className={cn(cfg.imgClass, "object-contain select-none")}
        style={{ width: "auto", height: "auto", maxHeight: `${cfg.height}px` }}
      />
    </Link>
  );
}
