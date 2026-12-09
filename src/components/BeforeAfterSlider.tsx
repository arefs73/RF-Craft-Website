import React, { useState, useRef, useCallback } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { MoveHorizontal, Sparkles } from 'lucide-react';

interface BeforeAfterSliderProps {
  lang: Language;
  beforeImg: string;
  afterImg: string;
  title: string;
  description: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  lang,
  beforeImg,
  afterImg,
  title,
  description,
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const t = TRANSLATIONS[lang].beforeAfter;

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <div className="bg-stone-950 p-6 sm:p-8 rounded-3xl border border-stone-800 shadow-2xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 text-xs font-bold mb-2">
            <Sparkles className="w-3 h-3" />
            <span>{t.sectionBadge}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-stone-100">{title}</h3>
          <p className="text-xs sm:text-sm text-stone-400 mt-1">{description}</p>
        </div>

        {/* Quick Instructions Badge */}
        <div className="text-xs text-stone-400 bg-stone-900 px-3 py-1.5 rounded-xl border border-stone-800 flex items-center gap-2 self-start sm:self-auto">
          <MoveHorizontal className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>{lang === 'fa' ? 'اسلایدر را بکشید' : 'Drag slider left/right'}</span>
        </div>
      </div>

      {/* Interactive Before / After Image Container */}
      <div
        ref={containerRef}
        className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden select-none cursor-ew-resize touch-none border border-stone-800"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* "AFTER" Image (Full background) */}
        <img
          src={afterImg}
          alt="Renovated After"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 rtl:right-4 rtl:left-auto ltr:left-auto ltr:right-4 bg-emerald-500/90 text-stone-950 font-black text-xs px-3 py-1 rounded-full shadow-lg backdrop-blur-md">
          {t.afterLabel}
        </div>

        {/* "BEFORE" Image (Clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImg}
            alt="Original Before"
            className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none"
            style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 rtl:left-4 rtl:right-auto ltr:left-4 ltr:right-auto bg-stone-900/90 text-stone-200 font-black text-xs px-3 py-1 rounded-full shadow-lg backdrop-blur-md border border-stone-700">
            {t.beforeLabel}
          </div>
        </div>

        {/* Vertical Separator Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)] pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-amber-500 text-stone-950 font-bold shadow-2xl flex items-center justify-center border-2 border-stone-950">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  );
};
