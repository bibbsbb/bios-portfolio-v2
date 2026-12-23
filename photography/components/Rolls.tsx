'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import Kern from '@/components/Kern';
import Lightbox, { type Shot } from '@/components/Lightbox';
import { useGlide } from '@/components/useGlide';
import { photoUrl, type Photo } from '@/lib/site';

/**
 * `own`: the scan shows its own film edge, so no frame number is printed on it.
 * `pick`: circled in red. `wide`: left off phones, where a sheet holds fewer frames.
 */
export type Frame = Photo & { alt: string; own?: boolean; pick?: boolean; wide?: boolean };
export type Roll = { id: string; name: string; rows: Frame[][] };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => t * t * (3 - 2 * t);
/** Each sheet rests this long, as a share of its scroll, before the next one slides in. */
const REST = 0.42;
/** A loop drawn by hand that overshoots where it began, for a frame `r` times as wide as it is tall. */
const loop = (r: number) =>
  [[58, 4], [26, 0, 4, 18, 3, 50], [2, 82, 24, 98, 51, 97], [80, 96, 97, 76, 97, 48], [97, 18, 76, 5, 38, 8]]
    .map((p, i) => (i ? 'C' : 'M') + p.map((v, k) => (k % 2 ? v : +(v * r).toFixed(1))).join(' '))
    .join('');

/** The Film page: contact sheets that slide sideways, one per screen, as you scroll down. Without motion they are swiped by hand. */
export default function Rolls({ cover, rolls, children }: { cover: Frame; rolls: Roll[]; children: React.ReactNode }) {
  const [open, setOpen] = useState<number | null>(null);
  const [ready, setReady] = useState(false);
  const shots = useMemo<Shot[]>(() => rolls.flatMap((r) => r.rows.flat()), [rolls]);

  // The sheets further along wait until the first ones are in.
  useEffect(() => {
    const on = () => setReady(true);
    if (document.readyState === 'complete') on();
    else window.addEventListener('load', on);
    return () => window.removeEventListener('load', on);
  }, []);

  const root = useGlide(({ stage, p }) => {
    const x = p * rolls.length;
    const i = Math.min(rolls.length - 1, Math.floor(x));
    const at = i + ease(clamp((x - i - REST / 2) / (1 - REST)));
    stage.style.setProperty('--at', at.toFixed(4));
    stage.querySelectorAll<HTMLElement>('.slide').forEach((s, k) => {
      s.style.setProperty('--off', Math.max(-1, Math.min(1, k - at)).toFixed(4));
      s.toggleAttribute('data-on', Math.abs(k - at) < 0.35);
    });
    document.documentElement.dataset.ink = 'light';
  });

  // A link to one sheet, such as /film/#studio.
  useEffect(() => {
    const go = () => {
      const k = rolls.findIndex((r) => r.id === window.location.hash.slice(1));
      const el = root.current;
      if (k < 0 || !el || el.dataset.live === undefined) return;
      window.scrollTo({ top: el.offsetTop + ((k + 1) / rolls.length) * (el.offsetHeight - window.innerHeight), behavior: 'instant' });
    };
    const later = setTimeout(go, 60);
    window.addEventListener('hashchange', go);
    return () => {
      clearTimeout(later);
      window.removeEventListener('hashchange', go);
    };
  }, [rolls, root]);

  return (
    <section ref={root} className="rolls" aria-label="Film contact sheets" style={{ '--n': rolls.length } as React.CSSProperties}>
      <div className="rolls-stage">
        <div className="reel">
          <div className="slide slide-cover">
            <Image className="cover-frame" src={photoUrl(cover)} alt={cover.alt} width={cover.w} height={cover.h} sizes="(max-aspect-ratio: 4 / 5) 100vw, 75vw" quality={82} loading="eager" fetchPriority="high" />
            <p className="film-word" aria-hidden="true">
              <Kern>Film</Kern>
            </p>
            <div className="scene-ask">{children}</div>
          </div>
          {rolls.map((roll, r) => {
            let n = rolls.slice(0, r).reduce((sum, x) => sum + x.rows.flat().length, 0);
            const sum = Math.max(...roll.rows.map((row) => row.reduce((w, f) => w + f.w / f.h, 0)));
            return (
              <div key={roll.id} id={roll.id} className="slide" style={{ '--sum': sum } as React.CSSProperties}>
                <h2>{roll.name}</h2>
                <div className="contact-sheet">
                  {roll.rows.map((row, k) => (
                    <div key={k} className="film-strip">
                      {row.map((f) => {
                        const at = n++;
                        return (
                          <button
                            key={f.src}
                            type="button"
                            className="neg"
                            data-at={((r + 1) / rolls.length).toFixed(3)}
                            data-no={f.own ? undefined : ''}
                            data-wide={f.wide ? '' : undefined}
                            onClick={() => setOpen(at)}
                            style={{ '--r': f.w / f.h } as React.CSSProperties}
                          >
                            <Image src={photoUrl(f)} alt={f.alt} width={f.w} height={f.h} sizes="(max-aspect-ratio: 4 / 5) 60vw, 32vw" loading={ready || r === 0 ? 'eager' : 'lazy'} fetchPriority="low" />
                            {f.pick && (
                              <svg className="wax" viewBox={`0 0 ${(100 * f.w) / f.h} 100`} aria-hidden="true">
                                <path pathLength="1" d={loop(f.w / f.h)} />
                              </svg>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {open !== null && <Lightbox shots={shots} at={open} onMove={setOpen} onClose={() => setOpen(null)} />}
    </section>
  );
}
