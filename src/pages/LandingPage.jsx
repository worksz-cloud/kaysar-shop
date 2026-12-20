import React, { useEffect, useState } from "react";
import { ALL_PRODUCTS, HERO_PRODUCT } from "../data/landingData";
import { TRANSLATIONS } from "../data/translations";
import TopBar from "../components/TopBar";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import OrderStepsSection from "../components/OrderStepsSection";
import ProductCatalog from "../components/ProductCatalog";
import Footer from "../components/Footer";
import WhatsAppModal from "../components/WhatsAppModal";
import ProductDetailPage from "./ProductDetailPage";

/**
 * Page principale KAYSAR SHOP avec navigation vers la page détail produit (FR / AR, Dark / Light).
 */
function LandingPage() {
  const [lang, setLang] = useState("fr");
  const [theme, setTheme] = useState("light");
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [modalState, setModalState] = useState({
    isOpen: false,
    product: null,
  });

  const copy = TRANSLATIONS[lang] || TRANSLATIONS.fr;
  const isRtl = lang === "ar";
  const selectedProduct = selectedProductId
    ? ALL_PRODUCTS.find((item) => item.id === selectedProductId) || null
    : null;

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
    setModalState({ isOpen: true, product });
  };

  const handleCloseModal = () => {
    setModalState({ isOpen: false, product: null });
  };

  const handleSelectProduct = (product) => {
    setSelectedProductId(product.id);
  };

  const handleBackToHome = () => {
    setSelectedProductId(null);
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
        onNavigateHome={handleBackToHome}
      />
      <main className="flex-1">
        {selectedProduct ? (
          <ProductDetailPage
            product={selectedProduct}
            lang={lang}
            copy={copy.productDetail}
            catalogCopy={copy.catalog}
            onBack={handleBackToHome}
            onSelectProduct={handleSelectProduct}
            onOrder={handleOpenWhatsApp}
          />
        ) : (
          <>
            <HeroSection
              copy={copy.hero}
              onOrderHero={handleOpenWhatsApp}
              onInspectHero={() => handleSelectProduct(HERO_PRODUCT)}
            />
            <OrderStepsSection
              copy={copy.orderSteps}
              onOpenWhatsApp={handleOpenWhatsApp}
            />
            <ProductCatalog
              copy={copy.catalog}
              lang={lang}
              onSelectProduct={handleSelectProduct}
              onOrder={handleOpenWhatsApp}
            />
          </>
        )}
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
