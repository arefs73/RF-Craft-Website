import React from 'react';
import { Language } from '../types';
import { BUSINESS, TRANSLATIONS } from '../data/translations';
import { Hammer, ShieldCheck, Phone, Mail, Send, MessageCircle, ArrowUp } from 'lucide-react';

interface FooterProps {
  lang: Language;
  onOpenPrivacy: () => void;
  onOpenCookieSettings: () => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onOpenPrivacy, onOpenCookieSettings }) => {
  const t = TRANSLATIONS[lang].footer;
  const nav = TRANSLATIONS[lang].nav;
  const year = new Date().getFullYear();

  const links = [
    { href: '#services', label: nav.services },
    { href: '#examples', label: nav.portfolio },
    { href: '#why-us', label: nav.whyUs },
    { href: '#contact', label: nav.contact },
  ];

  return (
    <footer className="bg-stone-950 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4 lg:col-span-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-stone-950">
              <Hammer className="w-5 h-5" />
            </div>
            <span className="text-lg font-extrabold text-stone-100">{BUSINESS.name}</span>
          </div>
          <p className="text-sm text-stone-400 leading-relaxed">{t.aboutDesc}</p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>{t.badge}</span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-stone-100 mb-4">{t.quickLinks}</h3>
          <ul className="space-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-stone-400 hover:text-amber-400 transition-colors">{l.label}</a>
              </li>
            ))}
            <li>
              <button type="button" onClick={onOpenPrivacy} className="text-sm text-stone-400 hover:text-amber-400 transition-colors">
                {t.privacy}
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenCookieSettings} className="text-sm text-stone-400 hover:text-amber-400 transition-colors">
                {t.cookieSettings}
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-stone-100 mb-4">{t.contactInfo}</h3>
          <ul className="space-y-3 text-sm text-stone-400">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-400" />
              <a href={`tel:${BUSINESS.phoneHref}`} dir="ltr" className="hover:text-amber-400">{BUSINESS.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-amber-400" />
              <a href={`https://wa.me/${BUSINESS.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400">WhatsApp</a>
            </li>
            <li className="flex items-center gap-2">
              <Send className="w-4 h-4 text-amber-400" />
              <a href={`https://t.me/${BUSINESS.telegramHandle}`} target="_blank" rel="noopener noreferrer" dir="ltr" className="hover:text-amber-400">@{BUSINESS.telegramHandle}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400" />
              <a href={`mailto:${BUSINESS.email}`} dir="ltr" className="hover:text-amber-400">{BUSINESS.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-stone-100 mb-4">{t.legalTitle}</h3>
          <dl className="space-y-2 text-sm text-stone-400">
            <div>
              <dt className="text-xs text-stone-500">{t.registeredAddress}</dt>
              <dd dir="ltr" className="text-start">{BUSINESS.registeredAddress}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-stone-500">{t.kvk}:</dt>
              <dd dir="ltr">{BUSINESS.kvk}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-stone-500">{t.btw}:</dt>
              <dd dir="ltr">{BUSINESS.btwId}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-amber-400/90 font-medium text-center md:text-start">{t.slogan}</p>
          <div className="flex items-center gap-4 text-xs text-stone-500">
            <span>© {year} {BUSINESS.name}. {t.rights}</span>
            <a href="#home" className="p-2 rounded-lg bg-stone-900 hover:text-amber-400" aria-label={t.backToTop} title={t.backToTop}>
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
