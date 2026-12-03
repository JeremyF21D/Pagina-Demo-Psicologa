import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from './data/content';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ApproachBanner from './components/ApproachBanner';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ModalitiesSection from './components/ModalitiesSection';
import GalleryQuoteSection from './components/GalleryQuoteSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import PreviewToast from './components/PreviewToast';

export default function App() {
  const [toast, setToast] = useState({ visible: false, message: '' });
  const timeoutRef = useRef(null);

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  const showToast = useCallback(
    (message) => {
      setToast({ visible: true, message });
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(hideToast, 6000);
    },
    [hideToast]
  );

  const openWhatsApp = useCallback(
    (customMessage) => {
      if (SITE_CONFIG.whatsappNumber) {
        window.open(
          `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(customMessage)}`,
          '_blank',
          'noopener,noreferrer'
        );
        return;
      }
      showToast(`"${customMessage}"`);
    },
    [showToast]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar onWhatsApp={openWhatsApp} />

      <main className="flex-1">
        <HeroSection onWhatsApp={openWhatsApp} />
        <ServicesSection onWhatsApp={openWhatsApp} />
        <AboutSection />
        <ApproachBanner />
        <ModalitiesSection onWhatsApp={openWhatsApp} />
        <GalleryQuoteSection onWhatsApp={openWhatsApp} />
        <FaqSection />
      </main>

      <Footer onWhatsApp={openWhatsApp} onShowToast={showToast} />
      <FloatingWhatsApp onWhatsApp={openWhatsApp} />
      <PreviewToast message={toast.message} visible={toast.visible} onClose={hideToast} />
    </div>
  );
}
