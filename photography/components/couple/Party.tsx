'use client';

import dynamic from 'next/dynamic';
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

/** Fetched when it is opened: it is a lot of words. */
const Reviews = dynamic(() => import('@/components/couple/Reviews'), { ssr: false });

type Galleries = { dinner: Shot[]; lunch: Shot[]; birthday: Shot[] };

/** Which photos stand on the page itself, by their number in the set. The first fills the width. */
const SETS: { of: keyof Galleries; name: string; words: string; show: number[] }[] = [
  { of: 'dinner', name: 'Dinner at the vineyard', words: 'A welcome dinner before a wedding. Live music, pizza from the oven and toasts from the family.', show: [60, 16, 27, 77, 58, 43, 14, 52, 23, 20, 63, 64, 48] },
  { of: 'lunch', name: 'Lunch in the garden', words: 'A bridal shower, from the empty tables to the toast.', show: [16, 14, 6, 21, 5, 17, 18, 27] },
  { of: 'birthday', name: 'A 30th by the pool', words: 'Everyone together for a few portraits, then the party.', show: [2, 12, 22, 10, 45, 18, 34, 6, 46, 54, 49, 26, 52] },
];

/** The opening photo, by its number in the dinner set. */
const COVER = 59;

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
  star: Shot;
  praise: { who: string; text: string };
  /** The logos of the publications, made on the server. */
  seen: React.ReactNode;
}) {
  const [adds, setAdds] = useState<string[]>([]);
  const [way, setWay] = useState<'accept' | 'talk'>('accept');
  const [big, setBig] = useState<{ of: keyof Galleries; at: number } | null>(null);
  const [open, setOpen] = useState<(typeof SETS)[number] | null>(null);
  const [read, setRead] = useState(false);
  const sum = total(g.pack, g.extras, adds);
  const cover = g.galleries.dinner[COVER - 1];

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

      <figure className="fete-star">
        <Image src={photoUrl(g.star)} alt={g.star.alt} width={g.star.w} height={g.star.h} sizes="100vw" />
        <figcaption className="big">Martha Stewart at Vinexpo New York</figcaption>
      </figure>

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

      <section className="praise fete-praise" aria-label="Reviews">
        <blockquote>
          <p>“{g.praise.text}”</p>
          <cite>{g.praise.who}</cite>
        </blockquote>
        <div>
          <span className="stars" role="img" aria-label="Five stars">
            ★★★★★
          </span>
          <p className="big">5.0 from 90 Google reviews</p>
          <button type="button" className="button" onClick={() => setRead(true)}>
            See all my reviews
          </button>
        </div>
      </section>

      {g.seen}

      <Book id={g.id} first={g.first} date={g.date} pack={g.pack} extras={g.extras} adds={adds} days={g.days} times={g.times} way={way} onWay={setWay} preview={g.preview} solo />
      {read && <Reviews onClose={() => setRead(false)} />}
      {open && <Whole album={{ name: open.name, photos: g.galleries[open.of] }} onClose={() => setOpen(null)} />}
      {big && <Lightbox shots={g.galleries[big.of]} at={big.at} onMove={(at) => setBig({ ...big, at })} onClose={() => setBig(null)} />}
    </div>
  );
}
