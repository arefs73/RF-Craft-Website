import React, { useEffect, useRef, useState } from 'react';
import { Language, LANGUAGES } from '../types';
import { BUSINESS, LANGUAGE_LABELS, TRANSLATIONS } from '../data/translations';
import { Phone, Hammer, Menu, X, ChevronRight, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onQuoteClick: () => void;
}

const LanguageSwitcher: React.FC<{
  lang: Language;
  label: string;
  onChange: (lang: Language) => void;
  compact?: boolean;
}> = ({ lang, label, onChange, compact = false }) => (
  <div
    role="group"
    aria-label={label}
    className="flex items-center rounded-lg bg-stone-800 border border-stone-700 p-0.5"
    dir="ltr"
  >
    {LANGUAGES.map((code) => (
      <button
        key={code}
        type="button"
        onClick={() => onChange(code)}
        aria-pressed={lang === code}
        className={`${compact ? 'min-h-8 px-1.5 sm:px-2.5' : 'px-2.5 py-1'} rounded-md text-xs font-bold transition-colors ${
          lang === code ? 'bg-amber-500 text-stone-950' : 'text-stone-300 hover:text-amber-400'
        }`}
      >
        {LANGUAGE_LABELS[code]}
      </button>
    ))}
  </div>
);

export const Navbar: React.FC<NavbarProps> = ({ lang, onLanguageChange, onQuoteClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const t = TRANSLATIONS[lang].nav;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.home },
    { href: '#services', label: t.services },
    { href: '#examples', label: t.portfolio },
    { href: '#why-us', label: t.whyUs },
    { href: '#contact', label: t.contact },
  ];

  return (
    <header
      id="main-header"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !mobileMenuOpen || !menuButtonRef.current?.getClientRects().length) return;
        event.preventDefault();
        setMobileMenuOpen(false);
        menuButtonRef.current.focus();
      }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'bg-stone-900/95 backdrop-blur-md shadow-xl border-b border-amber-500/20'
          : 'bg-stone-950/80 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-2 sm:gap-4">
          <a href="#home" className="flex min-w-0 items-center gap-2 sm:gap-3 group lg:shrink-0">
            <div className="w-8 h-8 shrink-0 sm:w-10 sm:h-10 rounded-xl bg-amber-500 flex items-center justify-center text-stone-950 shadow-lg shadow-amber-500/20 group-hover:bg-amber-400 transition-colors">
              <Hammer className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block whitespace-nowrap text-lg font-extrabold text-stone-100 tracking-tight group-hover:text-amber-400 transition-colors">
                {t.brandName}
              </span>
              <span className="block truncate text-xs font-medium text-amber-500/90 lg:overflow-visible">{t.brandSubtitle}</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-stone-300 hover:text-amber-400 hover:bg-stone-800/50 rounded-lg transition-all whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher lang={lang} label={t.languageLabel} onChange={onLanguageChange} />
            <button
              type="button"
              onClick={onQuoteClick}
              className="px-4 py-2 text-sm font-bold text-stone-950 bg-amber-500 hover:bg-amber-400 active:scale-95 rounded-xl shadow-lg shadow-amber-500/25 transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{t.cta}</span>
            </button>
          </div>

          <div className="flex shrink-0 lg:hidden items-center gap-2">
            <LanguageSwitcher lang={lang} label={t.languageLabel} onChange={onLanguageChange} compact />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="grid size-11 shrink-0 place-items-center rounded-xl bg-stone-800 text-stone-200 hover:text-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`lg:hidden max-h-[calc(100dvh_-_5rem)] overflow-y-auto bg-stone-900 border-t border-stone-800 px-4 pt-3 pb-6 space-y-3 ${mobileMenuOpen ? '' : 'hidden'}`}
      >
        <nav className="flex flex-col space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 text-base font-medium text-stone-200 hover:bg-stone-800 hover:text-amber-400 rounded-lg flex items-center justify-between"
            >
              <span>{link.label}</span>
              <ChevronRight className="w-4 h-4 text-stone-500 rtl:rotate-180" />
            </a>
          ))}
        </nav>

        <div className="pt-3 border-t border-stone-800 flex flex-col gap-2">
          <a
            href={`tel:${BUSINESS.phoneHref}`}
            className="w-full py-2.5 rounded-xl bg-stone-800 text-amber-400 text-center font-bold text-sm flex items-center justify-center gap-2 border border-amber-500/30"
          >
            <Phone className="w-4 h-4" />
            <span dir="ltr">{BUSINESS.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onQuoteClick();
            }}
            className="w-full py-3 rounded-xl bg-amber-500 text-stone-950 font-bold text-sm text-center shadow-lg shadow-amber-500/20"
          >
            {t.cta}
          </button>
        </div>
      </div>
    </header>
  );
};
