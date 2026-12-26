'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Kern from '@/components/Kern';
import Lightbox, { type Shot } from '@/components/Lightbox';
import Linked from '@/components/Linked';
import { useGlide } from '@/components/useGlide';
import type { DeckPlan, DeckSlide, Shown } from '@/lib/decks';
import { photoUrl } from '@/lib/site';

type Words = { text: string; links: [string, string][] };

/** The same test as in site.css. Without both, the slides are an ordinary page, one under the other. */
const LIVE = '(prefers-reduced-motion: no-preference) and (scripting: enabled)';
const UPRIGHT = '(max-aspect-ratio: 4 / 5)';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sentences = (text: string) => text.match(/[^.]+\./g)!.map((l) => l.trim());
const ease = (t: number) => t * t * (3 - 2 * t);
/** How many places a slide rests at. */
const rests = (s: DeckSlide) => (s.kind === 'flip' ? 4 : ['tuck', 'gates', 'reel'].includes(s.kind) ? 2 : ['strip', 'stack', 'frames'].includes(s.kind) ? s.photos.length : 1);
/** The place in a slide where a photo shows. */
const shows = (s: DeckSlide, k: number) => (s.kind === 'gates' ? (k ? 0 : 1) : s.kind === 'flip' ? (3 * k) / (s.photos.length - 1) : ['strip', 'stack', 'frames'].includes(s.kind) ? k : 0);
/** "40% 60%" as two numbers from 0 to 1, for photos that show only a part. */
const spot = (name: string, at = '50% 50%') => {
  const [x, y] = at.split(' ').map((v) => parseFloat(v) / 100);
  return { [`--${name}x`]: x, [`--${name}y`]: y };
};
/** Room a phone needs for the words, in pixels: the heading, the lines of text, and the controls under them. */
const need = (heading: string, text: string) => 150 + Math.ceil(heading.length / 20) * 40 + Math.ceil(text.length / 38) * 25;
/** Where the slide underneath drifts as this one arrives. */
const DRIFT = { below: '0,-1', right: '-1,0', left: '1,0', middle: '0,0', sides: '0,0' };
const SIZES: Partial<Record<DeckSlide['kind'], string>> = {
  strip: `${UPRIGHT} 80vw, 90vh`,
  stack: `${UPRIGHT} 100vw, 100vw`,
  pair: `${UPRIGHT} 100vw, 50vw`,
  trio: `${UPRIGHT} 100vw, 60vw`,
};

/** The typeface leaves a gap after a capital V or W; the stylesheet closes it. */
const close = (name: string) => name.split(/([VW])(?=[a-z])/).map((part, i) => (i % 2 ? <i key={i}>{part}</i> : part))

/**
 * A story as slides that fill the screen. Scrolling moves through them, and so do a sideways swipe, the arrow keys,
 * the two arrows and the list of chapters. When you stop between two slides it goes on to the nearest one.
 */
