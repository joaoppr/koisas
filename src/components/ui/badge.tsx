import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn("inline-flex items-center gap-1.5 rounded-full bg-plum-100 px-3 py-1 text-xs font-semibold tracking-wide text-plum-700", className)}
      {...props}
    />
  );
}
