import React from "react";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

/**
 * Carte produit technique avec image, badge statut, prix en MAD et bouton Commander (WhatsApp).
 */
function ProductCard({ product, lang, ctaLabel, onOrder }) {
  const localized = product[lang] || product.fr;

  return (
    <article
      data-category={product.category}
      className="h-full flex flex-col rounded-md bg-surface border border-outline-variant overflow-hidden hover:border-primary transition-colors duration-state-change ease-state-change"
    >
      <div className="relative bg-surface-container-low">
        <img
          src={product.image}
          alt={localized.title}
          className="w-full h-48 md:h-56 object-cover"
        />
        <Badge
          variant={product.badgeVariant}
          className="absolute top-3 left-3"
        >
          {localized.badge}
        </Badge>
      </div>

      <div className="p-gutter-md md:p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span
            className="font-mono text-label-sm text-primary"
            data-design-text-token="label-sm"
          >
            {localized.discipline}
          </span>
          <h3
            className="font-title text-title-lg text-on-surface"
            data-design-text-token="title-lg"
          >
            {localized.title}
          </h3>
          <p
            className="font-body text-body-md text-on-surface-variant"
            data-design-text-token="body-md"
          >
            {localized.description}
          </p>
        </div>

        <div className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
          <span
            className="font-mono text-title-md text-on-surface tabular-nums"
            data-design-text-token="title-md"
          >
            {product.price}
          </span>
          <Button
            variant="primary"
            size="sm"
            onClick={() =>
              onOrder({ title: localized.title, price: product.price })
            }
          >
            {ctaLabel}
          </Button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
