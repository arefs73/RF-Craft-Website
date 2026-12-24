import React, { useEffect, useRef, useState } from 'react';

const INTERACTIVE = 'a, button, input, select, textarea, label, summary, [role="button"], [role="link"], [role="slider"], [contenteditable="true"], [tabindex]:not([tabindex="-1"]), [data-no-hammer], #before-after, [role="dialog"]';

export function HammerCursor() {
  const [impact, setImpact] = useState<{ x: number; y: number; id: number } | null>(null);
  const timers = useRef<{ strike?: number; fade?: number }>({});
  const sequence = useRef(0);

  useEffect(() => {
    const desktop = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const strike = new Image();
    const glove = new Image();
    strike.src = '/cursors/hammer-strike.svg';
    glove.src = '/cursors/glove.svg';
    const clear = () => {
      window.clearTimeout(timers.current.strike);
      window.clearTimeout(timers.current.fade);
      document.documentElement.classList.remove('rf-hammer-strike');
      setImpact(null);
    };
    const onClick = (event: MouseEvent) => {
      if (!desktop.matches || reduced.matches || event.defaultPrevented || event.button !== 0 || event.detail === 0 || !(event.target instanceof Element)) return;
      if (event.target.closest(INTERACTIVE) || !window.getSelection()?.isCollapsed) return;
      clear();
      const id = ++sequence.current;
      setImpact({ x: event.clientX, y: event.clientY, id });
      document.documentElement.classList.add('rf-hammer-strike');
      timers.current.strike = window.setTimeout(() => document.documentElement.classList.remove('rf-hammer-strike'), 120);
      timers.current.fade = window.setTimeout(() => setImpact(null), 720);
    };
    document.addEventListener('click', onClick);
    desktop.addEventListener('change', clear);
    reduced.addEventListener('change', clear);
    return () => {
      document.removeEventListener('click', onClick);
      desktop.removeEventListener('change', clear);
      reduced.removeEventListener('change', clear);
      clear();
    };
  }, []);

  if (!impact) return null;
  const cracks = 'M32 32 L26 25 27 20 21 15 M26 25 L18 26 12 22 M32 32 L39 24 46 25 53 18 M39 24 L42 15 M32 32 L41 40 39 47 45 52 M41 40 L51 39 56 45 M32 32 L24 39 24 46 15 49 M24 39 L16 36 9 40';
  return (
    <div key={impact.id} className="rf-hammer-impact" data-hammer-impact aria-hidden="true" style={{ left: impact.x, top: impact.y }}>
      <svg viewBox="0 0 64 64" fill="none">
        <defs><radialGradient id="rf-dust"><stop stopColor="#f5deb3" stopOpacity=".32" /><stop offset="1" stopColor="#f5deb3" stopOpacity="0" /></radialGradient></defs>
        <circle cx="32" cy="32" r="20" fill="url(#rf-dust)" />
        <path d={cracks} stroke="#080706" strokeOpacity=".95" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="miter" />
        <path d={cracks} transform="translate(.7 .7)" stroke="#ded2ba" strokeOpacity=".75" strokeWidth=".8" strokeLinecap="round" strokeLinejoin="miter" />
        <circle cx="32" cy="32" r="2" fill="#221b15" stroke="#e1cba5" strokeWidth=".7" />
        <path d="M17 16l2 1m33 13l2-1M28 52l1 2M8 32l2-1" stroke="#e3c28c" strokeOpacity=".65" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </div>
  );
}
