import React from "react";
import Button from "./Button";

export interface CTASectionProps {
  headline: string;
  sub?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

/** Green full-width band to close a page — the "join the family" moment. */
export function CTASection({
  headline,
  sub,
  ctaLabel = "Join Legendary Rewards",
  ctaHref = "#",
}: CTASectionProps) {
  return (
    <section className="bg-[color:var(--brand-bg-brand)] py-16 text-center">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-[length:var(--type-scale-4xl)] text-[color:var(--brand-text-on-brand)]">
          {headline}
        </h2>
        {sub && (
          <p className="mx-auto mt-4 max-w-xl text-[length:var(--type-scale-lg)] text-[color:var(--brand-text-on-brand)] opacity-90">
            {sub}
          </p>
        )}
        <div className="mt-7">
          <a href={ctaHref}>
            <Button variant="secondary">{ctaLabel}</Button>
          </a>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
