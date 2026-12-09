import React from 'react';
import { Language, ServiceItem } from '../types';
import { SERVICES_DATA, TRANSLATIONS } from '../data/translations';
import { Home, Grid, Layers, LayoutGrid, Box, Zap, Check, ArrowRight, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  lang: Language;
  onSelectService: (serviceId: string) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Home,
  Grid,
  Layers,
  LayoutGrid,
  Box,
  Zap,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang, onSelectService }) => {
  const t = TRANSLATIONS[lang].services;

  return (
    <section id="services" className="py-20 bg-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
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

        {/* 6 Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service: ServiceItem) => {
            const IconComponent = ICON_MAP[service.iconName] || Home;
            const title = lang === 'fa' ? service.titleFa : service.titleEn;
            const desc = lang === 'fa' ? service.descFa : service.descEn;
            const features = lang === 'fa' ? service.featuresFa : service.featuresEn;
            const price = lang === 'fa' ? service.estimatedPriceRangeFa : service.estimatedPriceRangeEn;

            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                className="group relative bg-stone-950 rounded-3xl border border-stone-800 hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col overflow-hidden"
              >
                {/* Image Top Thumbnail */}
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={service.imageUrl}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
                  
                  {/* Service Icon Badge */}
                  <div className="absolute top-4 right-4 rtl:right-4 rtl:left-auto ltr:left-4 ltr:right-auto w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 shadow-lg flex items-center justify-center font-bold">
                    <IconComponent className="w-6 h-6" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-stone-100 group-hover:text-amber-400 transition-colors flex items-center gap-2">
                      <span>{title}</span>
                    </h3>
                    
                    <p className="text-sm text-stone-400 leading-relaxed font-normal">
                      {desc}
                    </p>

                    {/* Features List */}
                    <div className="pt-2 space-y-2">
                      {features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs text-stone-300">
                          <div className="w-4 h-4 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5" />
                          </div>
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer & Action */}
                  <div className="pt-4 border-t border-stone-800/80 flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[10px] text-stone-500 uppercase tracking-wider font-semibold">
                        {lang === 'fa' ? 'تعرفه تخمینی' : 'Price Guide'}
                      </span>
                      <span className="text-xs font-bold text-amber-400">
                        {price}
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectService(service.id)}
                      className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-stone-950 text-amber-400 text-xs font-bold transition-all flex items-center gap-1.5 shrink-0"
                    >
                      <span>{t.requestThisService}</span>
                      <ArrowRight className={`w-3.5 h-3.5 ${lang === 'fa' ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
