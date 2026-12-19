import React from "react";
import { HERO_IMAGE } from "../data/landingData";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

const SPEC_TONE_CLASSES = {
  default: "text-on-surface",
  primary: "text-primary",
  secondary: "text-secondary",
};

/**
 * Section Hero en grille suisse 12 colonnes présentant le drop limité.
 */
function HeroSection({ copy, onOrderHero }) {
  const heroProduct = {
    title: copy.title,
    price: copy.specs[2]?.value || "2 390 MAD",
  };

  return (
    <section
      id="drop"
      className="border-b border-outline-variant bg-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-lg md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        <div className="lg:col-span-5 flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="self-start">
            <Badge variant="secondary">{copy.badge}</Badge>
          </div>

          <h1
            className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
            data-design-text-token="display-lg"
          >
            {copy.title}
          </h1>

          <p
            className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty"
            data-design-text-token="body-lg"
          >
            {copy.description}
          </p>

          <div className="grid grid-cols-3 gap-gutter-sm bg-surface border border-outline-variant rounded-md p-gutter-md">
            {copy.specs.map((spec) => (
              <div key={spec.label}>
                <div
                  className="font-mono text-label-sm text-on-surface-variant"
                  data-design-text-token="label-sm"
                >
                  {spec.label}
                </div>
                <div
                  className={`font-mono text-title-md tabular-nums ${
                    SPEC_TONE_CLASSES[spec.tone] || SPEC_TONE_CLASSES.default
                  }`}
                  data-design-text-token="title-md"
                >
                  {spec.value}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm md:gap-gutter-md">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onOrderHero(heroProduct)}
            >
              <span>{copy.primaryCta}</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const target = document.getElementById("grille");
                if (target) {
                  target.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              {copy.secondaryCta}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7 order-first lg:order-last">
          <div className="rounded-md overflow-hidden border border-outline-variant bg-surface">
            <img
              src={HERO_IMAGE}
              alt={copy.imageAlt}
              className="w-full h-56 sm:h-72 lg:h-96 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
