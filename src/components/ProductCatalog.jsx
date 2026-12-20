import React, { useState } from "react";
import { PRODUCTS } from "../data/landingData";
import ProductCard from "./ProductCard";

/**
 * Catalogue technique filtrable par discipline (Running, Training, Athleisure).
 */
function ProductCatalog({ copy, lang, onSelectProduct, onOrder }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProducts =
    activeFilter === "all"
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeFilter);

  return (
    <section
      id="grille"
      className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section flex flex-col gap-gutter-lg md:gap-gutter-xl"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span
            className="font-mono text-label-sm text-primary"
            data-design-text-token="label-sm"
          >
            {copy.eyebrow}
          </span>
          <h2
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface"
            data-design-text-token="headline-lg"
          >
            {copy.title}
          </h2>
        </div>

        <div
          role="group"
          aria-label={copy.filterAria}
          className="flex flex-wrap items-center gap-gutter-xs bg-surface-container-low p-gutter-xs rounded-sm border border-outline-variant w-full md:w-auto"
        >
          {copy.filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`shrink-0 px-gutter-sm md:px-gutter-md py-gutter-xs rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                  isActive
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
                data-design-text-token="label-lg"
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            lang={lang}
            ctaLabel={copy.ctaLabel}
            viewDetailsLabel={copy.viewDetails}
            onSelectProduct={onSelectProduct}
            onOrder={onOrder}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductCatalog;
