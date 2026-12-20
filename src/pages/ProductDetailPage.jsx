import React, { useEffect, useState } from "react";
import { PRODUCTS } from "../data/landingData";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import ProductCard from "../components/ProductCard";

/**
 * Page de détail complète d'une espadrille (pointures, coloris, specs techniques, matériaux).
 */
function ProductDetailPage({
  product,
  lang,
  copy,
  catalogCopy,
  onBack,
  onSelectProduct,
  onOrder,
}) {
  const localized = product[lang] || product.fr;
  const [selectedSize, setSelectedSize] = useState(product.sizes[2] || "41");
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  useEffect(() => {
    setSelectedSize(product.sizes[2] || "41");
    setSelectedColor(product.colors[0]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product]);

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(
    0,
    3
  );

  const specItems = [
    { label: copy.specLabels.weight, value: product.specs.weight },
    { label: copy.specLabels.drop, value: product.specs.drop },
    { label: copy.specLabels.cushion, value: product.specs.cushion },
    {
      label: copy.specLabels.surface,
      value: product.specs.surface[lang] || product.specs.surface.fr,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Fil d'Ariane & Retour */}
      <div className="border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-primary hover:underline"
          >
            <span className="material-symbols-outlined text-[18px]">
              {lang === "ar" ? "arrow_forward" : "arrow_back"}
            </span>
            <span>{copy.backToCatalog}</span>
          </button>

          <div className="flex items-center gap-gutter-xs font-mono text-label-sm text-on-surface-variant">
            <span>{copy.homeCrumb}</span>
            <span>/</span>
            <span>{localized.discipline}</span>
            <span>/</span>
            <span className="text-on-surface">{localized.title}</span>
          </div>
        </div>
      </div>

      {/* Bloc principal Produit */}
      <section className="border-b border-outline-variant bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-lg md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          {/* Visuel */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="relative rounded-md overflow-hidden border border-outline-variant bg-surface-container-low">
              <img
                src={product.image}
                alt={localized.title}
                className="w-full h-72 sm:h-96 lg:h-[440px] object-cover"
              />
              <Badge
                variant={product.badgeVariant}
                className="absolute top-4 start-4"
              >
                {localized.badge}
              </Badge>
            </div>

            <div className="grid grid-cols-3 gap-gutter-sm">
              {copy.guarantees.map((item) => (
                <div
                  key={item.text}
                  className="p-gutter-sm rounded-sm border border-outline-variant bg-surface-container-low flex flex-col items-start gap-gutter-xs"
                >
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    {item.icon}
                  </span>
                  <span className="font-body text-body-md text-on-surface">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Informations & Sélecteurs */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-label-sm text-primary">
                  {localized.discipline}
                </span>
                <span className="font-mono text-label-sm text-on-surface-variant">
                  {copy.skuLabel} {product.sku}
                </span>
              </div>

              <h1 className="font-headline text-headline-lg-mobile md:text-display-lg-mobile text-on-surface">
                {localized.title}
              </h1>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <span className="font-mono text-headline-md text-primary tabular-nums">
                  {product.price}
                </span>
                <Badge variant="primary-container">{copy.deliveryBadge}</Badge>
              </div>
            </div>

            <p className="font-body text-body-lg text-on-surface-variant">
              {localized.longDescription || localized.description}
            </p>

            {/* Sélecteur de coloris */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-on-surface">
                  {copy.colorLabel}
                </span>
                <span className="font-mono text-label-sm text-on-surface-variant">
                  {selectedColor[lang] || selectedColor.fr}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                {product.colors.map((color) => {
                  const isActive = selectedColor.id === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-pressed={isActive}
                      className={`inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-sm border font-body text-body-md transition-colors duration-state-change ${
                        isActive
                          ? "border-primary bg-surface-container text-on-surface"
                          : "border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary"
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-outline-variant"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color[lang] || color.fr}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sélecteur de pointures EU */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface">
                  {copy.sizeLabel}
                </span>
                <span className="font-mono text-label-sm text-on-surface-variant">
                  {copy.sizeNote}
                </span>
              </div>

              <div
                role="group"
                aria-label={copy.sizeLabel}
                className="grid grid-cols-4 sm:grid-cols-7 gap-gutter-xs"
              >
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedSize(size)}
                      className={`py-gutter-sm rounded-sm border font-mono text-title-md tabular-nums transition-colors duration-state-change ${
                        isSelected
                          ? "border-primary bg-primary text-on-primary"
                          : "border-outline-variant bg-surface-container-low text-on-surface hover:border-primary"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bouton Commander */}
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() =>
                onOrder({
                  title: localized.title,
                  price: product.price,
                  size: selectedSize,
                  color: selectedColor[lang] || selectedColor.fr,
                })
              }
            >
              <span className="material-symbols-outlined">chat</span>
              <span>{copy.orderButton}</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Spécifications Techniques & Architecture */}
      <section className="border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm text-primary">
              {copy.specsEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {copy.specsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
            {specItems.map((spec) => (
              <div
                key={spec.label}
                className="p-gutter-md rounded-md border border-outline-variant bg-surface flex flex-col gap-gutter-xs"
              >
                <span className="font-mono text-label-sm text-on-surface-variant">
                  {spec.label}
                </span>
                <span className="font-mono text-title-lg text-on-surface tabular-nums">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="p-gutter-md md:p-gutter-lg rounded-md border border-outline-variant bg-surface flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-lg text-on-surface">
                {copy.featuresTitle}
              </h3>
              <ul className="flex flex-col gap-gutter-sm">
                {localized.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-gutter-sm font-body text-body-md text-on-surface-variant"
                  >
                    <span className="material-symbols-outlined text-primary text-[18px] mt-0.5 shrink-0">
                      check_circle
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-gutter-md md:p-gutter-lg rounded-md border border-outline-variant bg-surface flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-lg text-on-surface">
                {copy.materialsTitle}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                {localized.materials}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Autres modèles */}
      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm text-primary">
              {copy.relatedEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {copy.relatedTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                lang={lang}
                ctaLabel={catalogCopy.ctaLabel}
                viewDetailsLabel={copy.viewDetails}
                onSelectProduct={onSelectProduct}
                onOrder={onOrder}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductDetailPage;
