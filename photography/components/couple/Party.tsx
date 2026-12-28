'use client';

import Image from 'next/image';
import { useState } from 'react';
import Lightbox, { type Shot } from '@/components/Lightbox';
import Mark from '@/components/Mark';
import { Whole } from '@/components/couple/Albums';
import Book from '@/components/couple/Book';
import Opened from '@/components/couple/Opened';
import type { Extra, Pack } from '@/lib/couples';
import { money, total } from '@/lib/guide-sums';
import { photoUrl } from '@/lib/site';

type Galleries = { lunch: Shot[]; party: Shot[] };

/** Which photos stand on the page itself, by their number in the set. The first fills the screen. */
const SETS: { of: keyof Galleries; name: string; words: string; show: number[] }[] = [
  { of: 'lunch', name: 'Lunch in the garden', words: 'A bridal shower around an outdoor kitchen, from the empty tables to the toast.', show: [20, 15, 6, 25, 35, 5, 30, 31, 40, 14] },
  { of: 'party', name: 'Hats, games and family', words: 'Another bridal shower, with a game on the lawn and a lot of family portraits.', show: [49, 47, 17, 13, 46, 23, 33, 45, 5, 51] },
];

/** The private page for a birthday or another party: photos first, then the plan, the price and a way to book. */
export default function Party(g: {
  id: string;
  preview: boolean;
  month: string;
  day: string;
  date: string;
  first: string;
  line: string;
  letter: string[];
  plan: [string, string][];
  includes: string[];
  pack: Pack;
  extras: Extra[];
  days: string[];
  times: string[];
  galleries: Galleries;
  praise: { who: string; text: string };
}) {
  const [adds, setAdds] = useState<string[]>([]);
  const [way, setWay] = useState<'accept' | 'talk'>('accept');
  const [big, setBig] = useState<{ of: keyof Galleries; at: number } | null>(null);
  const [open, setOpen] = useState<(typeof SETS)[number] | null>(null);
  const sum = total(g.pack, g.extras, adds);
  const cover = g.galleries.lunch[g.galleries.lunch.length - 1];

  return (
    <div className="guide">
      <Opened id={g.id} />
      <header className="guide-bar">
        <span className="guide-name">
          <Mark />
          <span className="hush">Brandon Bibbins</span>
        </span>
        <a href="#book" onClick={() => setWay('talk')}>
          Talk first
        </a>
        <a className="button" href="#book" onClick={() => setWay('accept')}>
          Book
        </a>
      </header>

      <section className="fete">
        <h1>
          {g.month} {g.day}
        </h1>
        <p className="big">{g.line}</p>
        <div className="fete-photo">
          <Image src={photoUrl(cover)} alt={cover.alt} width={cover.w} height={cover.h} sizes="(max-width: 800px) 240vw, 100vw" quality={82} loading="eager" fetchPriority="high" />
        </div>
      </section>

      <section className="letter">
        <Image src="/images/about/brandon-bibbins-film-photographer.jpg" alt="Brandon in a black cap and sweater, laughing and holding a film camera, in black and white" width={2000} height={2000} sizes="(max-width: 800px) 100vw, 40vw" quality={82} />
        <div>
          <h2>Hi {g.first},</h2>
          {g.letter.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <p>Brandon</p>
        </div>
      </section>

      {SETS.map((set) => {
        const photos = g.galleries[set.of];
        return (
          <section className="fete-set" key={set.of} aria-label={set.name}>
            <header>
              <h2>{set.name}</h2>
              <p className="big">{set.words}</p>
            </header>
            <div className="album-photos">
              {set.show.map((n) => {
                const p = photos[n - 1];
                return (
                  <button key={p.src} type="button" onClick={() => setBig({ of: set.of, at: n - 1 })} style={{ '--r': p.w / p.h, background: p.c } as React.CSSProperties}>
                    <Image src={photoUrl(p)} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 800px) 100vw, 50vw" />
                  </button>
                );
              })}
            </div>
            <button type="button" className="button" onClick={() => setOpen(set)}>
              See all {photos.length} photos
            </button>
          </section>
        );
      })}

      <section className="fete-plan">
        <h2>Your afternoon</h2>
        <dl>
          {g.plan.map(([when, what]) => (
            <div key={when}>
              <dt>{when}</dt>
              <dd>{what}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="packs fete-price" id="packages">
        <div className="packs-more">
          <div>
            <h2 aria-live="polite">{sum}</h2>
            <p className="big">{g.pack.words}</p>
            {g.extras.map((e) => (
              <label key={e.id}>
                <input type="checkbox" checked={adds.includes(e.id)} onChange={() => setAdds((was) => (was.includes(e.id) ? was.filter((x) => x !== e.id) : [...was, e.id]))} />
                <span>{e.name}</span>
                <span>{money(e.price)}</span>
              </label>
            ))}
            {g.extras.length > 0 && <p>You can also decide that on the day.</p>}
          </div>
          <div>
            <h3>What’s included</h3>
            <ul>
              {g.includes.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <blockquote className="praise">
        <p>“{g.praise.text}”</p>
        <cite>{g.praise.who}</cite>
      </blockquote>

      <Book id={g.id} first={g.first} date={g.date} pack={g.pack} extras={g.extras} adds={adds} days={g.days} times={g.times} way={way} onWay={setWay} preview={g.preview} solo />
      {open && <Whole album={{ name: open.name, photos: g.galleries[open.of] }} onClose={() => setOpen(null)} />}
      {big && <Lightbox shots={g.galleries[big.of]} at={big.at} onMove={(at) => setBig({ ...big, at })} onClose={() => setBig(null)} />}
    </div>
  );
}
