import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Consent } from '../analytics';

interface CookieBannerProps {
  lang: Language;
  onChoose: (consent: Consent) => void;
  onOpenPrivacy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ lang, onChoose, onOpenPrivacy }) => {
  const t = TRANSLATIONS[lang].cookies;
  // Accept and reject look the same on purpose: refusing must be as easy as accepting.
  const button = 'flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-sm font-bold';

  return (
    <section
      aria-label={t.label}
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-2xl border border-stone-700 bg-stone-900 p-4 sm:p-5 shadow-2xl flex flex-col sm:flex-row sm:items-center gap-4"
    >
      <p className="text-sm text-stone-300 leading-relaxed">
        {t.text}{' '}
        <button type="button" onClick={onOpenPrivacy} className="text-amber-400 underline hover:text-amber-300">
          {TRANSLATIONS[lang].footer.privacy}
        </button>
      </p>
      <div className="flex gap-2 shrink-0">
        <button type="button" onClick={() => onChoose('denied')} className={button}>{t.reject}</button>
        <button type="button" onClick={() => onChoose('granted')} className={button}>{t.accept}</button>
      </div>
    </section>
  );
};
