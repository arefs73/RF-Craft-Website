import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { X, ShieldCheck } from 'lucide-react';
import { ModalDialog } from './ModalDialog';

interface PrivacyModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ lang, isOpen, onClose }) => {
  const t = TRANSLATIONS[lang].privacy;

  if (!isOpen) return null;

  return (
    <ModalDialog
      labelledBy="privacy-title"
      onClose={onClose}
      className="max-w-2xl max-h-[85vh] overflow-y-auto"
    >
      <div className="sticky top-0 p-5 bg-stone-900 border-b border-stone-800 flex items-center justify-between">
        <h2 id="privacy-title" className="text-lg font-bold text-stone-100 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-amber-400" />
          {t.title}
        </h2>
        <button type="button" data-dialog-close onClick={onClose} aria-label={t.close} className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300">
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="p-6 space-y-4 text-sm text-stone-300 leading-relaxed">
        {t.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </ModalDialog>
  );
};
