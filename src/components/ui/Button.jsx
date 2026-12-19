import React from "react";

const VARIANT_CLASSES = {
  primary:
    "bg-primary text-on-primary hover:bg-tertiary",
  outline:
    "border border-outline-variant bg-surface text-on-surface hover:border-primary",
  surface:
    "border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary",
};

const SIZE_CLASSES = {
  sm: "px-gutter-md py-gutter-sm",
  lg: "px-gutter-lg py-gutter-md",
};

/**
 * Bouton conforme aux tokens Cobalt Velocity (angles 2px, transition 100ms ease-out).
 */
function Button({
  variant = "primary",
  size = "sm",
  type = "button",
  className = "",
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.sm;

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-gutter-sm rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change ${variantClass} ${sizeClass} ${className}`.trim()}
      data-design-text-token="label-lg"
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
