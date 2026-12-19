import React from "react";

/**
 * Pied de page architectural sobre avec filet supérieur.
 */
function Footer({ copy }) {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low py-gutter-lg px-gutter-md md:px-page-margin">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
        <span
          className="font-mono text-label-sm text-on-surface-variant"
          data-design-text-token="label-sm"
        >
          {copy.leftText}
        </span>
        <span
          className="font-body text-body-md text-on-surface-variant"
          data-design-text-token="body-md"
        >
          {copy.rightText}
        </span>
      </div>
    </footer>
  );
}

export default Footer;
