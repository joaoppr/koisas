import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, priority = false, size = "md" }: { className?: string; priority?: boolean; size?: "sm" | "md" | "lg" }) {
  const dims = { sm: 128, md: 160, lg: 340 }[size];
  return (
    <Link href="/" aria-label="Koisas, página inicial" className={cn("inline-block", className)}>
      <Image
        src="/brand/logo-900.webp"
        alt="Koisas!"
        width={dims}
        height={Math.round((dims * 741) / 1795)}
        priority={priority}
        sizes={`${dims}px`}
        className="h-auto w-auto select-none"
      />
    </Link>
  );
}
