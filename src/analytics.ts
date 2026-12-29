import { startTracking } from './tracking';

/** Google Tag Manager is loaded only after the visitor accepts analytics cookies. */
const GTM_ID = 'GTM-M5TSFSGZ';
const CONSENT_KEY = 'rfcraft-consent';

export type Consent = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function readConsent(): Consent | null {
  try {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    return saved === 'granted' || saved === 'denied' ? saved : null;
  } catch {
    return null;
  }
}

export function saveConsent(consent: Consent): void {
  try {
    window.localStorage.setItem(CONSENT_KEY, consent);
  } catch {
    /* storage can be unavailable; the choice then lasts for this visit only */
  }
}

export function loadTagManager(): void {
  if (document.getElementById('gtm-script')) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const script = document.createElement('script');
  script.id = 'gtm-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
  startTracking();
}

/** When consent is withdrawn: remove the Analytics cookies and reload so the scripts stop. */
export function withdrawTagManager(): void {
  if (!document.getElementById('gtm-script')) return;
  const host = window.location.hostname;
  const domains = ['', `; domain=${host}`, `; domain=.${host.replace(/^www\./, '')}`];
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (!name.startsWith('_ga')) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
  window.location.reload();
}
