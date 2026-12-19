import React, { useState } from "react";
import Badge from "./ui/Badge";

/**
 * En-tête sticky avec navigation, sélecteur de langue FR/AR, panier et tiroir mobile.
 */
function Header({
  brand,
  nav,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  cartCount = 0,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: nav.drops, href: "#drop", isHighlight: true },
    { label: nav.steps, href: "#etapes", isHighlight: false },
    { label: nav.running, href: "#grille", isHighlight: false },
    { label: nav.training, href: "#grille", isHighlight: false },
    { label: nav.athleisure, href: "#grille", isHighlight: false },
  ];

  const handleToggleMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleCloseMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="border-b border-outline-variant bg-surface sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-14 md:h-16 flex items-center justify-between gap-gutter-md md:gap-gutter-lg">
        <a href="#drop" className="flex items-center gap-gutter-sm shrink-0">
          <Badge variant="primary">{brand.monogram}</Badge>
          <span
            className="font-headline text-title-lg md:text-headline-md text-on-surface tracking-tight"
            data-design-text-token="headline-md"
          >
            {brand.name}
          </span>
        </a>

        <nav
          className="hidden lg:flex items-center gap-gutter-lg"
          aria-label="Navigation principale"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={
                link.isHighlight
                  ? "font-label text-label-lg text-secondary"
                  : "font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
              }
              data-design-text-token="label-lg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          {/* Sélecteur Dark / White mode */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? nav.lightMode : nav.darkMode}
            aria-pressed={theme === "dark"}
            className="inline-flex items-center justify-center p-gutter-xs md:px-gutter-sm md:py-gutter-xs rounded-sm border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-primary">
              {theme === "dark" ? "light_mode" : "dark_mode"}
            </span>
          </button>

          {/* Sélecteur de langue FR / AR */}
          <div
            role="group"
            aria-label="Langue"
            className="inline-flex items-center rounded-sm border border-outline-variant bg-surface-container-low p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLang("fr")}
              aria-pressed={lang === "fr"}
              className={`px-gutter-sm py-1 rounded-sm font-mono text-label-sm transition-colors duration-state-change ${
                lang === "fr"
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onChangeLang("ar")}
              aria-pressed={lang === "ar"}
              className={`px-gutter-sm py-1 rounded-sm font-mono text-label-sm transition-colors duration-state-change ${
                lang === "ar"
                  ? "bg-primary text-on-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              AR
            </button>
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-gutter-xs px-gutter-sm md:px-gutter-md py-gutter-xs md:py-gutter-sm rounded-sm border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-primary">
              shopping_bag
            </span>
            <span
              className="font-mono text-label-sm tabular-nums"
              data-design-text-token="label-sm"
            >
              {nav.cart} ({cartCount})
            </span>
          </button>

          <button
            type="button"
            id="mobile-menu-btn"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMobileMenuOpen ? nav.closeMenu : nav.openMenu}
            onClick={handleToggleMenu}
            className="lg:hidden p-gutter-xs rounded-sm border border-outline-variant bg-surface-container-low text-on-surface"
          >
            <span className="material-symbols-outlined">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          id="mobile-nav"
          className="lg:hidden border-t border-outline-variant bg-surface-container-low px-gutter-md py-gutter-md flex flex-col gap-gutter-sm"
          aria-label="Navigation mobile"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleCloseMenu}
              className={`py-gutter-xs font-label text-label-lg ${
                link.isHighlight ? "text-secondary" : "text-on-surface"
              }`}
              data-design-text-token="label-lg"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Header;
