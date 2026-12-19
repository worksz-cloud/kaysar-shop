import React, { useEffect, useState } from "react";
import { TRANSLATIONS } from "../data/translations";
import TopBar from "../components/TopBar";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import OrderStepsSection from "../components/OrderStepsSection";
import ProductCatalog from "../components/ProductCatalog";
import Footer from "../components/Footer";
import WhatsAppModal from "../components/WhatsAppModal";

/**
 * Page d'accueil principale KAYSAR SHOP — Cobalt Velocity (FR / AR).
 */
function LandingPage() {
  const [lang, setLang] = useState("fr");
  const [theme, setTheme] = useState("light");
  const [cartCount, setCartCount] = useState(2);
  const [modalState, setModalState] = useState({
    isOpen: false,
    product: null,
  });

  const copy = TRANSLATIONS[lang] || TRANSLATIONS.fr;
  const isRtl = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
  }, [lang, isRtl]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleOpenWhatsApp = (product) => {
    if (product) {
      setCartCount((prev) => prev + 1);
    }
    setModalState({ isOpen: true, product });
  };

  const handleCloseModal = () => {
    setModalState({ isOpen: false, product: null });
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={isRtl ? { fontFamily: '"Cairo", sans-serif' } : undefined}
      className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased"
    >
      <TopBar copy={copy.topBar} />
      <Header
        brand={copy.brand}
        nav={copy.nav}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        cartCount={cartCount}
      />
      <main className="flex-1">
        <HeroSection copy={copy.hero} onOrderHero={handleOpenWhatsApp} />
        <OrderStepsSection
          copy={copy.orderSteps}
          onOpenWhatsApp={handleOpenWhatsApp}
        />
        <ProductCatalog
          copy={copy.catalog}
          lang={lang}
          onOrder={handleOpenWhatsApp}
        />
      </main>
      <Footer copy={copy.footer} />
      <WhatsAppModal
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        selectedProduct={modalState.product}
        copy={copy.whatsappModal}
      />
    </div>
  );
}

export default LandingPage;
