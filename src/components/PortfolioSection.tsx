import React, { useState } from 'react';
import { Language, PortfolioItem } from '../types';
import { PORTFOLIO_DATA, TRANSLATIONS } from '../data/translations';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { Sparkles, Clock, MapPin, Maximize2, Layers } from 'lucide-react';

interface PortfolioSectionProps {
  lang: Language;
  onOpenLightbox: (imageUrl: string, title: string) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ lang, onOpenLightbox }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeSliderProject, setActiveSliderProject] = useState<PortfolioItem>(PORTFOLIO_DATA[0]);

  const t = TRANSLATIONS[lang].portfolio;

  const categories = [
    { id: 'all', label: t.filterAll },
    { id: 'renovation', label: t.filterRenovation },
    { id: 'tile', label: t.filterTile },
    { id: 'stone', label: t.filterStone },
    { id: 'flooring', label: t.filterFlooring },
    { id: 'ceiling', label: t.filterCeiling },
  ];

  const filteredItems = activeCategory === 'all'
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter((item) => item.category === activeCategory);

  return (
    <section id="before-after" className="py-20 bg-stone-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.sectionBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-100 tracking-tight">
            {t.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">
            {t.sectionSubtitle}
          </p>
        </div>

        {/* Featured Interactive Before/After Comparison Showcase */}
        <div className="max-w-5xl mx-auto">
          <BeforeAfterSlider
            lang={lang}
            beforeImg={activeSliderProject.beforeImage}
            afterImg={activeSliderProject.afterImage}
            title={lang === 'fa' ? activeSliderProject.titleFa : activeSliderProject.titleEn}
            description={lang === 'fa' ? activeSliderProject.descriptionFa : activeSliderProject.descriptionEn}
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="space-y-8">
          <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/20 scale-105'
                    : 'bg-stone-900 text-stone-300 hover:text-amber-400 hover:bg-stone-800 border border-stone-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => {
              const title = lang === 'fa' ? item.titleFa : item.titleEn;
              const desc = lang === 'fa' ? item.descriptionFa : item.descriptionEn;
              const duration = lang === 'fa' ? item.durationFa : item.durationEn;
              const location = lang === 'fa' ? item.locationFa : item.locationEn;

              const isSelectedForSlider = activeSliderProject.id === item.id;

              return (
                <div
                  key={item.id}
                  className={`bg-stone-900/90 rounded-3xl border transition-all duration-300 overflow-hidden flex flex-col justify-between ${
                    isSelectedForSlider
                      ? 'border-amber-500 shadow-xl shadow-amber-500/10'
                      : 'border-stone-800 hover:border-stone-700'
                  }`}
                >
                  {/* Image Container with Before/After preview overlay */}
                  <div className="relative aspect-[4/3] w-full group overflow-hidden bg-stone-950">
                    <img
                      src={item.afterImage}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />

                    {/* Quick Lightbox Action Icon */}
                    <button
                      onClick={() => onOpenLightbox(item.afterImage, title)}
                      className="absolute top-3 right-3 p-2 rounded-xl bg-stone-900/80 backdrop-blur-md text-stone-200 hover:text-amber-400 hover:bg-stone-800 border border-stone-700/80 shadow-lg transition-all"
                      title="Enlarge Image"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>

                    {/* Before thumbnail preview badge */}
                    <div className="absolute bottom-3 left-3 rtl:left-3 rtl:right-auto ltr:right-3 ltr:left-auto flex items-center gap-2">
                      <span className="text-[10px] bg-emerald-500/90 text-stone-950 font-bold px-2 py-0.5 rounded-md">
                        {TRANSLATIONS[lang].beforeAfter.afterLabel}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h4 className="text-lg font-bold text-stone-100">{title}</h4>
                      <p className="text-xs text-stone-400 leading-relaxed line-clamp-2">{desc}</p>
                    </div>

                    <div className="pt-3 border-t border-stone-800 space-y-3">
                      <div className="flex items-center justify-between text-xs text-stone-400">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-amber-500" />
                          <span>{location}</span>
                        </span>
                        <span className="flex items-center gap-1 font-semibold text-amber-400">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{duration}</span>
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          setActiveSliderProject(item);
                          const el = document.getElementById('before-after');
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                          isSelectedForSlider
                            ? 'bg-amber-500 text-stone-950'
                            : 'bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700'
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>{lang === 'fa' ? 'مقایسه قبل و بعد این پروژه' : 'Compare Before/After'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
