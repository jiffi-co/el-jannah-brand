import React from "react";
import Logo from "./Logo";
import Button from "./Button";

const links = ["Menu", "Locations", "Delivery", "Catering", "What's On", "Rewards"];

/** Top navigation. Charcoal bar, white logo, green Order Now. */
export function Nav() {
  return (
    <header
      data-brand-mode="dark"
      className="bg-[color:var(--brand-bg-default)] border-b border-[color:var(--brand-border-default)]"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Logo tone="reversed" />
        <ul className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <li key={l}>
              <a
                href="#"
                className="font-[family-name:var(--font-heading)] font-semibold uppercase tracking-wide text-[color:var(--brand-text-primary)] no-underline hover:text-[color:var(--brand-accent-primary)]"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a href="#">
          <Button variant="primary">Order Now</Button>
        </a>
      </nav>
    </header>
  );
}

export default Nav;
