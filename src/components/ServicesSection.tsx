import React, { useEffect, useRef, useState } from 'react';
import { Language } from '../types';
import { SERVICES_DATA, TRANSLATIONS } from '../data/translations';
import { DETAIL_UI, SERVICE_DETAILS } from '../data/serviceDetails';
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
  ChevronDown,
  BookOpen,
  ExternalLink,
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
  const labels = DETAIL_UI[lang];
  const [expanded, setExpanded] = useState<string | null>(null);
  const [columns, setColumns] = useState(() => window.matchMedia('(min-width: 1024px)').matches ? 3 : window.matchMedia('(min-width: 768px)').matches ? 2 : 1);
  const panelRef = useRef<HTMLElement>(null);
  const controls = useRef<Record<string, HTMLButtonElement | null>>({});
  const activeIndex = SERVICES_DATA.findIndex(service => service.id === expanded);
  const active = activeIndex >= 0 ? SERVICES_DATA[activeIndex] : null;
  const detail = active ? SERVICE_DETAILS[active.id] : null;
  const rowEnd = activeIndex < 0 ? -1 : Math.min(SERVICES_DATA.length - 1, (Math.floor(activeIndex / columns) + 1) * columns - 1);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)');
    const medium = window.matchMedia('(min-width: 768px)');
    const update = () => setColumns(wide.matches ? 3 : medium.matches ? 2 : 1);
    wide.addEventListener('change', update);
    medium.addEventListener('change', update);
    update();
    return () => {
      wide.removeEventListener('change', update);
      medium.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const frame = requestAnimationFrame(() => {
      panelRef.current?.focus({ preventScroll: true });
      panelRef.current?.scrollIntoView({ block: 'start', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
    return () => cancelAnimationFrame(frame);
  }, [expanded]);

  const closeDetails = () => {
    const id = expanded;
    setExpanded(null);
    if (id) requestAnimationFrame(() => controls.current[id]?.focus());
  };

  const actionClass = 'px-3 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500 hover:text-stone-950 text-amber-400 text-xs font-bold transition-all flex items-center justify-center gap-1.5 focus-visible:outline-2 focus-visible:outline-amber-400';

  const detailPanel = active && detail && (
    <section
      id={`service-details-${active.id}`}
      ref={panelRef}
      tabIndex={-1}
      aria-labelledby={`service-detail-heading-${active.id}`}
      className="col-span-full min-w-0 scroll-mt-24 outline-none rounded-3xl border border-amber-500/40 bg-stone-950 p-5 sm:p-8 lg:p-10 shadow-xl shadow-amber-500/5"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-4 mb-8">
          <div className="min-w-0 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400"><BookOpen className="w-4 h-4" aria-hidden="true" />{labels.more}</div>
            <h3 id={`service-detail-heading-${active.id}`} className="break-words text-xl sm:text-2xl font-bold text-stone-100">{active.title[lang]}</h3>
          </div>
          <button type="button" className={`${actionClass} shrink-0`} onClick={closeDetails}><ChevronDown className="w-4 h-4 rotate-180" aria-hidden="true" />{labels.less}</button>
        </div>
        <div className="space-y-6">
          {detail[lang].map(([heading, paragraph], index) => (
            <div key={heading} className={index === detail[lang].length - 1 ? 'p-4 sm:p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 space-y-2' : 'space-y-2'}>
              <h4 className="text-base font-bold text-amber-400">{heading}</h4>
              <p className="text-sm sm:text-base leading-relaxed text-stone-300">{paragraph}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-stone-800 pt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 space-y-2">
            <div className="text-xs font-semibold text-stone-400">{labels.sources}</div>
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {detail.sources.map(([label, url]) => (
                <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-stone-400 hover:text-amber-400 underline underline-offset-2">{label}<ExternalLink className="w-3 h-3" aria-hidden="true" /></a></li>
              ))}
            </ul>
          </div>
          <button type="button" className={actionClass} onClick={() => onSelectService(active.id)}>{t.requestThisService}<ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );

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
          {SERVICES_DATA.map((service, index) => {
            const Icon = ICON_MAP[service.iconName] ?? Wrench;
            const title = service.title[lang];
            return (
              <React.Fragment key={service.id}>
              <article
                id={`service-card-${service.id}`}
                className={`group bg-stone-950 rounded-3xl border hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col overflow-hidden ${expanded === service.id ? 'border-amber-500 ring-1 ring-amber-500/30' : 'border-stone-800'}`}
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
                        className={`w-full h-full object-cover ${service.id === 'kitchen' ? 'object-bottom' : service.id === 'ceiling' ? 'object-top' : service.id === 'smalljobs' ? 'object-[center_40%]' : service.id === 'upholstery' ? 'object-[center_45%]' : 'group-hover:scale-105 transition-transform duration-500'}`}
                        referrerPolicy="no-referrer"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t to-transparent ${(service.imageUrl.startsWith('/projects/') || service.id === 'upholstery') ? 'from-stone-950/25' : 'from-stone-950 via-stone-950/40'}`} />
                    </>
                  )}
                  <div className="pointer-events-none absolute top-4 start-4 w-12 h-12 rounded-2xl bg-amber-500 text-stone-950 shadow-lg flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                {service.imageNote && (
                  <p className="px-6 pt-2 text-[10px] text-stone-400">{service.imageNote[lang]}</p>
                )}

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

                  <div className="pt-4 border-t border-stone-800/80 flex flex-wrap items-center justify-between gap-2">
                    <button
                      ref={element => { controls.current[service.id] = element; }}
                      type="button"
                      aria-expanded={expanded === service.id}
                      aria-controls={expanded === service.id ? `service-details-${service.id}` : undefined}
                      onClick={() => expanded === service.id ? closeDetails() : setExpanded(service.id)}
                      className={actionClass}
                    >
                      <span>{expanded === service.id ? labels.less : labels.more}</span>
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${expanded === service.id ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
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
              </article>
              {index === rowEnd && detailPanel}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
};
