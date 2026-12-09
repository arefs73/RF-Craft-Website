import React from 'react';
import { Language } from '../types';
import { BUSINESS, TRANSLATIONS } from '../data/translations';
import { Star, ExternalLink } from 'lucide-react';

interface ReviewsSectionProps {
  lang: Language;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].reviews;

  return (
    <section id="reviews" className="py-16 bg-stone-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
        <div className="flex justify-center gap-1 text-amber-400" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="w-6 h-6 fill-amber-400" />
          ))}
        </div>
        <span className="block text-xs font-bold text-amber-400 uppercase tracking-wider">{t.sectionBadge}</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-100">{t.sectionTitle}</h2>
        <p className="text-sm sm:text-base text-stone-400 leading-relaxed">{t.sectionSubtitle}</p>
        <a
          href={BUSINESS.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all"
        >
          <span>{t.cta}</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
