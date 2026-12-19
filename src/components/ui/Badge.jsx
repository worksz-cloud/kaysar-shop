import React from "react";

const VARIANT_CLASSES = {
  secondary: "bg-secondary text-on-secondary",
  "primary-container": "bg-primary-container text-on-primary-container",
  primary: "bg-primary text-on-primary",
};

/**
 * Badge technique suisse (drop limité, statut stock, monogramme).
 */
function Badge({ variant = "primary", className = "", children }) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;

  return (
    <span
      className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-sm font-mono text-label-sm ${variantClass} ${className}`.trim()}
      data-design-text-token="label-sm"
    >
      {children}
    </span>
  );
}

export default Badge;
