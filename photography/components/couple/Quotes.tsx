'use client';

import { useEffect, useRef, useState } from 'react';
import type { Quote } from '@/lib/praise';

const STAY = 7000;

/** Reviews that slide by one at a time. They wait while someone is reading, and stop for good once an arrow or a swipe is used. */
export default function Quotes({ quotes, hold }: { quotes: Quote[]; hold: boolean }) {
  const [{ at, was, way }, set] = useState<{ at: number; was: number | null; way: 1 | -1 }>({ at: 0, was: null, way: 1 });
  const [mine, setMine] = useState(false);
  const [reading, setReading] = useState(false);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const from = useRef<[number, number] | null>(null);
  const move = (by: 1 | -1) => set((s) => ({ at: (s.at + by + quotes.length) % quotes.length, was: s.at, way: by }));
  const turn = (by: 1 | -1) => {
    setMine(true);
    move(by);
  };

  useEffect(() => {
    if (!box.current) return;
    const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.6 });
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  const going = seen && !mine && !reading && !hold;
  useEffect(() => {
    if (!going || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      if (!document.hidden) move(1);
    }, STAY);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [going]);

  return (
    <div
      className="praise-lines"
      ref={box}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setReading(true)}
      onPointerLeave={() => setReading(false)}
      onFocus={() => setReading(true)}
      onBlur={() => setReading(false)}
      onTouchStart={(e) => {
        from.current = [e.touches[0].clientX, e.touches[0].clientY];
      }}
      onTouchEnd={(e) => {
        if (!from.current) return;
        const x = e.changedTouches[0].clientX - from.current[0];
        const y = e.changedTouches[0].clientY - from.current[1];
        from.current = null;
        if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.5) turn(x < 0 ? 1 : -1);
      }}
    >
      <div className="praise-slides" aria-live={mine ? 'polite' : 'off'} style={{ '--way': way } as React.CSSProperties}>
        {quotes.map((q, i) => (
          <blockquote key={q.text} data-is={i === at ? (was === null ? 'first' : 'on') : i === was ? 'gone' : undefined}>
            <p>“{q.text}”</p>
            <cite>{q.who}</cite>
          </blockquote>
        ))}
      </div>
      <div className="praise-turn">
        <button type="button" aria-label="Previous review" onClick={() => turn(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 4l-8 8 8 8" />
          </svg>
        </button>
        <span>
          {at + 1} of {quotes.length}
        </span>
        <button type="button" aria-label="Next review" onClick={() => turn(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 4l8 8-8 8" />
          </svg>
        </button>
      </div>
    </div>
  );
}
