import React from 'react';
import { Language } from '../types';
import { TESTIMONIALS_DATA, TRANSLATIONS } from '../data/translations';
import { Star, Quote, Sparkles } from 'lucide-react';

interface TestimonialsSectionProps {
  lang: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].testimonials;

  return (
    <section className="py-20 bg-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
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

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((test) => {
            const name = lang === 'fa' ? test.nameFa : test.nameEn;
            const role = lang === 'fa' ? test.roleFa : test.roleEn;
            const comment = lang === 'fa' ? test.commentFa : test.commentEn;
            const project = lang === 'fa' ? test.projectTypeFa : test.projectTypeEn;

            return (
              <div
                key={test.id}
                className="bg-stone-950 rounded-3xl border border-stone-800 p-8 flex flex-col justify-between space-y-6 relative hover:border-amber-500/30 transition-all duration-300"
              >
                <Quote className="w-8 h-8 text-amber-500/20 absolute top-6 right-6 rtl:right-6 rtl:left-auto ltr:left-6 ltr:right-auto" />

                <div className="space-y-4 relative z-10">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-sm text-stone-300 leading-relaxed italic">
                    "{comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-800/80 flex items-center gap-4">
                  <img
                    src={test.avatarUrl}
                    alt={name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/40"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-stone-100">{name}</h4>
                    <p className="text-xs text-stone-400">{role}</p>
                    <span className="inline-block text-[10px] text-amber-400 font-medium mt-0.5">
                      {project}
                    </span>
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
