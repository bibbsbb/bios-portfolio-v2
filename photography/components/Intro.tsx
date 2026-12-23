'use client';

import { useEffect } from 'react';
import { LETTERS } from '@/components/Mark';

/**
 * The letters of the icon rise on black, then the camera goes through them onto the cover.
 * The black has the letters cut out of it; white letters lie in the holes until the camera moves.
 * All of the motion is in site.css, so it needs no scripts to run or to finish.
 */
export default function Intro() {
  useEffect(() => {
    const { dataset } = document.documentElement;
    if (!dataset.intro) return;
    const done = () => delete dataset.intro;
    const skip = () => {
      if (dataset.intro !== 'on') return;
      dataset.intro = 'skip';
      window.clearTimeout(timer);
      timer = window.setTimeout(done, 400);
    };
    let timer = window.setTimeout(done, 3200);
    const asks = ['wheel', 'touchmove', 'pointerdown', 'keydown'] as const;
    asks.forEach((name) => window.addEventListener(name, skip, { passive: true }));
    return () => {
      window.clearTimeout(timer);
      asks.forEach((name) => window.removeEventListener(name, skip));
      done();
    };
  }, []);

  return (
    <div className="intro" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <path className="intro-black" fillRule="evenodd" d={`M-9000 -9000H9000V9000H-9000Z${LETTERS}`} />
        <path className="intro-white" fillRule="evenodd" d={LETTERS} />
      </svg>
    </div>
  );
}
