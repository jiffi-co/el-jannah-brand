import React from "react";

export interface CardProps {
  title: string;
  body?: string;
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}

/** Promo / menu card. Image on top, charcoal title, optional body and link. */
export function Card({ title, body, href, imageSrc, imageAlt, children }: CardProps) {
  const inner = (
    <div className="overflow-hidden rounded-[var(--radius-lg)] bg-[color:var(--brand-bg-default)] border border-[color:var(--brand-border-default)]">
      {imageSrc && (
        <img src={imageSrc} alt={imageAlt ?? ""} className="w-full h-48 object-cover" />
      )}
      <div className="p-6">
        <h4 className="text-[length:var(--type-scale-xl)] mb-2">{title}</h4>
        {body && (
          <p className="text-[color:var(--brand-text-body)] text-[length:var(--type-scale-base)]">
            {body}
          </p>
        )}
        {children}
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block no-underline hover:opacity-95">
      {inner}
    </a>
  ) : (
    inner
  );
}

export default Card;
