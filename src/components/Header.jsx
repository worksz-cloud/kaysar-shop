import React, { useState } from "react";
import Badge from "./ui/Badge";

/**
 * En-tête sticky avec navigation, sélecteur Dark/Light, langue FR/AR et menu mobile.
 */
function Header({
  brand,
  nav,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  onNavigateHome,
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
    if (onNavigateHome) {
      onNavigateHome();
    }
  };

  const handleLinkClick = () => {
    if (onNavigateHome) {
      onNavigateHome();
    }
  };

  return (
    <header className="border-b border-outline-variant bg-surface sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-14 md:h-16 flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
        <a
          href="#drop"
          onClick={handleLinkClick}
          className="flex items-center gap-gutter-xs sm:gap-gutter-sm min-w-0 shrink-0"
        >
          <Badge variant="primary">{brand.monogram}</Badge>
          <span
            className="font-headline text-title-md sm:text-title-lg md:text-headline-md text-on-surface tracking-tight whitespace-nowrap"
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
              onClick={handleLinkClick}
              className={
                link.isHighlight
                  ? "font-label text-label-lg text-secondary whitespace-nowrap"
                  : "font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
              }
              data-design-text-token="label-lg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
          {/* Sélecteur Dark / Light mode */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? nav.lightMode : nav.darkMode}
            aria-pressed={theme === "dark"}
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-primary text-[20px]">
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
            id="mobile-menu-btn"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMobileMenuOpen ? nav.closeMenu : nav.openMenu}
            onClick={handleToggleMenu}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav
          id="mobile-nav"
          className="lg:hidden absolute inset-x-0 top-full border-b border-outline-variant bg-surface-container-low px-gutter-md py-gutter-sm flex flex-col divide-y divide-outline-variant/60 z-40"
          aria-label="Navigation mobile"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={handleCloseMenu}
              className={`block w-full py-gutter-sm font-label text-label-lg transition-colors duration-state-change ${
                link.isHighlight
                  ? "text-secondary"
                  : "text-on-surface hover:text-primary"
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
