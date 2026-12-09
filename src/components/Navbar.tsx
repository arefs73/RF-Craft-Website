import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Phone, Hammer, Globe, Menu, X, ChevronRight, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onQuoteClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onLanguageChange, onQuoteClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = TRANSLATIONS[lang].nav;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.home },
    { href: '#services', label: t.services },
    { href: '#before-after', label: t.portfolio },
    { href: '#calculator', label: t.calculator, style: { width: '124px' } },
    { href: '#why-us', label: t.whyUs, style: { width: '132px' } },
    {
      href: '#contact',
      label: t.contact,
      style: {
        width: '127px',
        paddingLeft: '12px',
        paddingRight: '12px',
        paddingTop: '8px',
        paddingBottom: '8px',
      },
    },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex items-center ${
        isScrolled
          ? 'bg-stone-900/90 backdrop-blur-md shadow-xl border-b border-amber-500/20'
          : 'bg-stone-950/80 backdrop-blur-sm border-b border-white/10'
      }`}
      style={{ height: '90.681px' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between" style={{ height: '72.9882px', width: '1287px', maxWidth: '100%' }}>
          {/* Logo & Brand */}
          <a href="#home" className="flex items-center gap-3 group" style={{ marginLeft: '-28px' }}>
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-stone-950 shadow-lg shadow-amber-500/20 group-hover:bg-amber-400 transition-colors">
              <Hammer className="w-5 h-5 font-bold" />
            </div>
            <div>
              <span className="block text-lg font-extrabold text-stone-100 tracking-tight group-hover:text-amber-400 transition-colors">
                {t.brandName}
              </span>
              <span className="block text-xs font-medium text-amber-500/90">
                {t.brandSubtitle}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={link.style}
                className="px-3 py-2 text-sm font-medium text-stone-300 hover:text-amber-400 hover:bg-stone-800/50 rounded-lg transition-all text-center"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center justify-end gap-3" style={{ width: '400px' }}>
            {/* Language Switcher */}
            <button
              id="language-toggle-btn"
              onClick={() => onLanguageChange(lang === 'fa' ? 'en' : 'fa')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stone-800 border border-stone-700 text-stone-200 text-xs font-semibold hover:border-amber-500/50 hover:text-amber-400 transition-all"
              title="Change Language / تغییر زبان"
            >
              <Globe className="w-3.5 h-3.5 text-amber-500" />
              <span>{lang === 'fa' ? 'English' : 'فارسی'}</span>
            </button>

            {/* High priority CTA Button */}
            <button
              id="nav-quote-cta-btn"
              onClick={onQuoteClick}
              className="px-4 py-2 text-xs sm:text-sm font-bold text-stone-950 bg-amber-500 hover:bg-amber-400 active:scale-95 rounded-xl shadow-lg shadow-amber-500/25 transition-all flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{t.callNow}</span>
            </button>
          </div>

          {/* Mobile Menu Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onLanguageChange(lang === 'fa' ? 'en' : 'fa')}
              className="px-2.5 py-1.5 rounded-lg bg-stone-800 text-amber-400 text-xs font-semibold border border-stone-700"
            >
              {lang === 'fa' ? 'EN' : 'فا'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-stone-800 text-stone-200 hover:text-amber-400 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-stone-900 border-b border-stone-800 px-4 pt-3 pb-6 space-y-3 mt-2 animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 text-base font-medium text-stone-200 hover:bg-stone-800 hover:text-amber-400 rounded-lg flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ChevronRight className={`w-4 h-4 text-stone-500 ${lang === 'fa' ? 'rotate-180' : ''}`} />
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-stone-800 flex flex-col gap-2">
            <a
              href={`tel:${TRANSLATIONS[lang].contact.phoneNumber}`}
              className="w-full py-2.5 rounded-xl bg-stone-800 text-amber-400 text-center font-bold text-sm flex items-center justify-center gap-2 border border-amber-500/30"
            >
              <Phone className="w-4 h-4" />
              <span>{TRANSLATIONS[lang].contact.phoneNumber}</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onQuoteClick();
              }}
              className="w-full py-3 rounded-xl bg-amber-500 text-stone-950 font-bold text-sm text-center shadow-lg shadow-amber-500/20"
            >
              {t.callNow}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
