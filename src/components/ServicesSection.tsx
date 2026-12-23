import React from 'react';
import { Language } from '../types';
import { SERVICES_DATA, TRANSLATIONS } from '../data/translations';
import {
  PaintRoller,
  LayoutGrid,
  Utensils,
  Lightbulb,
  Grid,
  Wrench,
  Check,
  ArrowRight,
  Sparkles,
  Armchair,
  Maximize2,
} from 'lucide-react';

interface ServicesSectionProps {
  lang: Language;
  onSelectService: (serviceId: string) => void;
  onOpenLightbox: (imageUrl: string, title: string) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  PaintRoller,
  LayoutGrid,
  Utensils,
  Lightbulb,
  Grid,
  Wrench,
  Armchair,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ lang, onSelectService, onOpenLightbox }) => {
  const t = TRANSLATIONS[lang].services;

  return (
    <section id="services" className="py-20 bg-stone-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.sectionBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-100 tracking-tight">{t.sectionTitle}</h2>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">{t.sectionSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => {
            const Icon = ICON_MAP[service.iconName] ?? Wrench;
            const title = service.title[lang];
            return (
              <div
                key={service.id}
                className="group bg-stone-950 rounded-3xl border border-stone-800 hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col overflow-hidden"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  {service.additionalImageUrl ? (
                    <div className="grid h-full grid-cols-[3fr_2fr] gap-1">
                      {[service.imageUrl, service.additionalImageUrl].map((imageUrl, index) => (
                        <button
                          key={imageUrl}
                          type="button"
                          onClick={() => onOpenLightbox(imageUrl, title)}
                          className="relative min-w-0 overflow-hidden focus-visible:outline-2 focus-visible:outline-amber-400 focus-visible:outline-offset-[-3px]"
                          aria-label={`${TRANSLATIONS[lang].portfolio.enlarge}: ${title} (${index + 1})`}
                          title={TRANSLATIONS[lang].portfolio.enlarge}
                        >
                          <img src={imageUrl} alt={title} loading="lazy" className="w-full h-full object-cover" />
                          <span className="absolute bottom-2 end-2 rounded-lg bg-stone-950/75 text-stone-100 p-1.5">
                            <Maximize2 className="w-4 h-4" aria-hidden="true" />
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <>
                      <img
                        src={service.imageUrl}
                        alt={title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t to-transparent ${service.imageUrl.startsWith('/projects/') ? 'from-stone-950/25' : 'from-stone-950 via-stone-950/40'}`} />
                    </>
                  )}
                  {service.imageNote && (
                    <span className="absolute bottom-3 start-4 rounded-md bg-stone-950/80 px-2 py-1 text-[10px] font-semibold text-stone-200">
                      {service.imageNote[lang]}
                    </span>
                  )}
                  <div className="pointer-events-none absolute top-4 start-4 w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 shadow-lg flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-stone-100 group-hover:text-amber-400 transition-colors">{title}</h3>
                    <p className="text-sm text-stone-400 leading-relaxed">{service.desc[lang]}</p>
                    <ul className="pt-2 space-y-2">
                      {service.features[lang].map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs text-stone-300">
                          <span className="w-4 h-4 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-stone-800/80 flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[10px] text-stone-500 uppercase tracking-wider font-semibold">{t.priceLabel}</span>
                      <span className="text-xs font-bold text-amber-400">{t.priceNote}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="px-3.5 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-stone-950 text-amber-400 text-xs font-bold transition-all flex items-center gap-1.5 shrink-0"
                    >
                      <span>{t.requestThisService}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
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
