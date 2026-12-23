'use client';

import { useEffect } from 'react';
import { LETTERS } from '@/components/Mark';

/**
 * The wall is eight rows because it rolls up into eight sides. scripts/intro-wall.mjs draws it.
 * Each row hangs from the one before it, like a hinge, so the wall bends as one sheet:
 * one chain goes up from the middle and one goes down.
 */
function Chain({ rows, way }: { rows: number[]; way: 'up' | 'down' }) {
  const [i, ...rest] = rows;
  return (
    <div className={`intro-row ${way}`} style={{ '--i': i, '--in': rest.length, '--way': i % 2 ? 1 : -1 } as React.CSSProperties}>
      <i />
      {rest.length > 0 && <Chain rows={rest} way={way} />}
    </div>
  );
}

/**
 * A wall of photos fills the screen, then rolls up until it turns inside the letters of the icon.
 * The letters go white and the camera passes through them onto the cover.
 * The black has the letters cut out of it, so whatever lies behind shows only through them.
 * All of the motion is in site.css and the start is in lib/intro.ts, so it needs no React to run or to finish.
 */
export default function Intro() {
  useEffect(() => {
    const { dataset } = document.documentElement;
    if (!dataset.intro) return;
    let timer = 0;
    const done = () => delete dataset.intro;
    const skip = () => {
      if (dataset.intro !== 'on' && dataset.intro !== 'wait') return;
      dataset.intro = 'skip';
      timer = window.setTimeout(done, 400);
    };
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
      <div className="intro-photos">
        <div className="intro-roll">
          <Chain rows={[3, 2, 1, 0]} way="up" />
          <Chain rows={[4, 5, 6, 7]} way="down" />
        </div>
      </div>
      <svg viewBox="0 0 100 100">
        <path className="intro-black" fillRule="evenodd" d={`M-9000 -9000H9000V9000H-9000Z${LETTERS}`} />
        <path className="intro-white" fillRule="evenodd" d={LETTERS} />
      </svg>
    </div>
  );
}
