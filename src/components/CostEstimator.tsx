import React, { useState, useMemo } from 'react';
import { Language } from '../types';
import { SERVICES_DATA, TRANSLATIONS } from '../data/translations';
import { Calculator, Sparkles, ArrowRight, CheckCircle2, Clock, DollarSign } from 'lucide-react';

interface CostEstimatorProps {
  lang: Language;
  onApplyEstimate: (serviceId: string, areaSize: number, estimateMsg: string) => void;
}

export const CostEstimator: React.FC<CostEstimatorProps> = ({ lang, onApplyEstimate }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('renovation');
  const [areaSize, setAreaSize] = useState<number>(60);
  const [qualityTier, setQualityTier] = useState<'standard' | 'premium' | 'luxury'>('premium');

  const t = TRANSLATIONS[lang].calculator;

  // Base rate multipliers per m² in Toman million equivalents or USD
  const calculation = useMemo(() => {
    let baseRateFa = 2.5; // Million Tomans / m² default for renovation
    let baseRateEn = 120; // USD / m²
    let baseDays = 0.3; // Days per m²

    switch (selectedServiceId) {
      case 'renovation':
        baseRateFa = 4.5;
        baseRateEn = 250;
        baseDays = 0.35;
        break;
      case 'tile':
        baseRateFa = 0.85;
 baseRateEn = 45;
        baseDays = 0.15;
        break;
      case 'stone':
        baseRateFa = 1.8;
 baseRateEn = 95;
        baseDays = 0.2;
        break;
      case 'parquet':
        baseRateFa = 0.75;
 baseRateEn = 40;
        baseDays = 0.1;
        break;
      case 'ceiling':
        baseRateFa = 0.65;
 baseRateEn = 35;
        baseDays = 0.12;
        break;
      case 'electrical':
        baseRateFa = 0.55;
 baseRateEn = 30;
        baseDays = 0.08;
        break;
    }

    let multiplier = 1;
    if (qualityTier === 'standard') multiplier = 0.8;
    if (qualityTier === 'luxury') multiplier = 1.6;

    const totalCostFaLow = Math.round(areaSize * baseRateFa * multiplier * 0.9);
    const totalCostFaHigh = Math.round(areaSize * baseRateFa * multiplier * 1.15);

    const totalCostEnLow = Math.round(areaSize * baseRateEn * multiplier * 0.9);
    const totalCostEnHigh = Math.round(areaSize * baseRateEn * multiplier * 1.15);

    const estimatedDays = Math.max(3, Math.round(areaSize * baseDays * (multiplier * 0.9)));

    return {
      costFa: `${totalCostFaLow.toLocaleString('fa-IR')} الی ${totalCostFaHigh.toLocaleString('fa-IR')} میلیون تومان`,
      costEn: `$${totalCostEnLow.toLocaleString()} - $${totalCostEnHigh.toLocaleString()}`,
      days: estimatedDays,
    };
  }, [selectedServiceId, areaSize, qualityTier]);

  const handleApply = () => {
    const selectedServiceObj = SERVICES_DATA.find((s) => s.id === selectedServiceId);
    const serviceName = lang === 'fa' ? selectedServiceObj?.titleFa : selectedServiceObj?.titleEn;
    const costText = lang === 'fa' ? calculation.costFa : calculation.costEn;
    
    const estimateMsg = lang === 'fa'
      ? `استعلام برآورد آنلاین: خدمت ${serviceName} با متراژ ${areaSize} متر مربع (سطح کیفیت ${qualityTier}) - برآورد هزینه: ${costText}`
      : `Online Estimate Quote: ${serviceName} for ${areaSize} m² (${qualityTier} grade) - Estimated budget: ${costText}`;

    onApplyEstimate(selectedServiceId, areaSize, estimateMsg);
  };

  return (
    <section id="calculator" className="py-20 bg-stone-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5" />
            <span>{t.sectionBadge}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-100 tracking-tight">
            {t.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-stone-400 leading-relaxed">
            {t.sectionSubtitle}
          </p>
        </div>

        {/* Calculator Card Grid */}
        <div className="bg-stone-950 rounded-3xl border border-stone-800 p-6 sm:p-10 shadow-2xl max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Input Controls */}
            <div className="lg:col-span-7 space-y-8">
              {/* 1. Service Selection */}
              <div className="space-y-3">
                <label className="block text-sm font-bold text-stone-200">
                  {t.selectService}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {SERVICES_DATA.map((service) => {
                    const title = lang === 'fa' ? service.titleFa : service.titleEn;
                    const isSelected = selectedServiceId === service.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => setSelectedServiceId(service.id)}
                        className={`p-3 rounded-2xl text-xs font-bold transition-all text-center border flex flex-col items-center justify-center gap-1.5 ${
                          isSelected
                            ? 'bg-amber-500 text-stone-950 border-amber-500 shadow-md'
                            : 'bg-stone-900 text-stone-300 border-stone-800 hover:border-stone-700'
                        }`}
                      >
                        <span className="truncate w-full">{title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Area Size Slider */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm font-bold text-stone-200">
                  <span>{t.inputArea}</span>
                  <span className="text-amber-400 font-extrabold text-base bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/20">
                    {areaSize} {lang === 'fa' ? 'متر مربع' : 'm²'}
                  </span>
                </div>

                <input
                  type="range"
                  min="10"
                  max="350"
                  step="5"
                  value={areaSize}
                  onChange={(e) => setAreaSize(Number(e.target.value))}
                  className="w-full h-2.5 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-[11px] text-stone-500 font-mono">
                  <span>10 m²</span>
                  <span>150 m²</span>
                  <span>350 m²</span>
                </div>
              </div>

              {/* 3. Material Quality Tier */}
              <div className="space-y-3">
                <label className="block text-sm font-bold text-stone-200">
                  {t.selectQuality}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'standard', label: t.qualityStandard },
                    { id: 'premium', label: t.qualityPremium },
                    { id: 'luxury', label: t.qualityLuxury },
                  ].map((tier) => {
                    const isSelected = qualityTier === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setQualityTier(tier.id as any)}
                        className={`p-3 rounded-xl text-xs font-semibold border text-right rtl:text-right ltr:text-left transition-all ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                            : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
                        }`}
                      >
                        {tier.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Results Output Box */}
            <div className="lg:col-span-5 bg-stone-900/90 border border-stone-800 p-6 sm:p-8 rounded-3xl space-y-6 text-center lg:text-right rtl:lg:text-right ltr:lg:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lang === 'fa' ? 'خلاصه برآورد اولیه' : 'Estimate Summary'}</span>
              </div>

              <div className="space-y-2">
                <div className="text-xs text-stone-400 font-medium">{t.estimatedTotal}</div>
                <div className="text-xl sm:text-2xl font-black text-amber-400 leading-snug">
                  {lang === 'fa' ? calculation.costFa : calculation.costEn}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-800 flex items-center justify-between text-stone-300 text-sm font-semibold">
                <span className="flex items-center gap-2 text-stone-400">
                  <Clock className="w-4 h-4 text-amber-500" />
                  <span>{t.estimatedTime}:</span>
                </span>
                <span className="text-stone-100 font-bold">
                  {calculation.days} {t.days}
                </span>
              </div>

              <p className="text-[11px] text-stone-500 leading-relaxed">
                {t.disclaimer}
              </p>

              <button
                id="apply-estimate-to-form-btn"
                onClick={handleApply}
                className="w-full py-3.5 px-4 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-95 text-stone-950 font-extrabold text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{t.applyToForm}</span>
                <ArrowRight className={`w-4 h-4 ${lang === 'fa' ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
