import React, { useCallback, useRef, useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { MoveHorizontal, Sparkles } from 'lucide-react';

interface BeforeAfterSliderProps {
  lang: Language;
  beforeImg: string;
  afterImg: string;
  title: string;
  description: string;
  showSampleTag?: boolean;
  portrait?: boolean;
  imagePosition?: string;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  lang,
  beforeImg,
  afterImg,
  title,
  description,
  showSampleTag = true,
  portrait = false,
  imagePosition,
}) => {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[lang].beforeAfter;
  const sampleTag = TRANSLATIONS[lang].portfolio.sampleTag;

  const moveTo = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  return (
    <div className="bg-stone-950 p-6 sm:p-8 rounded-3xl border border-stone-800 shadow-2xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-400 text-xs font-bold mb-2">
            <Sparkles className="w-3 h-3" />
            <span>{t.badge}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-stone-100">{title}</h3>
          {description && <p className="text-xs sm:text-sm text-stone-400 mt-1">{description}</p>}
        </div>
        <div className="text-xs text-stone-400 bg-stone-900 px-3 py-1.5 rounded-xl border border-stone-800 flex items-center gap-2 self-start sm:self-auto">
          <MoveHorizontal className="w-4 h-4 text-amber-400" />
          <span>{t.dragHint}</span>
        </div>
      </div>

      {/* Always laid out left-to-right: BEFORE on the left, AFTER on the right. */}
      <div
        ref={containerRef}
        dir="ltr"
        className={`relative w-full rounded-2xl overflow-hidden select-none cursor-ew-resize touch-none border border-stone-800 ${portrait ? 'mx-auto max-w-[22.5rem] aspect-[9/16]' : 'aspect-[16/10] sm:aspect-[16/9]'}`}
        onPointerDown={(e) => {
          setDragging(true);
          moveTo(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
        onPointerMove={(e) => dragging && moveTo(e.clientX)}
      >
        <img
          src={afterImg}
          alt={`${title} (${t.afterLabel})`}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ objectPosition: imagePosition }}
          referrerPolicy="no-referrer"
        />
        <img
          src={beforeImg}
          alt={`${title} (${t.beforeLabel})`}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)`, objectPosition: imagePosition }}
          referrerPolicy="no-referrer"
        />

        <span className="absolute top-4 left-4 bg-stone-900/90 text-stone-200 font-black text-xs px-3 py-1 rounded-full border border-stone-700">
          {t.beforeLabel}
        </span>
        <span className="absolute top-4 right-4 bg-emerald-500/90 text-stone-950 font-black text-xs px-3 py-1 rounded-full">
          {t.afterLabel}
        </span>
        {showSampleTag && (
          <span className="absolute bottom-3 right-3 bg-stone-950/80 text-stone-300 text-[10px] font-semibold px-2 py-0.5 rounded-md">
            {sampleTag}
          </span>
        )}

        <div
          className="absolute top-0 bottom-0 w-1 -ml-0.5 bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-amber-500 text-stone-950 shadow-2xl flex items-center justify-center border-2 border-stone-950">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={t.dragHint}
          className="sr-only"
        />
      </div>
    </div>
  );
};
