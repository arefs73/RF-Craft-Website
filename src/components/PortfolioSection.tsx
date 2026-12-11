import React, { useState } from 'react';
import { Language, PortfolioItem } from '../types';
import { PORTFOLIO_DATA, TRANSLATIONS } from '../data/translations';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { Sparkles, Maximize2, Layers } from 'lucide-react';

interface PortfolioSectionProps {
  lang: Language;
  onOpenLightbox: (imageUrl: string, title: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ lang, onOpenLightbox }) => {
  const [active, setActive] = useState<PortfolioItem>(PORTFOLIO_DATA[0]);
  const t = TRANSLATIONS[lang].portfolio;

  return (
    <section id="examples" className="py-20 bg-stone-950 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.sectionBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-100 tracking-tight">{t.sectionTitle}</h2>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">{t.sectionSubtitle}</p>
        </div>

        <div id="before-after" className="max-w-5xl mx-auto scroll-mt-24">
          <BeforeAfterSlider
            lang={lang}
            beforeImg={active.beforeImage}
            afterImg={active.afterImage}
            title={active.title[lang]}
            description={active.description[lang]}
            imageDisclosure={active.imageDisclosure?.[lang]}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.map((item) => {
            const title = item.title[lang];
            const selected = active.id === item.id;
            return (
              <div
                key={item.id}
                className={`bg-stone-900/90 rounded-3xl border transition-all duration-300 overflow-hidden flex flex-col ${
                  selected ? 'border-amber-500 shadow-xl shadow-amber-500/10' : 'border-stone-800 hover:border-stone-700'
                }`}
              >
                <div className="relative aspect-[4/3] w-full group overflow-hidden bg-stone-950">
                  <img
                    src={item.afterImage}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(item.afterImage, item.imageDisclosure ? title + ' · ' + item.imageDisclosure[lang] : title)}
                    className="absolute top-3 end-3 p-2 rounded-xl bg-stone-900/80 text-stone-200 hover:text-amber-400 border border-stone-700/80"
                    title={t.enlarge}
                    aria-label={t.enlarge}
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                  {!item.imageDisclosure && (
                    <span className="absolute bottom-3 start-3 text-[10px] bg-stone-950/80 text-stone-300 font-semibold px-2 py-0.5 rounded-md">
                      {t.sampleTag}
                    </span>
                  )}
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-stone-100">{title}</h3>
                    <p className="text-xs text-stone-400 leading-relaxed">{item.description[lang]}</p>
                    {item.imageDisclosure && <p className="text-xs text-stone-400 leading-relaxed">{item.imageDisclosure[lang]}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActive(item);
                      document.getElementById('before-after')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      selected
                        ? 'bg-amber-500 text-stone-950'
                        : 'bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>{t.compare}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
