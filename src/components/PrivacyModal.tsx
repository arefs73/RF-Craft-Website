import React, { useEffect } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { X, ShieldCheck } from 'lucide-react';

interface PrivacyModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ lang, isOpen, onClose }) => {
  const t = TRANSLATIONS[lang].privacy;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-title"
        className="max-w-2xl w-full max-h-[85vh] overflow-y-auto bg-stone-900 rounded-3xl border border-stone-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 p-5 bg-stone-900 border-b border-stone-800 flex items-center justify-between">
          <h2 id="privacy-title" className="text-lg font-bold text-stone-100 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            {t.title}
          </h2>
          <button type="button" onClick={onClose} aria-label={t.close} className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4 text-sm text-stone-300 leading-relaxed">
          {t.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
