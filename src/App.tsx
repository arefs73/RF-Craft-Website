import React, { useEffect, useState } from 'react';
import { Language, LANGUAGES } from './types';
import { TRANSLATIONS } from './data/translations';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HammerCursor } from './components/HammerCursor';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhyUsSection } from './components/WhyUsSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { PrivacyModal } from './components/PrivacyModal';
import { CookieBanner } from './components/CookieBanner';
import { Consent, loadTagManager, readConsent, saveConsent, withdrawTagManager } from './analytics';

const STORAGE_KEY = 'rfcraft-lang';

/** Picks the start language: ?lang= in the URL, then the saved choice, then the browser language. Default Dutch. */
function detectLanguage(): Language {
  const isLang = (v: string | null | undefined): v is Language =>
    !!v && (LANGUAGES as string[]).includes(v);
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (isLang(fromUrl)) return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    /* storage can be unavailable; fall through */
  }
  const browser = (navigator.language || 'nl').slice(0, 2).toLowerCase();
  if (browser === 'fa') return 'fa';
  if (browser === 'nl') return 'nl';
  return browser === 'en' ? 'en' : 'nl';
}

export default function App() {
  const [lang, setLang] = useState<Language>(detectLanguage);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [consent, setConsent] = useState<Consent | null>(readConsent);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ imageUrl: string; title: string } | null>(null);

  useEffect(() => {
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].meta.title;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  useEffect(() => {
    if (consent === 'granted') loadTagManager();
  }, [consent]);

  const chooseConsent = (choice: Consent) => {
    saveConsent(choice);
    setConsent(choice);
    setCookieSettingsOpen(false);
    if (choice === 'denied') withdrawTagManager();
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToContact();
  };

  const fontClass =
    lang === 'fa'
      ? "font-['Vazirmatn','Plus_Jakarta_Sans',sans-serif]"
      : "font-['Plus_Jakarta_Sans','Vazirmatn',sans-serif]";

  return (
    <div
      className={`min-h-screen bg-stone-950 text-stone-100 selection:bg-amber-500 selection:text-stone-950 ${fontClass}`}
    >
      <HammerCursor />
      <Navbar lang={lang} onLanguageChange={setLang} onQuoteClick={scrollToContact} />

      <main>
        <Hero lang={lang} onQuoteClick={scrollToContact} />
        <ServicesSection lang={lang} onSelectService={handleSelectService} onOpenLightbox={(imageUrl, title) => setLightbox({ imageUrl, title })} />
        <PortfolioSection
          lang={lang}
          onOpenLightbox={(imageUrl, title) => setLightbox({ imageUrl, title })}
        />
        <WhyUsSection lang={lang} />
        <ReviewsSection lang={lang} />
        <ContactSection
          lang={lang}
          serviceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>

      <Footer
        lang={lang}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenCookieSettings={() => setCookieSettingsOpen(true)}
      />

      {(consent === null || cookieSettingsOpen) && (
        <CookieBanner lang={lang} onChoose={chooseConsent} onOpenPrivacy={() => setPrivacyOpen(true)} />
      )}

      <LightboxModal
        isOpen={!!lightbox}
        imageUrl={lightbox?.imageUrl ?? ''}
        title={lightbox?.title ?? ''}
        closeLabel={TRANSLATIONS[lang].privacy.close}
        onClose={() => setLightbox(null)}
      />
      <PrivacyModal lang={lang} isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
