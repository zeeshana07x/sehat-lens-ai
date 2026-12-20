import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const variants = cva("inline-flex items-center justify-center rounded-full px-5 py-2.5 font-bold transition disabled:opacity-50", {
  variants: { variant: {
    default: "bg-brand text-brand-ink hover:opacity-90",
    outline: "border-2 border-brand bg-transparent text-brand",
    ghost: "px-2 text-brand underline",
  } },
  defaultVariants: { variant: "default" },
});
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof variants> { asChild?: boolean }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, asChild, ...p }, ref) => {
  const C = asChild ? Slot : "button";
  return <C ref={ref} className={cn(variants({ variant }), className)} {...p} />;
});
Button.displayName = "Button";
