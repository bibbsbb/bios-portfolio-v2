'use client';

import { useEffect, useRef } from 'react';

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * Gives each spread inside it two numbers while you scroll: --in as it arrives (0 to 1) and --by as it
 * passes the middle of the screen (-1 to 1). A full screen one also gets --hold, how far through its stay it is. site.css decides what they do.
 */
export default function Moving({ on = true, children }: { on?: boolean; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!on || !el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const spreads = [...el.querySelectorAll<HTMLElement>('.sheet')];
    let frame = 0;
    const draw = () => {
      frame = 0;
      const h = window.innerHeight;
      const boxes = spreads.map((s) => s.getBoundingClientRect());
      boxes.forEach((b, i) => {
        if (b.bottom < -h || b.top > h * 2) return;
        const come = clamp((h - b.top) / (Math.min(b.height, h) * 0.8), 0, 1);
        spreads[i].style.setProperty('--in', (1 - (1 - come) ** 2).toFixed(4));
        spreads[i].style.setProperty('--by', clamp((b.top + b.height / 2 - h / 2) / ((h + b.height) / 2), -1, 1).toFixed(4));
        if (spreads[i].classList.contains('sheet-full')) spreads[i].style.setProperty('--hold', clamp(-b.top / (b.height - h), 0, 1).toFixed(4));
      });
    };
    const ask = () => {
      frame ||= requestAnimationFrame(draw);
    };
    draw();
    el.dataset.live = '';
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
      delete el.dataset.live;
    };
  }, [on]);
  return (
    <div ref={root} className="sheets">
      {children}
    </div>
  );
}
