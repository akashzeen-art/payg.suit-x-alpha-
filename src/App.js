import React, { useState, useCallback, useEffect } from "react";
import { Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import Preloader     from "./components/Preloader";
import Navbar        from "./components/Navbar";
import Hero          from "./components/Hero";
import PhoneShowcase from "./components/PhoneShowcase";
import Features      from "./components/Features";
import Products      from "./components/Products";
import ProductModal  from "./components/ProductModal";
import Footer        from "./components/Footer";
import AboutPage     from "./pages/AboutPage";
import ContactPage   from "./pages/ContactPage";
import LegalPage     from "./pages/LegalPage";
import { TERMS, PRIVACY, REFUND } from "./legalContent";
import { scrollToSection, scrollToProductByName } from "./utils/scrollToSection";
import "./App.css";

const HOME_TITLE = "Bypass365 - Our Products";

function Home({ loaded, onExplore }) {
  const location = useLocation();
  const navigate = useNavigate();
  const target = location.state?.scrollTo;
  const product = location.state?.product;

  useEffect(() => {
    document.title = HOME_TITLE;
  }, []);

  useEffect(() => {
    if (!loaded || (!target && !product)) return;
    const t = setTimeout(() => {
      if (product) scrollToProductByName(product);
      else scrollToSection(target);
      navigate(".", { replace: true, state: null });
    }, 350);
    return () => clearTimeout(t);
  }, [loaded, target, product, navigate]);

  return (
    <>
      <Hero />
      <PhoneShowcase />
      <Features />
      <Products onExplore={onExplore} enabled={loaded} />
    </>
  );
}

export default function App() {
  const { pathname, state } = useLocation();
  const [showPreloader] = useState(() => pathname === "/");
  const [loaded, setLoaded] = useState(() => pathname !== "/");
  const [activeProduct, setActiveProduct] = useState(null);
  const handleDone = useCallback(() => setLoaded(true), []);

  useEffect(() => {
    if (!state?.scrollTo && !state?.product) window.scrollTo(0, 0);
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {showPreloader && <Preloader onDone={handleDone} />}

      <div
        className="app"
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.6s ease",
          pointerEvents: loaded ? "auto" : "none",
        }}
      >
        <Navbar />
        <Routes>
          <Route path="/" element={<Home loaded={loaded} onExplore={setActiveProduct} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/terms" element={<LegalPage doc={TERMS} />} />
          <Route path="/privacy-policy" element={<LegalPage doc={PRIVACY} />} />
          <Route path="/refund-policy" element={<LegalPage doc={REFUND} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>

      <ProductModal product={activeProduct} onClose={() => setActiveProduct(null)} />
    </>
  );
}
