'use client';

import { Children, useEffect, useRef } from 'react';

/**
 * A page of full-screen slides, used for Weddings and Families. Every slide is one screen of scroll, so without
 * JavaScript, or with motion turned off, it is simply a page of full-screen pictures.
 * Otherwise the slides stack on one stage. Each one gets two numbers, --in as it arrives
 * and --out as the next one covers it, and site.css decides what they do.
 * A wheel, a trackpad and the keyboard move one slide at a time. Touch uses scroll snapping.
 */
const TIME = 1050;
const ease = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
const clamp = (v: number) => Math.min(1, Math.max(0, v));

export default function Deck({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const count = Children.count(children);

  useEffect(() => {
    const el = root.current;
    const foot = document.querySelector<HTMLElement>('.foot');
    if (!el || !foot) return;
    const html = document.documentElement;
    const stage = el.firstElementChild as HTMLElement;
    const slides = [...stage.querySelectorAll<HTMLElement>('.slide')];
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const last = slides.length;

    if (!calm) el.dataset.live = '';
    if (!calm && touch) html.dataset.snap = '';

    let step = 1;
    let footTop = 0;
    const measure = () => {
      step = (el.lastElementChild as HTMLElement).offsetTop / (last - 1);
      footTop = Math.min(foot.getBoundingClientRect().top + window.scrollY, html.scrollHeight - window.innerHeight);
    };
    /** Where slide i sits in the page. One past the last slide is the footer. */
    const stop = (i: number) => (i >= last ? footTop : i * step);

    let now = -1;
    const paint = (y: number) => {
      const pos = y / step;
      const at = y > (stop(last - 1) + footTop) / 2 ? last : Math.min(last - 1, Math.round(pos));
      slides.forEach((slide, i) => {
        slide.style.setProperty('--in', (i ? clamp(pos - i + 1) : 1).toFixed(4));
        slide.style.setProperty('--out', clamp(pos - i).toFixed(4));
        slide.toggleAttribute('data-far', Math.abs(pos - i) > 2.4);
        slide.toggleAttribute('data-now', i === at);
        slide.toggleAttribute('data-past', pos - i >= 1);
      });
      now = at;
      html.dataset.deck = 'on';
      html.dataset.ink = at === last ? 'invert' : (slides[at].dataset.ink ?? 'dark');
    };

    let moving = 0;
    let settle = 0;
    const halt = () => {
      cancelAnimationFrame(moving);
      moving = 0;
    };
    const go = (to: number, time = TIME) => {
      halt();
      const target = stop(Math.min(last, Math.max(0, to)));
      const from = window.scrollY;
      if (Math.abs(target - from) < 1) return;
      let start = 0;
      const tick = (t: number) => {
        start ||= t;
        const k = Math.min(1, (t - start) / time);
        const y = from + (target - from) * ease(k);
        window.scrollTo(0, y);
        paint(y);
        moving = k < 1 ? requestAnimationFrame(tick) : 0;
      };
      moving = requestAnimationFrame(tick);
    };
    const busy = () => html.style.overflow === 'hidden';
    const inChat = (e: Event) => !!(e.target as HTMLElement).closest?.('.chat-panel');
    /** The footer can be taller than the screen. Inside it the page scrolls as usual. */
    const free = (down: boolean) => window.scrollY > footTop + 2 || (down && window.scrollY > footTop - 2);

    // One push is one slide. The long tail of a trackpad swipe must not count as another push.
    let armed = true;
    let pushed = 0;
    let before = 0;
    let size = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || busy() || inChat(e) || !e.deltaY || free(e.deltaY > 0)) return;
      e.preventDefault();
      const force = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 32 : 1);
      const fresh = e.timeStamp - before > 150 || (!moving && (force > size + 14 || (force >= 100 && force === size)));
      before = e.timeStamp;
      size = force;
      if (fresh) {
        armed = true;
        pushed = 0;
      }
      if (moving || !armed) return;
      pushed += Math.sign(e.deltaY) * force;
      if (Math.abs(pushed) < 12) return;
      armed = false;
      go(now + Math.sign(pushed));
      pushed = 0;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || busy() || inChat(e)) return;
      const on = e.target as HTMLElement;
      if (on.closest('input, textarea, select') || (e.key === ' ' && on.closest('a, button'))) return;
      const way = ['ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !e.shiftKey) ? 1 : ['ArrowUp', 'PageUp', ' '].includes(e.key) ? -1 : 0;
      if (way && !free(way > 0)) {
        e.preventDefault();
        if (!moving) go(now + way);
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        go(e.key === 'Home' ? 0 : last);
      }
    };
    const onScroll = () => {
      if (moving) return;
      paint(window.scrollY);
      clearTimeout(settle);
      // After dragging the scrollbar, finish on a whole slide.
      if (!touch) settle = window.setTimeout(() => !moving && !busy() && !free(false) && go(now, 500), 220);
    };
    const onFocus = (e: FocusEvent) => {
      const i = slides.findIndex((s) => s.contains(e.target as Node));
      if (i >= 0 && i !== now && (e.target as HTMLElement).matches(':focus-visible')) go(i, 600);
    };
    let width = window.innerWidth;
    let height = window.innerHeight;
    const onResize = () => {
      const stay = now;
      measure();
      // A phone hiding its address bar is not a new shape. Anything else keeps you on your slide.
      const turned = window.innerWidth !== width || (!touch && window.innerHeight !== height);
      width = window.innerWidth;
      height = window.innerHeight;
      if (turned && !calm) {
        halt();
        window.scrollTo(0, stop(stay));
      }
      paint(window.scrollY);
    };

    measure();
    paint(window.scrollY);
    window.addEventListener('resize', onResize);
    if (calm) {
      const plain = () => paint(window.scrollY);
      window.addEventListener('scroll', plain, { passive: true });
      return () => {
        window.removeEventListener('scroll', plain);
        window.removeEventListener('resize', onResize);
        delete html.dataset.deck;
        delete html.dataset.ink;
      };
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', halt, { passive: true });
    el.addEventListener('focusin', onFocus);
    return () => {
      halt();
      clearTimeout(settle);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', halt);
      el.removeEventListener('focusin', onFocus);
      delete html.dataset.deck;
      delete html.dataset.ink;
      delete html.dataset.snap;
    };
  }, []);

  return (
    <div ref={root} className="deck" style={{ '--n': count } as React.CSSProperties}>
      <div className="deck-stage">{children}</div>
      {Array.from({ length: count }, (_, i) => (
        <i key={i} className="deck-stop" style={{ '--i': i } as React.CSSProperties} />
      ))}
    </div>
  );
}
