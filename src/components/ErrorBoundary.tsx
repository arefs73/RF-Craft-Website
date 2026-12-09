import React from 'react';
import { BUSINESS } from '../data/translations';

interface State {
  hasError: boolean;
}

/** Last line of defence: if anything crashes, show contact details instead of an empty black page. */
export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  declare props: { children: React.ReactNode };
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('RF Craft page error:', error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center p-6 font-['Plus_Jakarta_Sans','Vazirmatn',sans-serif]">
        <div className="max-w-md w-full text-center space-y-5 bg-stone-900 border border-stone-800 rounded-3xl p-8">
          <h1 className="text-2xl font-extrabold">{BUSINESS.name}</h1>
          <p className="text-stone-300 text-sm">
            Er ging iets mis. Neem direct contact op, of laad de pagina opnieuw.
            <br />
            Something went wrong. Please contact us directly, or reload the page.
          </p>
          <div className="flex flex-col gap-3">
            <a href={`tel:${BUSINESS.phoneHref}`} className="py-3 rounded-xl bg-amber-500 text-stone-950 font-bold">
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${BUSINESS.whatsappNumber}`}
              className="py-3 rounded-xl bg-stone-800 text-emerald-300 font-bold"
            >
              WhatsApp
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="py-3 rounded-xl bg-stone-800 text-stone-200 font-bold">
              {BUSINESS.email}
            </a>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="py-3 rounded-xl border border-stone-700 text-stone-300 font-bold"
            >
              Opnieuw laden / Reload
            </button>
          </div>
        </div>
      </div>
    );
  }
}
