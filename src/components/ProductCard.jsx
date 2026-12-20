import React from "react";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

/**
 * Carte produit technique avec image cliquable, badge statut, prix en MAD et boutons Détails / Commander.
 */
function ProductCard({
  product,
  lang,
  ctaLabel,
  viewDetailsLabel,
  onSelectProduct,
  onOrder,
}) {
  const localized = product[lang] || product.fr;

  const handleOpenDetail = () => {
    if (onSelectProduct) {
      onSelectProduct(product);
    }
  };

  return (
    <article
      data-category={product.category}
      className="h-full flex flex-col rounded-md bg-surface border border-outline-variant overflow-hidden hover:border-primary transition-colors duration-state-change ease-state-change"
    >
      <button
        type="button"
        onClick={handleOpenDetail}
        className="relative bg-surface-container-low text-start focus:outline-none group"
        aria-label={`${viewDetailsLabel || "Détails"} — ${localized.title}`}
      >
        <img
          src={product.image}
          alt={localized.title}
          className="w-full h-48 md:h-56 object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter"
        />
        <Badge
          variant={product.badgeVariant}
          className="absolute top-3 start-3"
        >
          {localized.badge}
        </Badge>
      </button>

      <div className="p-gutter-md md:p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span
            className="font-mono text-label-sm text-primary"
            data-design-text-token="label-sm"
          >
            {localized.discipline}
          </span>
          <button
            type="button"
            onClick={handleOpenDetail}
            className="text-start font-title text-title-lg text-on-surface hover:text-primary transition-colors duration-state-change"
            data-design-text-token="title-lg"
          >
            {localized.title}
          </button>
          <p
            className="font-body text-body-md text-on-surface-variant"
            data-design-text-token="body-md"
          >
            {localized.description}
          </p>
        </div>

        <div className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
          <span
            className="font-mono text-title-md text-on-surface tabular-nums"
            data-design-text-token="title-md"
          >
            {product.price}
          </span>
          <div className="flex items-center gap-gutter-xs">
            <Button variant="outline" size="sm" onClick={handleOpenDetail}>
              {viewDetailsLabel || "Détails"}
            </Button>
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
      </div>
    </article>
  );
}

export default ProductCard;
