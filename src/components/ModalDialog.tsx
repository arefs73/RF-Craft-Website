import React, { useLayoutEffect, useRef } from 'react';

interface ModalDialogProps {
  labelledBy: string;
  onClose: () => void;
  className: string;
  children: React.ReactNode;
}

/** Mount only when open: showModal makes the rest of the page inert. */
export function ModalDialog({ labelledBy, onClose, className, children }: ModalDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const opener = document.activeElement;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[data-dialog-close]')?.focus({ preventScroll: true });

    return () => {
      if (dialog.open) dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
          onClose();
        }
      }}
      className={`m-auto w-[calc(100%_-_2rem)] rounded-3xl border border-stone-800 bg-stone-900 text-stone-100 shadow-2xl backdrop:bg-stone-950/90 backdrop:backdrop-blur-md ${className}`}
    >
      {children}
    </dialog>
  );
}
