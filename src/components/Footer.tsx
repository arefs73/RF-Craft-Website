import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Hammer, Phone, Mail, MapPin, ArrowUp, ShieldCheck } from 'lucide-react';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].footer;
  const nav = TRANSLATIONS[lang].nav;
  const contact = TRANSLATIONS[lang].contact;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Bio */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-stone-950 font-bold">
                <Hammer className="w-5 h-5" />
              </div>
              <span className="text-lg font-black text-stone-100">{nav.brandName}</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed max-w-md">
              {t.aboutDesc}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stone-900 border border-stone-800 text-amber-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'fa' ? 'دارای کارت مهارت و ضمانت‌نامه ۱۰ ساله' : 'Licensed Master & 10-Year Guarantee'}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-stone-200 uppercase tracking-wider">{t.quickLinks}</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#home" className="hover:text-amber-400 transition-colors">{nav.home}</a></li>
              <li><a href="#services" className="hover:text-amber-400 transition-colors">{nav.services}</a></li>
              <li><a href="#before-after" className="hover:text-amber-400 transition-colors">{nav.portfolio}</a></li>
              <li><a href="#calculator" className="hover:text-amber-400 transition-colors">{nav.calculator}</a></li>
              <li><a href="#why-us" className="hover:text-amber-400 transition-colors">{nav.whyUs}</a></li>
              <li><a href="#contact" className="hover:text-amber-400 transition-colors">{nav.contact}</a></li>
            </ul>
          </div>

          {/* Contact Details & KVK Registration */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-stone-200 uppercase tracking-wider">{t.contactInfo}</h4>
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500" />
                <span dir="ltr">{contact.phoneNumber}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500" />
                <span>{contact.emailAddress}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{contact.addressText}</span>
              </div>
              <div className="pt-2 border-t border-stone-800/80 text-[11px] text-stone-400 space-y-1">
                <div className="flex justify-between items-center">
                  <span>KVK: <strong className="text-stone-200" dir="ltr">{contact.kvkNumber}</strong></span>
                  <span>SBI: <strong className="text-amber-400" dir="ltr">41000</strong></span>
                </div>
                <div>Vestigingsnr: <span className="font-mono text-stone-300" dir="ltr">{contact.vestigingsnummer}</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>{t.rights}</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 p-2 px-3 rounded-xl bg-stone-900 text-stone-300 hover:text-amber-400 border border-stone-800 transition-all"
          >
            <span>{lang === 'fa' ? 'بازگشت به بالا' : 'Back to Top'}</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
