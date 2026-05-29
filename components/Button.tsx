import React from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center font-semibold uppercase tracking-wide " +
  "rounded-[var(--radius-pill)] px-6 py-3 transition-colors duration-150 " +
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 " +
  "focus-visible:outline-[color:var(--brand-focus-ring)]";

const variants: Record<Variant, string> = {
  // El Jannah green, white text — the default call to action ("Order Now")
  primary:
    "bg-[color:var(--brand-action-primary-bg)] text-[color:var(--brand-action-primary-text)] " +
    "hover:bg-[color:var(--brand-action-primary-bg-hover)]",
  // Gold accent, charcoal text — used sparingly for offers / rewards
  secondary:
    "bg-[color:var(--brand-accent-secondary)] text-[color:var(--palette-charcoal-900)] " +
    "hover:brightness-95",
  ghost:
    "bg-transparent text-[color:var(--brand-text-primary)] border-2 " +
    "border-[color:var(--brand-border-default)] hover:border-[color:var(--brand-accent-primary)]",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export default Button;
