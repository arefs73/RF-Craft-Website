import React from 'react';
import { Language } from '../types';
import { BUSINESS, TRANSLATIONS } from '../data/translations';
import { ArrowRight, PhoneCall, ShieldCheck, Sparkles } from 'lucide-react';

interface HeroProps {
  lang: Language;
  onQuoteClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onQuoteClick }) => {
  const t = TRANSLATIONS[lang].hero;
  const stats = [
    { n: t.stat1Number, l: t.stat1Label },
    { n: t.stat2Number, l: t.stat2Label },
    { n: t.stat3Number, l: t.stat3Label },
  ];

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-28 pb-16 overflow-hidden bg-stone-950">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
          alt=""
          className="w-full h-full object-cover opacity-30 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/80 to-stone-950/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-semibold backdrop-blur-md">
              <Sparkles className="w-4 h-4" />
              <span>{t.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-stone-100 tracking-tight leading-[1.15]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500">
                {t.titleHighlight}
              </span>{' '}
              <br className="hidden sm:inline" />
              <span className="text-stone-100">{t.titleRest}</span>
            </h1>

            <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl">{t.subtitle}</p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onQuoteClick}
                className="px-6 py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-stone-950 font-extrabold text-sm sm:text-base shadow-xl shadow-amber-500/20 transition-all flex items-center gap-2 group"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 transition-transform rtl:rotate-180" />
              </button>
              <a
                href="#examples"
                className="px-6 py-4 rounded-2xl bg-stone-900/80 hover:bg-stone-800 text-stone-200 hover:text-amber-400 border border-stone-700/80 font-bold text-sm sm:text-base backdrop-blur-md transition-all"
              >
                {t.ctaSecondary}
              </a>
            </div>

            <div className="pt-4 flex items-center gap-3 text-stone-400 text-xs sm:text-sm">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                <PhoneCall className="w-4 h-4" />
              </div>
              <span className="font-medium">{t.quickPhone}</span>
              <a href={`tel:${BUSINESS.phoneHref}`} className="font-bold text-amber-400 hover:underline tracking-wider" dir="ltr">
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex aspect-[4/3] items-center justify-center">
              <svg
                role="img"
                aria-label={BUSINESS.name}
                viewBox="168 11 875 886"
                className="h-full w-full max-w-[420px] overflow-visible drop-shadow-[0_3px_4px_rgba(0,0,0,0.7)]"
              >
                <defs>
                  {/* The supplied JPEG contains a neutral checkerboard. Render only its blue/teal artwork. */}
                  <filter id="rf-hero-alpha" colorInterpolationFilters="sRGB">
                    <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -6 0 6 0 -0.10" />
                  </filter>
                  <mask id="rf-hero-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="896" style={{ maskType: 'alpha' }}>
                    <image href="/rf-craft-brand-mark.jpg" width="1200" height="896" filter="url(#rf-hero-alpha)" />
                  </mask>
                  <linearGradient id="rf-hero-color" x1="0%" y1="25%" x2="100%" y2="70%">
                    <stop stopColor="#779eee" />
                    <stop offset=".50" stopColor="#b3dfff" />
                    <stop offset="1" stopColor="#60e9cd" />
                  </linearGradient>
                </defs>
                <rect x="168" y="11" width="875" height="886" fill="url(#rf-hero-color)" mask="url(#rf-hero-mask)" />
              </svg>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-4">
              {stats.map((s) => (
                <div key={s.l} className="bg-stone-900/80 border border-stone-800 rounded-2xl p-3 text-center">
                  <div className="text-lg sm:text-2xl font-black text-amber-400">{s.n}</div>
                  <div className="text-[11px] sm:text-xs text-stone-400 mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
