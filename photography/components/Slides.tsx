'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

export type Slide = { url: string; w: number; h: number; alt: string; at?: string; dark?: boolean; soft?: string };

const HOLD = 2800;
const CALM = '(prefers-reduced-motion: reduce)';
const watchCalm = (changed: () => void) => {
  const query = window.matchMedia(CALM);
  query.addEventListener('change', changed);
  return () => query.removeEventListener('change', changed);
};

/**
 * Photos that slide over each other, up and then across. A new set of photos comes in at once.
 * The first photo loads alone, over a soft copy of itself if it has one. After that only the next
 * photo is loaded ahead, and nothing moves until it is ready, while the photos are out of view, or
 * for someone who has asked for less motion.
 */
export default function Slides({ photos, stop }: { photos: Slide[]; stop?: boolean }) {
  const [{ now, was, count }, setShown] = useState<{ now: Slide; was?: Slide; count: number }>({ now: photos[0], count: 0 });
  const [ready, setReady] = useState<string[]>([]);
  const [opened, setOpened] = useState(false);
  const calm = useSyncExternalStore(watchCalm, () => window.matchMedia(CALM).matches, () => false);
  const [chosen, setChosen] = useState<boolean | null>(null);
  const playing = chosen ?? !calm;
  const box = useRef<HTMLDivElement>(null);

  const index = photos.findIndex((p) => p.url === now.url);
  const next = photos[(index + 1) % photos.length];
  const fresh = index < 0;
  const go = !stop && next.url !== now.url && ready.includes(next.url) && (fresh || playing);

  useEffect(() => {
    if (!go) return;
    let timer = 0;
    const tick = () => {
      const seen = !document.hidden && (box.current?.getBoundingClientRect().bottom ?? 0) > 0;
      if (fresh || seen) setShown((s) => ({ now: next, was: s.now, count: s.count + 1 }));
      else timer = window.setTimeout(tick, 600);
    };
    timer = window.setTimeout(tick, fresh ? 0 : HOLD);
    return () => window.clearTimeout(timer);
  }, [go, fresh, next, count]);

  const shown = [was, now, opened || fresh ? next : undefined].filter((p, i, all): p is Slide => !!p && all.findIndex((q) => q?.url === p.url) === i);

  return (
    <div className="slides" ref={box} data-dark={now.dark || undefined} data-way={count === 0 ? undefined : count % 2 ? 'up' : 'across'}>
      {shown.map((p) => (
        <span key={p.url} aria-hidden={p.url !== now.url || undefined} data-is={p.url === now.url ? 'now' : p.url === was?.url ? 'was' : undefined}>
          <Image
            src={p.url}
            alt={p.alt}
            width={p.w}
            height={p.h}
            sizes="(max-width: 900px) 100vw, 46vw"
            quality={82}
            priority={count === 0 && p.url === now.url}
            fetchPriority={count === 0 && p.url === now.url ? 'high' : undefined}
            placeholder={p.soft ? 'blur' : 'empty'}
            blurDataURL={p.soft}
            loading={count === 0 && p.url === now.url ? undefined : 'eager'}
            style={p.at ? { objectPosition: p.at } : undefined}
            onLoad={() => {
              setOpened(true);
              setReady((r) => (r.includes(p.url) ? r : [...r, p.url]));
            }}
            onError={() => setOpened(true)}
          />
        </span>
      ))}
      {photos.length > 1 && !stop && (
        <button type="button" onClick={() => setChosen(!playing)} aria-label={playing ? 'Pause the photos' : 'Play the photos'}>
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path d={playing ? 'M2 1h3v10H2zM7 1h3v10H7z' : 'M2 0.5v11L11 6z'} fill="currentColor" />
          </svg>
        </button>
      )}
    </div>
  );
}
