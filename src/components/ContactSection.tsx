import React, { useState, useEffect } from 'react';
import { Language, QuoteFormData } from '../types';
import { SERVICES_DATA, TRANSLATIONS } from '../data/translations';
import { Phone, MessageSquare, Mail, MapPin, Clock, Send, CheckCircle2, Sparkles, Building2, ShieldCheck, FileCheck } from 'lucide-react';

interface ContactSectionProps {
  lang: Language;
  preselectedServiceId?: string;
  prefilledMessage?: string;
  prefilledArea?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  preselectedServiceId,
  prefilledMessage,
  prefilledArea,
}) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    phone: '',
    serviceId: preselectedServiceId || 'renovation',
    areaSize: prefilledArea || '',
    message: prefilledMessage || '',
    preferredDate: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const t = TRANSLATIONS[lang].contact;

  useEffect(() => {
    if (preselectedServiceId) {
      setFormData((prev) => ({ ...prev, serviceId: preselectedServiceId }));
    }
  }, [preselectedServiceId]);

  useEffect(() => {
    if (prefilledMessage) {
      setFormData((prev) => ({ ...prev, message: prefilledMessage }));
    }
  }, [prefilledMessage]);

  useEffect(() => {
    if (prefilledArea) {
      setFormData((prev) => ({ ...prev, areaSize: prefilledArea }));
    }
  }, [prefilledArea]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1000);
  };

  // WhatsApp Click Generator
  const handleWhatsAppDirect = () => {
    const selectedServiceObj = SERVICES_DATA.find((s) => s.id === formData.serviceId);
    const serviceName = lang === 'fa' ? selectedServiceObj?.titleFa : selectedServiceObj?.titleEn;

    const text = lang === 'fa'
      ? `سلام استادکار محترم، درخواست استعلام قیمت برای خدمت [${serviceName}] داشتم.\nنام: ${formData.name || 'کارفرما'}\nمتراژ: ${formData.areaSize || 'مشخص نشده'} متر مربع\nتوضیحات: ${formData.message || 'درخواست بازدید حضوری'}`
      : `Hello MasterCraft Specialist, I would like to request a quote for [${serviceName}].\nName: ${formData.name || 'Client'}\nArea: ${formData.areaSize || 'N/A'} sq.m\nMessage: ${formData.message || 'Free inspection request'}`;

    const url = `https://wa.me/${t.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-stone-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.sectionBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-100 tracking-tight">
            {t.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">
            {t.sectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Direct Contact Info & Quick Launch Buttons */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-stone-900 rounded-3xl border border-stone-800 p-8 space-y-8">
              <h3 className="text-xl font-bold text-stone-100 pb-2 border-b border-stone-800">
                {lang === 'fa' ? 'راه‌های ارتباط مستقیم' : 'Direct Contact Channels'}
              </h3>

              {/* Direct Call Button */}
              <a
                href={`tel:${t.phoneNumber}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 group transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center shrink-0 shadow-lg font-bold">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-stone-400 font-medium">{t.directCall}</div>
                  <div className="text-lg font-black text-amber-400" dir="ltr">
                    {t.phoneNumber}
                  </div>
                </div>
              </a>

              {/* Direct WhatsApp Chat */}
              <button
                type="button"
                onClick={handleWhatsAppDirect}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 group transition-all text-right rtl:text-right ltr:text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500 text-stone-950 flex items-center justify-center shrink-0 shadow-lg font-bold">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-stone-400 font-medium">{t.whatsappChat}</div>
                  <div className="text-sm font-bold text-emerald-400">
                    {lang === 'fa' ? 'ارسال پیام سریع به واتساپ' : 'Open WhatsApp Chat'}
                  </div>
                </div>
              </button>

              {/* Location & Hours */}
              <div className="space-y-4 pt-2 text-stone-300 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-stone-200">{t.addressTitle}</span>
                    <span className="text-stone-400">{t.addressText}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-stone-200">{t.workHoursTitle}</span>
                    <span className="text-stone-400">{t.workHoursText}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-stone-200">{t.emailUs}</span>
                    <a href={`mailto:${t.emailAddress}`} className="text-stone-400 hover:text-amber-400">
                      {t.emailAddress}
                    </a>
                  </div>
                </div>
              </div>

              {/* Official KvK Registration Badge & Details */}
              <div className="p-5 rounded-2xl bg-stone-950 border border-stone-800 space-y-3">
                <div className="flex items-center gap-2.5 pb-3 border-b border-stone-800/80">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-stone-200">{t.kvkTitle}</div>
                    <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                      <FileCheck className="w-3 h-3" />
                      <span>{lang === 'fa' ? 'دارای تاییدیه ثبت اتاق بازرگانی هلند' : 'Registered Chamber of Commerce NL'}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800/60">
                    <div className="text-[10px] text-stone-400 uppercase tracking-wider">{lang === 'fa' ? 'نام شرکت / سازمان' : 'Organization'}</div>
                    <div className="font-extrabold text-amber-400 text-xs mt-0.5">{t.companyName}</div>
                  </div>
                  <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800/60">
                    <div className="text-[10px] text-stone-400 uppercase tracking-wider">{lang === 'fa' ? 'شماره KVK' : 'KVK Number'}</div>
                    <div className="font-extrabold text-stone-200 text-xs mt-0.5" dir="ltr">{t.kvkNumber}</div>
                  </div>
                  <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800/60">
                    <div className="text-[10px] text-stone-400 uppercase tracking-wider">{lang === 'fa' ? 'کد فعالیت SBI' : 'SBI Code'}</div>
                    <div className="font-extrabold text-stone-200 text-xs mt-0.5" dir="ltr">{t.sbiCode}</div>
                  </div>
                  <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800/60">
                    <div className="text-[10px] text-stone-400 uppercase tracking-wider">{lang === 'fa' ? 'مدیریت / صاحب‌امتیاز' : 'Owner'}</div>
                    <div className="font-bold text-stone-300 text-xs mt-0.5">{t.ownerName}</div>
                  </div>
                </div>

                <div className="text-[11px] text-stone-400 pt-1 leading-normal">
                  <span className="font-semibold text-stone-300">{lang === 'fa' ? 'شماره شعبه (Vestiging):' : 'Establishment No:'}</span>{' '}
                  <span dir="ltr" className="font-mono text-stone-300">{t.vestigingsnummer}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quote Request Form */}
          <div className="lg:col-span-7 bg-stone-900 rounded-3xl border border-stone-800 p-8 sm:p-10 shadow-2xl relative">
            {submitSuccess ? (
              <div className="text-center py-12 space-y-6 animate-in fade-in zoom-in duration-300">
                <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 mx-auto flex items-center justify-center shadow-2xl">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-stone-100">{t.successMsg}</h3>
                <p className="text-sm text-stone-400 max-w-md mx-auto">
                  {lang === 'fa'
                    ? 'اطلاعات پروژه شما با موفقیت ثبت شد. استادکار در کوتاه‌ترین زمان جهت هماهنگی زمان بازدید حضوری با شما تماس می‌گیرد.'
                    : 'Your project details have been received. Our specialist will get in touch shortly to schedule your on-site measurement.'}
                </p>
                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="px-6 py-3 rounded-xl bg-amber-500 text-stone-950 font-bold text-sm"
                >
                  {lang === 'fa' ? 'ثبت فرم جدید' : 'Submit Another Request'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-xl font-bold text-stone-100 pb-2 border-b border-stone-800">
                  {lang === 'fa' ? 'فرم سفارش و استعلام قیمت' : 'Request Free Quote Form'}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-stone-300">{t.formName}</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={lang === 'fa' ? 'مثال: مهندس حسینی' : 'e.g. John Smith'}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-stone-300">{t.formPhone}</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder={lang === 'fa' ? '۰۹۱۲۱۲۳۴۵۶۷' : '+1 234 567 890'}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Service Needed */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-stone-300">{t.formService}</label>
                    <select
                      value={formData.serviceId}
                      onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
                    >
                      {SERVICES_DATA.map((service) => (
                        <option key={service.id} value={service.id}>
                          {lang === 'fa' ? service.titleFa : service.titleEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Area Size */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-stone-300">{t.formArea}</label>
                    <input
                      type="number"
                      value={formData.areaSize}
                      onChange={(e) => setFormData({ ...formData, areaSize: e.target.value })}
                      placeholder={lang === 'fa' ? 'مثال: ۸۰' : 'e.g. 80'}
                      className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-stone-300">{t.formMessage}</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={
                      lang === 'fa'
                        ? 'توضیحات پروژه، آدرس حدودی و زمان مناسب جهت بازدید...'
                        : 'Describe your project, neighborhood location, preferred timeline...'
                    }
                    className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-500 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-stone-950 font-extrabold text-base shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  <span>{isSubmitting ? t.submitting : t.formSubmit}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