export default function Deck({ plan, shots, words }: { plan: DeckPlan; shots: Shot[]; words: Record<string, Words> }) {
  const { slides } = plan;
  const [open, setOpen] = useState<number | null>(null);
  const [on, setOn] = useState(0);
  const starts = useMemo(() => slides.map((_, i) => slides.slice(0, i).reduce((n, s) => n + rests(s), 0)), [slides]);
  const last = starts[slides.length - 1] + rests(slides[slides.length - 1]) - 1;
  const seen = useRef(-1);

  const stops = useRef<Record<string, number[]>>({});
  /** How far a strip has moved: each rest puts one photo in the middle, without leaving a gap at either end. */
  const along = (i: number, el: HTMLElement, q: number) => {
    const wide = window.innerWidth;
    const xs = (stops.current[`${i} ${wide} ${window.innerHeight}`] ??= (() => {
      const track = el.querySelector<HTMLElement>('.leaf-photos')!;
      const all = [...track.querySelectorAll<HTMLElement>('.ph')];
      const end = Math.min(0, wide - track.offsetWidth);
      const mid = all.map((ph) => clamp(wide / 2 - ph.offsetLeft - ph.offsetWidth / 2, end, 0));
      // Upright photos, several to a screen: the second would rest where the first did. Even steps instead.
      return mid[1] === mid[0] && all.every((ph) => !('part' in ph.dataset) && ph.offsetWidth < ph.offsetHeight) ? mid.map((_, n) => (end * n) / (mid.length - 1)) : mid;
    })());
    const k = Math.floor(q);
    return xs[k] + ((xs[k + 1] ?? xs[k]) - xs[k]) * ease(q - k);
  };

  const root = useGlide(({ stage, p, look }) => {
    const t = p * last;
    const upright = window.matchMedia(UPRIGHT).matches;
    const come = (i: number) => (i === 0 ? 1 : i >= slides.length ? 0 : ease(clamp(t - starts[i] + 1)));
    stage.style.setProperty('--look', look[0].toFixed(3));
    stage.querySelectorAll<HTMLElement>(':scope > .leaf').forEach((el, i) => {
      const s = slides[i];
      const n = rests(s);
      const near = t > starts[i] - 2.2 && t < starts[i] + n + 0.6;
      el.toggleAttribute('data-near', near);
      // Every slide, even far ones: a long jump can pass one by in a single frame and would leave it lying on top.
      const e = come(i);
      el.style.setProperty('--e', e.toFixed(4));
      el.style.setProperty('--x', come(i + 1).toFixed(4));
      if (!near) return;
      if (!el.dataset.loaded) {
        el.dataset.loaded = '';
        // They may be waiting off the side of the screen, where a lazy photo never starts.
        for (const img of el.querySelectorAll('img')) {
          img.loading = 'eager';
          // Stop-motion needs every frame ready, or a quick scroll shows gaps.
          if (s.kind === 'flip') img.decode().catch(() => {});
        }
      }
      const q = clamp(t - starts[i], 0, n - 1);
      el.style.setProperty('--q', (s.kind === 'tuck' || s.kind === 'gates' ? ease(q) : n > 1 ? q / (n - 1) : 0).toFixed(4));
      el.style.setProperty('--w', (s.kind === 'tuck' ? clamp((q - 0.45) / 0.55) : clamp((e - 0.5) / 0.5)).toFixed(4));
      if (s.kind === 'stack' || s.kind === 'frames') {
        el.querySelectorAll<HTMLElement>('[data-k]').forEach((ph, k) => {
          ph.style.setProperty('--k', (k ? ease(clamp(q - k + 1)) : 1).toFixed(4));
          ph.style.setProperty('--u', (k < n - 1 ? ease(clamp(q - k)) : 0).toFixed(4));
        });
      }
      if (s.kind === 'reel') {
        const now = Math.round(q * (s.photos.length - 1));
        el.querySelectorAll<HTMLElement>('[data-k]').forEach((ph, k) => ph.toggleAttribute('data-on', k === now));
      }
      if (s.kind === 'flip') {
        const now = Math.round((q / (n - 1)) * (s.photos.length - 1));
        el.querySelectorAll<HTMLElement>('[data-k]').forEach((ph, k) => ph.toggleAttribute('data-on', k === now));
        el.querySelectorAll<HTMLElement>('.leaf-sheet span').forEach((cell, k) => (cell.dataset.is = k < now ? 'was' : k === now ? 'now' : ''));
      }
      if (s.kind === 'strip') el.style.setProperty('--shift', `${along(i, el, q).toFixed(1)}px`);
      if (s.lines) {
        const line = s.lines[Math.round(q)];
        el.querySelectorAll<HTMLElement>('[data-line]').forEach((l, k) => l.toggleAttribute('data-on', k === line));
      }
    });
    // The menu belongs to whichever slide is under the top of the screen.
    let top = 0;
    slides.forEach((s, i) => {
      if (come(i) > (s.from === 'right' || s.from === 'left' ? 0.5 : 0.94)) top = i;
    });
    const { light, black, kind } = slides[top];
    const plain = kind === 'pair' || (kind === 'stack' && !black) || kind === 'end' || (kind === 'tuck' && !black && t > starts[top] + 0.5);
    document.documentElement.dataset.ink = plain ? 'page' : light === 'always' || (light === 'wide' && !upright) ? 'light' : 'dark';
    const now = Math.round(t);
    if (now !== seen.current) {
      seen.current = now;
      setOn(now);
    }
  });

  /** The slide last rested on, and the one it is on its way to. */
  const rested = useRef(0);
  const goal = useRef<number | null>(null);
  const moving = useRef(0);
  const stop = useCallback(() => {
    cancelAnimationFrame(moving.current);
    goal.current = null;
  }, []);

  const go = useCallback(
    (want: number) => {
      const el = root.current;
      if (!el) return;
      stop();
      const to = clamp(want, 0, last);
      const range = el.offsetHeight - (el.firstElementChild as HTMLElement).offsetHeight;
      const start = window.scrollY;
      const by = el.getBoundingClientRect().top + start + (to / last) * range - start;
      const from = performance.now();
      // A long way is quicker in one go. The slides still glide past.
      const time = Math.abs(to - seen.current) > 2 ? 0 : 820;
      goal.current = to;
      const step = (now: number) => {
        const k = time ? clamp((now - from) / time) : 1;
        window.scrollTo({ top: start + by * ((1 - Math.cos(Math.PI * k)) / 2), behavior: 'instant' });
        if (k < 1) moving.current = requestAnimationFrame(step);
        else {
          goal.current = null;
          rested.current = to;
        }
      };
      moving.current = requestAnimationFrame(step);
    },
    [last, root, stop],
  );
  /** One on or one back, counted from where it is already heading. */
  const turn = useCallback((by: number) => go((goal.current ?? seen.current) + by), [go]);

  useEffect(() => {
    const el = root.current;
    if (!el || !window.matchMedia(LIVE).matches) return;
    let timer = 0;
    let touching = false;
    let from: [number, number] | null = null;
    const where = () => {
      const box = el.getBoundingClientRect();
      const range = box.height - (el.firstElementChild as HTMLElement).offsetHeight;
      return { t: (-box.top / range) * last, inside: box.top <= 1 && -box.top <= range + 1 };
    };
    const settle = () => {
      const { t, inside } = where();
      if (touching || goal.current !== null || !inside || document.querySelector('dialog[open]')) return;
      const off = t - Math.round(t);
      if (Math.abs(off) < 0.015) {
        rested.current = Math.round(t);
        return;
      }
      // A small push is enough to turn the page.
      go(t > rested.current ? Math.ceil(t - 0.07) : Math.floor(t + 0.07));
    };
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 140);
    };
    const onKey = (e: KeyboardEvent) => {
      const { t, inside } = where();
      if (!inside || e.altKey || e.metaKey || e.ctrlKey || document.querySelector('dialog[open], .bar[data-open="true"], .chat[data-open="true"]')) return;
      if ((e.target as HTMLElement).closest('input, textarea, select') || (e.key === ' ' && (e.target as HTMLElement).closest('button, a'))) return;
      const by = ['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey) ? 1 : ['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key) || e.key === ' ' ? -1 : 0;
      const to = (goal.current ?? Math.round(t)) + by;
      if (!by || to < 0 || to > last) return;
      e.preventDefault();
      go(to);
    };
    const onStart = (e: TouchEvent) => {
      stop();
      touching = true;
      from = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
    };
    const onEnd = (e: TouchEvent) => {
      touching = e.touches.length > 0;
      const end = e.changedTouches[0];
      const [dx, dy] = from ? [end.clientX - from[0], end.clientY - from[1]] : [0, 0];
      from = null;
      const { t, inside } = where();
      if (inside && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5 && !document.querySelector('dialog[open]')) {
        go(Math.round(t) + (dx < 0 ? 1 : -1));
      } else onScroll();
    };
    const onCancel = () => {
      touching = false;
      from = null;
      onScroll();
    };
    rested.current = Math.round(where().t);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('keydown', onKey);
    el.addEventListener('touchstart', onStart, { passive: true });
    el.addEventListener('touchend', onEnd, { passive: true });
    el.addEventListener('touchcancel', onCancel, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      stop();
      window.removeEventListener('wheel', stop);
      window.removeEventListener('keydown', onKey);
      el.removeEventListener('touchstart', onStart);
      el.removeEventListener('touchend', onEnd);
      el.removeEventListener('touchcancel', onCancel);
    };
  }, [go, last, root, stop]);

  const photo = (s: DeckSlide, i: number, { n, at, tall, short, rise, part }: Shown, k: number, all: Shown[]) => {
    const shot = shots[n];
    const first = i === 0;
    // Another part of the photo before it. Said and tabbed to once.
    const again = all.findIndex((o) => o.n === n) < k;
    const [x0, y0, x1, y1] = part ?? [0, 0, 1, 1];
    const cut = part && { '--px': x0, '--py': y0, '--pw': x1 - x0, '--ph': y1 - y0, ...spot('a', at), ...spot('t', tall ?? at), ...spot('s', short ?? at) };
    return (
      <button
        key={k}
        type="button"
        className="ph"
        data-k={k}
        data-on={k === 0 ? '' : undefined}
        data-part={part ? '' : undefined}
        data-at={((starts[i] + shows(s, k)) / last).toFixed(4)}
        aria-hidden={again || undefined}
        tabIndex={again ? -1 : undefined}
        onClick={() => setOpen(n)}
        style={{ '--r': (shot.w * (x1 - x0)) / (shot.h * (y1 - y0)), '--at': at, '--tall': tall ?? at, '--short': short, '--rise': rise, ...cut } as React.CSSProperties}
      >
        <Image
          src={photoUrl(shot)}
          alt={shot.alt}
          width={shot.w}
          height={shot.h}
          sizes={part ? `${UPRIGHT} 200vw, 100vw` : (SIZES[s.kind] ?? `${UPRIGHT} 150vh, 100vw`)}
          quality={82}
          priority={first}
          draggable={false}
        />
      </button>
    );
  };

  const saying = (s: DeckSlide): Words | undefined => {
    const all = s.words ? words[s.words] : undefined;
    return all && s.say ? { ...all, text: sentences(all.text).filter((_, k) => s.say!.includes(k)).join(' ') } : all;
  };

  const text = (s: DeckSlide) => {
    const said = s.kind === 'end' ? undefined : saying(s);
    if (!said) return null;
    return (
      <div className="leaf-words">
        <h2>
          <span>
            <Kern>{s.heading ?? s.words!}</Kern>
          </span>
        </h2>
        {s.lines ? (
          <div className="leaf-lines">
            {sentences(said.text).map((l, k) => (
              <p key={l} data-line data-on={k === 0 ? '' : undefined}>
                {l}
              </p>
            ))}
          </div>
        ) : (
          <Linked>{[said.text, said.links]}</Linked>
        )}
      </div>
    );
  };

  const chapters = slides.flatMap((s, i) => (s.chapter ? [{ name: s.chapter, at: starts[i] }] : []));
  const chapter = chapters.findLastIndex((c) => c.at <= on);

  const here = starts.findLastIndex((n) => n <= on);
  const { kind, black, flip, pale, low, words: worded } = slides[here];
  const moved = kind === 'tuck' && on > starts[here];
  /** What the chapter marks lie on: down the side on a wide screen, along the foot on a phone. */
  const side = !black && (pale || kind === 'trio' || (kind === 'stack' && flip)) ? 'white' : undefined;
  const foot = !black && (moved || pale || (low && kind !== 'cover') || !(['cover', 'full', 'halves', 'tuck', 'gates'].includes(kind) || (kind === 'frames' && !worded))) ? 'white' : undefined;

  return (
    <section ref={root} className="deck" aria-label={`${plan.names.join(plan.venue ? ' ' : ' and ')}, slide by slide`} style={{ '--rests': last } as React.CSSProperties}>
      <div className="deck-stage" data-side={side} data-foot={foot}>
        {slides.map((s, i) => {
          const all = saying(s)?.text;
          // Where one sentence shows at a time, the longest sets the room. The last slide has a button too.
          const longest = s.lines && all ? sentences(all).reduce((a, b) => (b.length > a.length ? b : a)) : all;
          const room = longest && need(s.heading ?? s.words!, longest) + (s.kind === 'end' ? 110 : 0);
          const [dx, dy] = DRIFT[slides[i + 1]?.from ?? 'middle'].split(',');
          return (
            <div
              key={i}
              className={`leaf leaf-${s.kind}`}
              data-from={s.from}
              data-flip={s.flip || undefined}
              data-black={s.black || undefined}
              data-light={s.light}
              data-low={s.low || undefined}
              data-near={i < 2 ? '' : undefined}
              style={{ '--e': i ? 0 : 1, '--dx': dx, '--dy': dy, '--need': room && `${room}px` } as React.CSSProperties}
            >
              <div className="leaf-in">
                {s.kind === 'cover' && (
                  <>
                    <h1 data-one={(plan.venue && plan.names.length === 1) || undefined} data-solo={(!plan.venue && plan.names.length === 1) || undefined} data-long={plan.names.some((n) => n && n.length > 8) || undefined}>
                      <span>{close(plan.names[0])}</span> {!plan.venue && plan.names[1] && <span className="hush">and</span>} {plan.names[1] && <span>{close(plan.names[1])}</span>}
                    </h1>
                    <p className="cover-line">
                      {plan.line}{' '}
                      <a href="#photos">See all {shots.length} photos</a>
                    </p>
                  </>
                )}
                {text(s)}
                {s.kind === 'end' && (
                  <div className="leaf-words">
                    <h2>
                      <span>{plan.closing}</span>
                    </h2>
                    {s.words && <p>{words[s.words].text}</p>}
                    <p>
                      <Link className="button" href={plan.ask?.[1] ?? '/contact/#wedding'}>
                        {plan.ask?.[0] ?? 'Ask about your date'}{' '}
                      </Link>
                      <a href="#photos">See all {shots.length} photos</a>
                    </p>
                  </div>
                )}
                <div className="leaf-photos">{s.photos.map((p, k, all) => photo(s, i, p, k, all))}</div>
                {s.kind === 'flip' && (
                  <div className="leaf-sheet" aria-hidden="true">
                    {s.photos.map(({ n }, k) => (
                      <span key={n} data-is={k ? '' : 'now'}>
                        <Image src={photoUrl(shots[n])} alt="" width={shots[n].w} height={shots[n].h} sizes="130px" draggable={false} />
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <nav className="deck-marks" aria-label="Chapters">
          {chapters.map((c, i) => (
            <button key={c.name} type="button" onClick={() => go(c.at)} aria-current={i === chapter ? 'step' : undefined} data-past={i <= chapter || undefined} aria-label={c.name}>
              <span>{`${c.name} `}</span>
            </button>
          ))}
        </nav>
        <div className="deck-go">
          {([['Back', -1, 'M9 1 2 8l7 7'], ['Next', 1, 'M2 1l7 7-7 7']] as const).map(([name, by, d]) => (
            <button key={name} type="button" aria-label={name} disabled={on + by < 0 || on + by > last} onClick={() => turn(by)}>
              <svg viewBox="0 0 11 16" width="11" height="16" aria-hidden="true">
                <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          ))}
        </div>
      </div>
      {open !== null && <Lightbox shots={shots} at={open} onMove={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
