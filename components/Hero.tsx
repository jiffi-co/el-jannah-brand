import React from "react";
import Button from "./Button";

export interface HeroProps {
  kicker?: string;
  headline: string;
  sub?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageSrc?: string;
  imageAlt?: string;
}

/**
 * Full-bleed hero. Charcoal/photo background, oversized Vonder headline, green CTA.
 * Lead with the food or the craving — never open with a team photo.
 */
export function Hero({
  kicker,
  headline,
  sub,
  ctaLabel = "Order Now",
  ctaHref = "#",
  imageSrc,
  imageAlt,
}: HeroProps) {
  return (
    <section
      data-brand-mode="dark"
      className="relative isolate overflow-hidden bg-[color:var(--brand-bg-default)]"
    >
      {imageSrc && (
        <img
          src={imageSrc}
          alt={imageAlt ?? ""}
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
        />
      )}
      <div className="mx-auto max-w-5xl px-6 py-24 text-center">
        {kicker && (
          <p className="mb-3 font-[family-name:var(--font-heading)] font-semibold uppercase tracking-widest text-[color:var(--brand-accent-primary)]">
            {kicker}
          </p>
        )}
        <h1 className="text-[length:var(--type-scale-display)] text-[color:var(--brand-text-primary)]">
          {headline}
        </h1>
        {sub && (
          <p className="mx-auto mt-5 max-w-2xl text-[length:var(--type-scale-xl)] text-[color:var(--brand-text-body)]">
            {sub}
          </p>
        )}
        <div className="mt-8">
          <a href={ctaHref}>
            <Button variant="primary">{ctaLabel}</Button>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
