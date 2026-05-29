import React from "react";
import Logo from "./Logo";

const cols: { heading: string; items: string[] }[] = [
  { heading: "Our Menu", items: ["Menu", "Order Pickup", "Order Delivery", "Catering", "Allergens"] },
  { heading: "El Jannah", items: ["Locations", "FAQs", "Franchising", "What's On", "Careers", "About"] },
  { heading: "Connect", items: ["Instagram", "Facebook", "TikTok"] },
];

/** Charcoal footer with white stacked logo. */
export function Footer() {
  return (
    <footer
      data-brand-mode="dark"
      className="bg-[color:var(--brand-bg-default)] py-14"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-4">
        <Logo tone="reversed" />
        {cols.map((c) => (
          <div key={c.heading}>
            <h5 className="mb-3 text-[color:var(--brand-text-primary)]">{c.heading}</h5>
            <ul className="space-y-1.5">
              {c.items.map((i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="text-[color:var(--brand-text-body)] no-underline hover:text-[color:var(--brand-accent-primary)]"
                  >
                    {i}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-10 px-6 text-center text-[length:var(--type-scale-sm)] text-[color:var(--brand-text-muted)]">
        © {new Date().getFullYear()} El Jannah. Legendary charcoal chicken since Granville.
      </p>
    </footer>
  );
}

export default Footer;
