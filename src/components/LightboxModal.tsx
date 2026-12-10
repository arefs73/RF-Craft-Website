import React from 'react';
import { X } from 'lucide-react';
import { ModalDialog } from './ModalDialog';

interface LightboxModalProps {
  isOpen: boolean;
  imageUrl: string;
  title: string;
  closeLabel?: string;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  imageUrl,
  title,
  closeLabel = 'Close',
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <ModalDialog
      labelledBy="lightbox-title"
      onClose={onClose}
      className="max-w-5xl max-h-[90vh] overflow-hidden"
    >
      <div className="flex max-h-[90vh] flex-col">
        <div className="p-4 bg-stone-950 border-b border-stone-800 flex items-center justify-between">
          <h3 id="lightbox-title" className="text-base font-bold text-stone-100">{title}</h3>
          <button
            type="button"
            data-dialog-close
            aria-label={closeLabel}
            onClick={onClose}
            className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-2 flex-1 flex items-center justify-center overflow-hidden bg-stone-950">
          <img
            src={imageUrl}
            alt={title}
            className="max-h-[80vh] w-auto max-w-full object-contain rounded-xl"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </ModalDialog>
  );
};
