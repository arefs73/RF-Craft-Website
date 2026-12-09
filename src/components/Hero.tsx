import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { ArrowRight, PhoneCall, ShieldCheck, Award, Sparkles, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  lang: Language;
  onQuoteClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onQuoteClick }) => {
  const t = TRANSLATIONS[lang].hero;

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden bg-stone-950">
      {/* Background Hero Image Overlay with dark warm vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
          alt="Interior renovation craftsmanship showcase"
          className="w-full h-full object-cover opacity-30 scale-105 transition-transform duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/80 to-stone-950/50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.08)_0,transparent_100%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Copy Column */}
          <div className="lg:col-span-7 space-y-6 text-right rtl:text-right ltr:text-left">
            {/* Badge Tag */}
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold backdrop-blur-md"
              style={{ marginTop: '5px', marginBottom: '24px' }}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{t.badge}</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-stone-100 tracking-tight leading-[1.15]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">
                {t.titleHighlight}
              </span>{' '}
              <br className="hidden sm:inline" />
              <span className="text-stone-100">{t.titleRest}</span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-stone-300 font-normal leading-relaxed max-w-2xl">
              {t.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-primary-cta"
                onClick={onQuoteClick}
                className="px-6 py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-stone-950 font-extrabold text-sm sm:text-base shadow-xl shadow-amber-500/20 transition-all flex items-center gap-2 group"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>{t.ctaPrimary}</span>
                <ArrowRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${lang === 'fa' ? 'rotate-180' : ''}`} />
              </button>

              <a
                href="#before-after"
                className="px-6 py-4 rounded-2xl bg-stone-900/80 hover:bg-stone-800 text-stone-200 hover:text-amber-400 border border-stone-700/80 font-bold text-sm sm:text-base backdrop-blur-md transition-all flex items-center gap-2"
              >
                <span>{t.ctaSecondary}</span>
              </a>
            </div>

            {/* Quick Direct Dial Bar */}
            <div className="pt-4 flex items-center gap-3 text-stone-400 text-xs sm:text-sm">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                <PhoneCall className="w-4 h-4" />
              </div>
              <span className="font-medium">{t.quickPhone}</span>
              <a
                href={`tel:${TRANSLATIONS[lang].contact.phoneNumber}`}
                className="font-bold text-amber-400 hover:underline tracking-wider"
                dir="ltr"
              >
                {TRANSLATIONS[lang].contact.phoneNumber}
              </a>
            </div>
          </div>

          {/* Side Hero Visual Card & Trust Highlights */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-amber-500/20 shadow-2xl shadow-stone-950/80 bg-stone-900/60 backdrop-blur-lg p-2">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80"
                  alt="Craftsman tiling and stone installation"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-transparent" />
              </div>
            </div>

            {/* Quick Stat Counter Cards */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-stone-900/80 border border-stone-800 rounded-2xl p-3 text-center backdrop-blur-sm">
                <div className="text-lg sm:text-2xl font-black text-amber-400">{t.stat1Number}</div>
                <div className="text-[11px] sm:text-xs text-stone-400 mt-0.5">{t.stat1Label}</div>
              </div>
              <div className="bg-stone-900/80 border border-stone-800 rounded-2xl p-3 text-center backdrop-blur-sm">
                <div className="text-lg sm:text-2xl font-black text-amber-400">{t.stat2Number}</div>
                <div className="text-[11px] sm:text-xs text-stone-400 mt-0.5">{t.stat2Label}</div>
              </div>
              <div className="bg-stone-900/80 border border-stone-800 rounded-2xl p-3 text-center backdrop-blur-sm">
                <div className="text-lg sm:text-2xl font-black text-amber-400">{t.stat3Number}</div>
                <div className="text-[11px] sm:text-xs text-stone-400 mt-0.5">{t.stat3Label}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
