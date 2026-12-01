import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-sun-500 text-white shadow-[0_10px_30px_-10px_rgb(243_107_16/0.7)] hover:bg-sun-600 hover:shadow-[0_16px_36px_-10px_rgb(243_107_16/0.8)] hover:-translate-y-0.5",
        dark: "bg-plum-800 text-white hover:bg-plum-700 hover:-translate-y-0.5 shadow-soft",
        ghost: "bg-white/70 text-plum-800 ring-1 ring-plum-800/15 backdrop-blur hover:bg-white hover:ring-plum-800/30",
        light: "bg-white text-plum-800 hover:bg-plum-50 hover:-translate-y-0.5 shadow-soft",
      },
      size: { md: "h-12 px-6 text-[15px]", lg: "h-14 px-8 text-base", sm: "h-10 px-4 text-sm" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "a";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
export { buttonVariants };
