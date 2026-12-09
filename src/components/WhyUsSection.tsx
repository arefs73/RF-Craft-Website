import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { ShieldCheck, UserCheck, Crosshair, CalendarCheck2, DollarSign, Sparkles, CheckCircle } from 'lucide-react';

interface WhyUsSectionProps {
  lang: Language;
}

export const WhyUsSection: React.FC<WhyUsSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].whyUs;

  const pillars = [
    {
      icon: UserCheck,
      title: t.feature1Title,
      desc: t.feature1Desc,
    },
    {
      icon: Crosshair,
      title: t.feature2Title,
      desc: t.feature2Desc,
    },
    {
      icon: CalendarCheck2,
      title: t.feature3Title,
      desc: t.feature3Desc,
    },
    {
      icon: DollarSign,
      title: t.feature4Title,
      desc: t.feature4Desc,
    },
  ];

  const processSteps = [
    {
      num: '۰۱',
      numEn: '01',
      titleFa: 'بازدید و اندازه‌گیری رایگان',
      titleEn: 'Free On-site Measurement',
      descFa: 'بررسی کامل زیرساخت، تست رطوبت و اندازه‌گیری با متر لیزری.',
      descEn: 'Subfloor dampness inspection and 3D laser spatial measurement.',
    },
    {
      num: '۰۲',
      numEn: '02',
      titleFa: 'ارائه پیش‌فاکتور تفکیک‌شده',
      titleEn: 'Transparent Itemized Invoice',
      descFa: 'صدور فاکتور شفاف با تعیین دقیق هزینه مصالح، اجرت و زمان‌بندی.',
      descEn: 'Detailed scope of work with transparent labor and material costs.',
    },
    {
      num: '۰۳',
      numEn: '03',
      titleFa: 'اجرای تخصصی با ابزار پیشرفته',
      titleEn: 'Precision Laser Execution',
      descFa: 'نصب با تراز لیزری ۳۶۰ درجه، چسب‌های نانو و رعایت استانداردهای نازک‌کاری.',
      descEn: 'Zero-lip installation using 360° lasers and premium epoxy adhesives.',
    },
    {
      num: '۰۴',
      numEn: '04',
      titleFa: 'تحویل پاکیزه و ضمانت مکتوب',
      titleEn: 'Clean Handover & Written Warranty',
      descFa: 'نظافت کامل کارگاه، بررسی نهایی همرا با ارائه کارت گارانتی ۱۰ ساله.',
      descEn: 'Worksite deep-cleaning, final quality review, and 10-year guarantee seal.',
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-stone-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t.sectionBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-100 tracking-tight">
            {t.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">
            {t.sectionSubtitle}
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                className="bg-stone-900/80 rounded-3xl border border-stone-800 p-8 hover:border-amber-500/40 transition-all duration-300 flex items-start gap-5 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-stone-950 transition-colors">
                  <IconComp className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process Timeline */}
        <div className="pt-10 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">
              {lang === 'fa' ? 'روند اجرای پروژه' : 'OUR WORKFLOW'}
            </span>
            <h3 className="text-xl sm:text-3xl font-extrabold text-stone-100">
              {lang === 'fa' ? '۴ گام ساده تا تحویل خانه رؤیایی شما' : '4 Simple Steps To Your Dream Interior'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-stone-900/60 rounded-2xl border border-stone-800 p-6 relative flex flex-col justify-between space-y-4"
              >
                <div className="flex justify-between items-center">
                  <span className="text-3xl font-black text-amber-500/80">
                    {lang === 'fa' ? step.num : step.numEn}
                  </span>
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-stone-200">
                    {lang === 'fa' ? step.titleFa : step.titleEn}
                  </h4>
                  <p className="text-xs text-stone-400 mt-2 leading-relaxed">
                    {lang === 'fa' ? step.descFa : step.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
