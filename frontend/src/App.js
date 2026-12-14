import React, { useEffect, useRef } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AppProvider, useApp } from "@/context/AppContext";
import { initSmoothScroll } from "@/lib/smoothScroll";
import { useScrollReveals } from "@/lib/useScrollReveals";
import Nav from "@/components/Nav";
import FloatingDock from "@/components/FloatingDock";
import Toast from "@/components/Toast";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import Story from "@/components/sections/Story";
import Gallery from "@/components/sections/Gallery";
import Coaching from "@/components/sections/Coaching";
import Team from "@/components/sections/Team";
import Facilities from "@/components/sections/Facilities";
import Reviews from "@/components/sections/Reviews";
import Visit from "@/components/sections/Visit";
import Pricing from "@/components/sections/Pricing";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import Legal from "@/pages/Legal";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Home() {
  const { t } = useApp();
  const mainRef = useRef(null);
  useScrollReveals(mainRef);
  return (
    <>
      <a href="#main" className="skip-link">
        {t.nav.skip}
      </a>
      <Nav />
      <main id="main" ref={mainRef}>
        <Hero />
        <TrustStrip />
        <Story />
        <Gallery />
        <Coaching />
        <Team />
        <Facilities />
        <Reviews />
        <Visit />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingDock />
    </>
  );
}

function AppInner() {
  useEffect(() => initSmoothScroll(), []);
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy" element={<Legal page="privacy" />} />
        <Route path="/terms" element={<Legal page="terms" />} />
        <Route path="/cookies" element={<Legal page="cookies" />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Toast />
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
