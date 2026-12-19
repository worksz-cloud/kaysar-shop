import React from "react";

/**
 * Bandeau d'annonce supérieur style grille suisse.
 */
function TopBar({ copy }) {
  return (
    <div className="bg-primary text-on-primary py-gutter-xs px-gutter-md md:px-page-margin">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-xs text-center sm:text-start">
        <span
          className="font-mono text-label-sm"
          data-design-text-token="label-sm"
        >
          {copy.leftText}
        </span>
        <span
          className="hidden sm:inline font-mono text-label-sm tabular-nums"
          data-design-text-token="label-sm"
        >
          {copy.rightText}
        </span>
      </div>
    </div>
  );
}

export default TopBar;
