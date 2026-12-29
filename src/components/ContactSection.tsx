import React, { useState } from 'react';
import { Language, QuoteFormData } from '../types';
import { BUSINESS, FORM_ENDPOINT, SERVICES_DATA, TRANSLATIONS } from '../data/translations';
import {
  Phone,
  MessageCircle,
  Send,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { track } from '../tracking';

interface ContactSectionProps {
  lang: Language;
  serviceId: string;
  onServiceChange: (serviceId: string) => void;
  onOpenPrivacy: () => void;
}

type Status = 'idle' | 'sending' | 'success' | 'error';

const OTHER = 'other';

type QuoteDetails = Omit<QuoteFormData, 'serviceId'>;

const emptyForm = (): QuoteDetails => ({
  name: '',
  phone: '',
  email: '',
  areaSize: '',
  message: '',
  consent: false,
});

export const ContactSection: React.FC<ContactSectionProps> = ({ lang, serviceId, onServiceChange, onOpenPrivacy }) => {
  const t = TRANSLATIONS[lang].contact;
  const [form, setForm] = useState<QuoteDetails>(emptyForm);
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const update = <K extends keyof QuoteDetails>(key: K, value: QuoteDetails[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const serviceName = (id: string, l: Language) =>
    SERVICES_DATA.find((s) => s.id === id)?.title[l] ?? TRANSLATIONS[l].contact.formServiceOther;

  const whatsappLink = (withDetails: boolean) => {
    const lines = [t.waGreeting];
    if (withDetails) {
      if (form.name) lines.push(`${t.waName}: ${form.name}`);
      if (serviceId) lines.push(`${t.waService}: ${serviceName(serviceId, lang)}`);
      if (form.areaSize) lines.push(`${t.waArea}: ${form.areaSize} m²`);
      if (form.message) lines.push(`${t.waMessage}: ${form.message}`);
    }
    return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honey) return; // bot
    setStatus('sending');

    // The e-mail you receive is always in English plus the customer's language, so it is easy to read.
    const payload: Record<string, string> = {
      Name: form.name.trim(),
      Phone: form.phone.trim(),
      Email: form.email.trim() || '-',
      Service: serviceName(serviceId, 'en'),
      'Size (m²)': form.areaSize.trim() || '-',
      Message: form.message.trim(),
      'Website language': lang.toUpperCase(),
      'Privacy consent': 'yes',
      _subject: `${TRANSLATIONS.en.contact.emailSubject}: ${form.name.trim()}`,
      _template: 'table',
      _captcha: 'false',
      _honey: '',
    };
    if (form.email.trim()) payload._replyto = form.email.trim();

    // FormSubmit delivers the e-mail reliably but sometimes takes a minute or more to answer.
    // So: a clear "failed" answer or a network error shows the error box; no answer within
    // 12 seconds counts as sent (the request keeps running in the background and still arrives).
    const request = fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
        if (res.ok && String(data.success) === 'true') return 'sent' as const;
        console.warn('Quote form not delivered:', res.status, data.message);
        return 'failed' as const;
      })
      .catch((err) => {
        console.warn('Quote form not delivered:', err);
        return 'failed' as const;
      });

    const slow = new Promise<'slow'>((resolve) => window.setTimeout(() => resolve('slow'), 12000));
    const outcome = await Promise.race([request, slow]);
    setStatus(outcome === 'failed' ? 'error' : 'success');
    track(outcome === 'failed' ? 'form_error' : 'generate_lead', { service_id: serviceId, click_section: 'contact' });
  };

  const inputClass =
    'w-full rounded-xl bg-stone-950 border border-stone-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 outline-none px-4 py-3 text-sm text-stone-100 placeholder:text-stone-500 transition-colors';
  const labelClass = 'block text-xs font-semibold text-stone-300 mb-1.5';

  const channels = [
    { icon: Phone, label: t.directCall, value: BUSINESS.phoneDisplay, href: `tel:${BUSINESS.phoneHref}`, ltr: true },
    { icon: MessageCircle, label: t.whatsapp, value: t.whatsappSub, href: whatsappLink(false), external: true },
    { icon: Send, label: t.telegram, value: `@${BUSINESS.telegramHandle}`, href: `https://t.me/${BUSINESS.telegramHandle}`, external: true, ltr: true },
    { icon: Mail, label: t.email, value: BUSINESS.email, href: `mailto:${BUSINESS.email}`, ltr: true },
  ];

  return (
    <section id="contact" className="py-20 bg-stone-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.sectionBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-100 tracking-tight">{t.sectionTitle}</h2>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">{t.sectionSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Direct channels */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold text-stone-100">{t.channelsTitle}</h3>
            {channels.map(({ icon: Icon, label, value, href, external, ltr }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-4 p-4 rounded-2xl bg-stone-950 border border-stone-800 hover:border-amber-500/50 transition-colors group"
              >
                <span className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-stone-950 transition-colors">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-stone-400">{label}</span>
                  <span className="block text-sm font-bold text-stone-100 truncate" dir={ltr ? 'ltr' : undefined}>
                    {value}
                  </span>
                </span>
              </a>
            ))}

            <div className="p-4 rounded-2xl bg-stone-950 border border-stone-800 space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-stone-400">{t.areaTitle}</div>
                  <div className="text-sm text-stone-200">{t.areaText}</div>
                </div>
              </div>
              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-stone-400">{t.hoursTitle}</div>
                  <div className="text-sm text-stone-200">{t.hoursText}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-stone-950 rounded-3xl border border-stone-800 p-6 sm:p-8">
            {/* Both views stay mounted and are only shown/hidden: browser translators and extensions that
                edit the page can otherwise make React crash (black page) when the form is swapped out. */}
            <div
              className={`${status === 'success' ? 'flex' : 'hidden'} h-full flex-col items-center justify-center text-center gap-4 py-12`}
              role="status"
              aria-live="polite"
            >
                <CheckCircle2 className="w-14 h-14 text-emerald-400" />
                <h3 className="text-xl font-bold text-stone-100">{t.successTitle}</h3>
                <p className="text-sm text-stone-400">{t.successText}</p>
                <p className="max-w-md text-sm leading-relaxed text-stone-300">{t.successFollowUp}</p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(emptyForm());
                    onServiceChange('');
                    setStatus('idle');
                  }}
                  className="mt-2 px-5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-sm font-bold"
                >
                  <span>{t.newRequest}</span>
                </button>
              </div>
              <form onSubmit={handleSubmit} className={`space-y-5 ${status === 'success' ? 'hidden' : ''}`}>
                <h3 className="text-lg font-bold text-stone-100">{t.formTitle}</h3>

                {/* Honeypot: hidden from people, bots fill it in */}
                <input
                  type="text"
                  name="_honey"
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="f-name" className={labelClass}>{t.formName} *</label>
                    <input
                      id="f-name"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder={t.formNamePh}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="f-phone" className={labelClass}>{t.formPhone} *</label>
                    <input
                      id="f-phone"
                      type="tel"
                      required
                      dir="ltr"
                      autoComplete="tel"
                      pattern="[0-9+\(\)\-\s]{8,20}"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder={t.formPhonePh}
                      className={`${inputClass} text-start`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="f-email" className={labelClass}>{t.formEmail}</label>
                    <input
                      id="f-email"
                      type="email"
                      dir="ltr"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      placeholder={t.formEmailPh}
                      className={`${inputClass} text-start`}
                    />
                  </div>
                  <div>
                    <label htmlFor="f-service" className={labelClass}>{t.formService} *</label>
                    <select
                      id="f-service"
                      required
                      value={serviceId}
                      onChange={(e) => {
                        track('service_select', { service_id: e.target.value, click_section: 'contact' });
                        onServiceChange(e.target.value);
                      }}
                      className={inputClass}
                    >
                      <option value="" disabled>—</option>
                      {SERVICES_DATA.map((s) => (
                        <option key={s.id} value={s.id}>{s.title[lang]}</option>
                      ))}
                      <option value={OTHER}>{t.formServiceOther}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="f-area" className={labelClass}>{t.formArea}</label>
                  <input
                    id="f-area"
                    inputMode="decimal"
                    value={form.areaSize}
                    onChange={(e) => update('areaSize', e.target.value)}
                    placeholder={t.formAreaPh}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="f-message" className={labelClass}>{t.formMessage} *</label>
                  <textarea
                    id="f-message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder={t.formMessagePh}
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <label className="flex items-start gap-3 text-xs text-stone-300 leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={form.consent}
                    onChange={(e) => update('consent', e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-amber-500 shrink-0"
                  />
                  <span>
                    {t.consent}{' '}
                    <button type="button" onClick={onOpenPrivacy} className="text-amber-400 underline hover:text-amber-300">
                      {t.privacyLink}
                    </button>
                  </span>
                </label>

                <div
                  className={`${status === 'error' ? 'flex' : 'hidden'} items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-200`}
                  role="alert"
                >
                    <AlertTriangle className="w-5 h-5 shrink-0 text-red-400" />
                    <div className="space-y-2">
                      <p>{t.errorText}</p>
                      <button
                        type="button"
                        data-contact="whatsapp"
                        onClick={() => window.open(whatsappLink(true), '_blank', 'noopener,noreferrer')}
                        className="inline-flex items-center gap-2 font-bold text-emerald-300 hover:underline"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{t.whatsapp}</span>
                      </button>
                    </div>
                  </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-wait text-stone-950 font-extrabold text-sm sm:text-base shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <span className={`${status === 'sending' ? 'flex' : 'hidden'} items-center gap-2`}>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>{t.submitting}</span>
                  </span>
                  <span className={`${status === 'sending' ? 'hidden' : 'flex'} items-center gap-2`}>
                    <Send className="w-5 h-5 rtl:-scale-x-100" />
                    <span>{t.formSubmit}</span>
                  </span>
                </button>
              </form>
          </div>
        </div>
      </div>
    </section>
  );
};
