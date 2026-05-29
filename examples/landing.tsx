import React from "react";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import Card from "../components/Card";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

/**
 * Reference landing page composed entirely from El Jannah brand components.
 * Pairing rhythm: crave-worthy hero first → offers → story → green CTA to close.
 * Import ../styles/globals.css once at the app root for tokens + fonts.
 */
export default function Landing() {
  return (
    <>
      <Nav />

      <Hero
        kicker="Not all charcoal chicken is made equal"
        headline="Ours is legendary."
        sub="Lebanese-Australian charcoal chicken, made over an open flame and meant to be shared."
        ctaLabel="Order Now"
      />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-8 text-center text-[length:var(--type-scale-4xl)]">
          What&apos;s on at El Jannah
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Card
            title="Legendary Lebanese Lunch"
            body="Three fresh, made-to-order rolls from $14. In-restaurant and on the app, til 4pm, 7 days."
          />
          <Card
            title="$5 Quarter Chicken"
            body="Sign up to Legendary Rewards and get your $5 ¼ chicken meal (RRP $13.95)."
          />
          <Card
            title="Refer a Cousin"
            body="Share the love, habibi. Refer a cousin and you both win."
          />
        </div>
      </section>

      <section data-brand-mode="dark" className="bg-[color:var(--brand-bg-default)] py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-[length:var(--type-scale-4xl)] text-[color:var(--brand-text-primary)]">
            Charcoal is our secret
          </h2>
          <p className="mt-4 text-[length:var(--type-scale-lg)] text-[color:var(--brand-text-body)]">
            A self-made man, his family, and food cooked over an open wood fire. You&apos;re
            invited to our table.
          </p>
        </div>
      </section>

      <CTASection
        headline="Join the family. Join Legendary Rewards."
        sub="Habibi, your $5 quarter chicken is waiting."
        ctaLabel="Join Legendary Rewards"
      />

      <Footer />
    </>
  );
}
