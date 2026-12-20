import React from "react";
import Badge from "./ui/Badge";
import Button from "./ui/Button";

/**
 * Popup informant que la commande via WhatsApp sera disponible ultérieurement.
 */
function WhatsAppModal({ isOpen, onClose, selectedProduct, copy }) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-on-primary-container/50"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-md border border-outline-variant bg-surface p-gutter-lg flex flex-col gap-gutter-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <Badge variant="secondary">{copy.badge}</Badge>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeButton}
            className="p-gutter-xs rounded-sm border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h3
            id="whatsapp-modal-title"
            className="font-headline text-headline-md text-on-surface"
            data-design-text-token="headline-md"
          >
            {copy.title}
          </h3>
          <p
            className="font-body text-body-md text-on-surface-variant"
            data-design-text-token="body-md"
          >
            {copy.message}
          </p>
        </div>

        {selectedProduct && (
          <div className="p-gutter-md rounded-sm border border-outline-variant bg-surface-container-low flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span
                className="font-mono text-label-sm text-on-surface-variant"
                data-design-text-token="label-sm"
              >
                {copy.selectedProductLabel}
              </span>
              <span
                className="font-title text-title-md text-on-surface"
                data-design-text-token="title-md"
              >
                {selectedProduct.title}
              </span>
              {(selectedProduct.size || selectedProduct.color) && (
                <span className="font-mono text-label-sm text-on-surface-variant">
                  {[
                    selectedProduct.size
                      ? `${copy.sizeLabel}: ${selectedProduct.size}`
                      : null,
                    selectedProduct.color
                      ? `${copy.colorLabel}: ${selectedProduct.color}`
                      : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              )}
            </div>
            <span
              className="font-mono text-title-md text-primary tabular-nums shrink-0"
              data-design-text-token="title-md"
            >
              {selectedProduct.price}
            </span>
          </div>
        )}

        <Button
          variant="primary"
          size="sm"
          className="w-full"
          onClick={onClose}
        >
          {copy.closeButton}
        </Button>
      </div>
    </div>
  );
}

export default WhatsAppModal;
