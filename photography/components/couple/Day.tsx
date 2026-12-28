'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useGlide } from '@/components/useGlide';
import type { Pack } from '@/lib/couples';
import { WORDS, hoursOf } from '@/lib/guide-sums';
import { photoUrl, type Photo } from '@/lib/site';

export type Moment = { at: number; clock?: string; what: string; photo: Photo; alt: string; keep: string };

const START = 12;
const END = 22;
const along = (hour: number) => `${((Math.min(hour, END) - START) / (END - START)) * 100}%`;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
export const clock = (hour: number) => (hour === 12 ? 'Noon' : `${hour - 12}:00`);

/** Scrolling moves through the day. The hours outside the chosen package lose their color. */
export default function Day({ moments, packs, pack, adds, price, onPick }: { moments: Moment[]; packs: Pack[]; pack: Pack; adds: string[]; price: string; onPick: (hours: number) => void }) {
  const [on, setOn] = useState(0);
  const last = moments.length - 1;
  const root = useGlide(({ stage, p }) => {
    // Each photo rests for a while, then gives way to the next.
    const f = p * last;
    const i = Math.min(last, Math.floor(f));
    const turn = clamp((f - i - 0.35) / 0.3);
    const shots = stage.querySelectorAll<HTMLElement>('.hour');
    shots.forEach((s, k) => {
      s.style.setProperty('--show', (k <= i ? 1 : k === i + 1 ? turn : 0).toFixed(3));
      s.style.setProperty('--far', (f - k).toFixed(3));
    });
    const now = moments[i].at + (moments[Math.min(last, i + 1)].at - moments[i].at) * turn;
    stage.style.setProperty('--now', along(now));
    setOn(turn > 0.5 ? i + 1 : i);
  });
  const hours = hoursOf(pack, adds);
  const end = pack.to + hours - pack.hours;
  const covered = (m: Moment) => m.at >= pack.from && m.at < end;
  const here = moments[on];
  const needs = packs.find((p) => here.at >= p.from && here.at < p.to);

  return (
    <section ref={root} className="day" style={{ '--n': moments.length } as React.CSSProperties} aria-label="Your day, hour by hour">
      <div className="day-stage">
        {moments.map((m, i) => (
          <figure key={m.what} className="hour" data-out={!covered(m) || undefined} style={{ '--show': i ? 0 : 1 } as React.CSSProperties}>
            <Image src={photoUrl(m.photo)} alt={m.alt} width={m.photo.w} height={m.photo.h} sizes="(max-aspect-ratio: 4 / 5) 150vh, 100vw" quality={82} loading={i < 2 ? 'eager' : 'lazy'} style={{ objectPosition: m.keep }} />
            <figcaption>
              <b>{m.clock ?? clock(m.at)}</b> {m.what}
            </figcaption>
          </figure>
        ))}
        <div className="day-words" aria-hidden="true">
          <p className="day-clock" key={`c${on}`}>
            {here.clock ?? clock(here.at)}
          </p>
          <p className="day-what" key={`w${on}`}>
            {here.what}
          </p>
        </div>
        <div className="day-foot">
          <p aria-live="polite">{covered(here) || !needs ? `${WORDS[hours]} hours, ${price}` : `This part comes with ${WORDS[needs.hours].toLowerCase()} hours`}</p>
          <div className="day-line" aria-hidden="true">
            <i style={{ left: along(pack.from), right: `calc(100% - ${along(end)})` }} />
            <em />
            <span style={{ left: along(pack.from) }}>{clock(pack.from)}</span>
            <span style={{ left: along(end) }}>{clock(end)}</span>
          </div>
          <fieldset className="day-pick">
            <legend className="hush">See the day with</legend>
            {packs.map((p) => (
              <label key={p.hours}>
                <input type="radio" name="day-hours" checked={p === pack} onChange={() => onPick(p.hours)} />
                <span>{p.hours} hours</span>
              </label>
            ))}
          </fieldset>
        </div>
      </div>
    </section>
  );
}
