import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { UserCheck, Ruler, CalendarCheck, FileText, Sparkles, BadgeCheck } from 'lucide-react';

interface WhyUsSectionProps {
  lang: Language;
}

export const WhyUsSection: React.FC<WhyUsSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].whyUs;
  const features = [
    { icon: UserCheck, title: t.feature1Title, desc: t.feature1Desc },
    { icon: Ruler, title: t.feature2Title, desc: t.feature2Desc },
    { icon: CalendarCheck, title: t.feature3Title, desc: t.feature3Desc },
    { icon: FileText, title: t.feature4Title, desc: t.feature4Desc },
  ];

  return (
    <section id="why-us" className="py-20 bg-stone-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.sectionBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-100 tracking-tight">{t.sectionTitle}</h2>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">{t.sectionSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-stone-950 rounded-3xl border border-stone-800 p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-stone-100">{title}</h3>
              <p className="text-sm text-stone-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {t.credentials.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-950 border border-amber-500/20 text-stone-200 text-xs sm:text-sm font-semibold"
            >
              <BadgeCheck className="w-4 h-4 text-amber-400" />
              {c}
            </span>
          ))}
        </div>

        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">{t.processBadge}</span>
            <h3 className="text-xl sm:text-3xl font-extrabold text-stone-100">{t.processTitle}</h3>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.steps.map((step, i) => (
              <li key={step.title} className="relative bg-stone-950 rounded-3xl border border-stone-800 p-6 space-y-2">
                <span className="w-9 h-9 rounded-full bg-amber-500 text-stone-950 font-black flex items-center justify-center">
                  {(i + 1).toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US')}
                </span>
                <h4 className="text-base font-bold text-stone-100 pt-2">{step.title}</h4>
                <p className="text-sm text-stone-400 leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
