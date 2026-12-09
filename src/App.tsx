import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { CostEstimator } from './components/CostEstimator';
import { WhyUsSection } from './components/WhyUsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';

export default function App() {
  const [lang, setLang] = useState<Language>('fa');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('renovation');
  const [prefilledMessage, setPrefilledMessage] = useState<string>('');
  const [prefilledArea, setPrefilledArea] = useState<string>('');

  // Lightbox Modal state
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    imageUrl: string;
    title: string;
  }>({
    isOpen: false,
    imageUrl: '',
    title: '',
  });

  // Handle document element direction (RTL by default for Persian, LTR for English)
  useEffect(() => {
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang);
  };

  const handleScrollToQuote = () => {
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectServiceFromCard = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    handleScrollToQuote();
  };

  const handleApplyEstimateFromCalculator = (
    serviceId: string,
    areaSize: number,
    estimateMsg: string
  ) => {
    setSelectedServiceId(serviceId);
    setPrefilledArea(areaSize.toString());
    setPrefilledMessage(estimateMsg);
    handleScrollToQuote();
  };

  const handleOpenLightbox = (imageUrl: string, title: string) => {
    setLightboxState({
      isOpen: true,
      imageUrl,
      title,
    });
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 selection:bg-amber-500 selection:text-stone-950 font-['Vazirmatn','Plus_Jakarta_Sans',sans-serif]">
      {/* Sticky Header Navigation */}
      <Navbar
        lang={lang}
        onLanguageChange={handleLanguageChange}
        onQuoteClick={handleScrollToQuote}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero lang={lang} onQuoteClick={handleScrollToQuote} />

        {/* Services Section (6 Core Services) */}
        <ServicesSection
          lang={lang}
          onSelectService={handleSelectServiceFromCard}
        />

        {/* Portfolio & Before/After Gallery Section */}
        <PortfolioSection
          lang={lang}
          onOpenLightbox={handleOpenLightbox}
        />

        {/* Interactive Renovation Cost Estimator */}
        <CostEstimator
          lang={lang}
          onApplyEstimate={handleApplyEstimateFromCalculator}
        />

        {/* Why Choose Us Section */}
        <WhyUsSection lang={lang} />

        {/* Testimonials & Reviews */}
        <TestimonialsSection lang={lang} />

        {/* Contact & Quote Request Form */}
        <ContactSection
          lang={lang}
          preselectedServiceId={selectedServiceId}
          prefilledMessage={prefilledMessage}
          prefilledArea={prefilledArea}
        />
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={lightboxState.isOpen}
        imageUrl={lightboxState.imageUrl}
        title={lightboxState.title}
        onClose={() => setLightboxState({ isOpen: false, imageUrl: '', title: '' })}
      />
    </div>
  );
}
