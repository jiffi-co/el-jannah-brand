import React from "react";

/**
 * Typographic stand-in for the El Jannah wordmark.
 * PLACEHOLDER for layout only — replace with the official SVG from logo/svg/
 * once the brand owner provides it (see logo/README.md). Renders white text with
 * the signature green accent, matching the real two-tone lockup.
 */
export interface LogoProps {
  /** "reversed" = white (for dark/photo backgrounds), "dark" = charcoal (for light). */
  tone?: "reversed" | "dark";
  className?: string;
}

export function Logo({ tone = "reversed", className = "" }: LogoProps) {
  const textColor =
    tone === "reversed"
      ? "var(--palette-white-base)"
      : "var(--palette-charcoal-900)";
  return (
    <span
      className={`inline-flex items-baseline gap-1 font-[family-name:var(--font-display)] uppercase ${className}`}
      style={{ color: textColor, letterSpacing: "0.01em", lineHeight: 1 }}
      aria-label="El Jannah"
    >
      <span className="text-[length:var(--type-scale-3xl)]">El</span>
      <span
        className="text-[length:var(--type-scale-3xl)]"
        style={{ color: "var(--brand-accent-primary)" }}
      >
        Jannah
      </span>
    </span>
  );
}

export default Logo;
