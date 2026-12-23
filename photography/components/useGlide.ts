'use client';

import { useEffect, useRef } from 'react';

export type Frame = {
  stage: HTMLElement;
  /** How far through the scene the page is, 0 to 1. */
  p: number;
  /** Where the pointer is, -1 to 1 from the middle, eased. */
  look: [number, number];
};

/**
 * Drives a scene that stays on screen while the page scrolls through it: the aisle on Weddings and the
 * circle on Families. `draw` gets the eased position. With reduced motion it is never called, so the
 * scene has to look right as it is first rendered.
 */
export function useGlide(draw: (f: Frame) => void) {
  const root = useRef<HTMLElement>(null);
  const latest = useRef(draw);
  useEffect(() => {
    latest.current = draw;
  }, [draw]);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const html = document.documentElement;
    const stage = el.firstElementChild as HTMLElement;
    let frame = 0;
    let p = -1;
    let look: [number, number] = [0, 0];
    let lookAt: [number, number] = [0, 0];

    const tick = () => {
      const box = el.getBoundingClientRect();
      const want = Math.min(1, Math.max(0, -box.top / (el.offsetHeight - stage.offsetHeight)));
      // Land on the first frame where the page already is, then glide.
      p = p < 0 ? want : p + (want - p) * 0.14;
      if (Math.abs(want - p) < 0.0001) p = want;
      look = [look[0] + (lookAt[0] - look[0]) * 0.08, look[1] + (lookAt[1] - look[1]) * 0.08];
      html.dataset.walk = box.bottom > 70 ? 'on' : 'off';
      latest.current({ stage, p, look });
      if (html.dataset.walk === 'off') delete html.dataset.ink;
      const still = p === want && Math.hypot(lookAt[0] - look[0], lookAt[1] - look[1]) < 0.002;
      frame = still ? 0 : requestAnimationFrame(tick);
    };
    const ask = () => {
      frame ||= requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (el.getBoundingClientRect().bottom < 0) return;
      lookAt = [(e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1];
      ask();
    };
    // Tabbing to a photo brings it to the front. Each one says how far through the scene it is.
    const onFocus = (e: FocusEvent) => {
      const on = e.target as HTMLElement;
      const at = on.closest<HTMLElement>('[data-at]')?.dataset.at;
      if (at && on.matches(':focus-visible')) window.scrollTo({ top: el.offsetTop + Number(at) * (el.offsetHeight - stage.offsetHeight) });
    };

    el.dataset.live = '';
    tick();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    if (window.matchMedia('(hover: hover)').matches) window.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('focusin', onFocus);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
      window.removeEventListener('pointermove', onMove);
      el.removeEventListener('focusin', onFocus);
      delete el.dataset.live;
      delete html.dataset.walk;
      delete html.dataset.ink;
    };
  }, []);

  return root;
}
