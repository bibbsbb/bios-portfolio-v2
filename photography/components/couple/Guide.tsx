'use client';

import Image from 'next/image';
import { useState } from 'react';
import Mark from '@/components/Mark';
import Albums, { type Album } from '@/components/couple/Albums';
import Book from '@/components/couple/Book';
import Day, { clock, type Moment } from '@/components/couple/Day';
import Opened from '@/components/couple/Opened';
import Praise from '@/components/couple/Praise';
import type { Quote } from '@/lib/praise';
import type { Extra, Pack } from '@/lib/couples';
import { WORDS, better, hoursOf, later, money, total } from '@/lib/guide-sums';

/** How wide each longer month is set in the display type, in ems, so the date always fits the opening. */
const WIDE: Record<string, number> = { January: 3.75, February: 4.35, March: 3.1, August: 3.45, September: 5.1, October: 3.85, November: 4.9, December: 4.82 };

/** The guide a couple gets instead of a PDF. What they pick anywhere on the page is picked everywhere. */
export default function Guide(g: {
  id: string;
  preview: boolean;
  month: string;
  day: string;
  date: string;
  first: string;
  venue: string;
  letter: string[];
  pick: number;
  why: string;
  packs: Pack[];
  extras: Extra[];
  days: string[];
  times: string[];
  moments: Moment[];
  albums: Album[];
  praise: Quote[];
  /** The logos of the publications, made on the server. */
  seen: React.ReactNode;
}) {
  const [hours, setHours] = useState(g.pick);
  const [adds, setAdds] = useState<string[]>([]);
  const [way, setWay] = useState<'accept' | 'talk'>('accept');
  const pack = g.packs.find((p) => p.hours === hours)!;
  const sum = total(pack, g.extras, adds);
  const also = later(pack, g.extras, adds);
  const all = WORDS[hoursOf(pack, adds)];
  const swap = better(g.packs, pack, g.extras, adds);

  return (
    <div className="guide">
      <Opened id={g.id} />
      <header className="guide-bar">
        <span className="guide-name">
          <Mark />
          <span className="hush">Brandon Bibbins</span>
        </span>
        <p aria-live="polite">
          {all} hours, {sum}
        </p>
        <a href="#book" onClick={() => setWay('talk')}>
          Talk first
        </a>
        <a className="button" href="#book" onClick={() => setWay('accept')}>
          Book
        </a>
      </header>

      <section className="cover">
        <div className="cover-words">
          <h1 style={{ '--w': WIDE[g.month] ?? 2.6 } as React.CSSProperties}>
            <span>{g.month}</span> <span>{g.day}</span>
          </h1>
          <p className="big">
            {g.first}, this is how I’d photograph your day at {g.venue}.
            <a href="#packages">See packages and prices</a>
          </p>
        </div>
        <div className="cover-photo">
          <Image src="/images/weddings/veil-at-sunset.jpg" alt="A couple cheek to cheek at sunset, her veil sweeping across them" width={1400} height={2100} sizes="(max-width: 800px) 100vw, 50vw" quality={82} loading="eager" fetchPriority="high" />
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

      <Day moments={g.moments} packs={g.packs} pack={pack} adds={adds} price={sum} onPick={setHours} />

      <section className="duo" aria-label="Portraits">
        <Image src="/images/weddings/stone-stairs.jpg" alt="A couple on a curved stone staircase, her train and veil spread down the steps, in black and white" width={1400} height={2100} sizes="50vw" quality={82} />
        <Image src="/images/weddings/white-dinner-jacket.jpg" alt="A smiling groom in a white dinner jacket and black bow tie in a stone doorway" width={1400} height={2100} sizes="50vw" quality={82} />
      </section>

      <section className="packs" id="packages">
        <header>
          <h2>Packages</h2>
          <p className="big">{g.why}</p>
        </header>
        <fieldset className="packs-row">
          <legend className="hush">Choose your hours</legend>
          {g.packs.map((p) => (
            <label key={p.hours}>
              <input type="radio" name="hours" checked={p === pack} onChange={() => setHours(p.hours)} />
              <span className="packs-hours" aria-hidden="true">
                {p.hours}
              </span>
              <span className="packs-price">{money(p.price)}</span>
              <span className="packs-time">
                {WORDS[p.hours]} hours, {clock(p.from).toLowerCase()} to {clock(p.to)}
              </span>
              <span>{p.words}</span>
              {p.hours === g.pick && <span className="packs-pick">What I’d choose for you</span>}
            </label>
          ))}
        </fieldset>
        <div className="packs-more">
          <fieldset>
            <legend>To add</legend>
            {g.extras.map((e) => {
              const held = pack.holds.includes(e.id);
              return (
                <label key={e.id} data-held={held || undefined}>
                  <input type="checkbox" checked={held || adds.includes(e.id)} disabled={held} onChange={() => setAdds((was) => (was.includes(e.id) ? was.filter((x) => x !== e.id) : [...was, e.id]))} />
                  <span>{e.name}</span>
                  <span>{held ? 'Included' : `${e.atLeast ? 'from ' : ''}${money(e.price)}`}</span>
                </label>
              );
            })}
          </fieldset>
          <div>
            <h3>In every package</h3>
            <ul>
              <li>A second photographer alongside me</li>
              <li>A call before the day to plan the times and the family photos</li>
              <li>Digital photos, with some on film</li>
              <li>Natural editing on every photo</li>
              <li>Your own online gallery, with full-size files to download and prints to order</li>
            </ul>
          </div>
        </div>
        {swap && (
          <p className="packs-swap big" role="status">
            {WORDS[swap.hours]} hours includes all of this for {money(swap.price)}.{' '}
            <button
              type="button"
              onClick={() => {
                setHours(swap.hours);
                setAdds(swap.keep);
              }}
            >
              Switch to {WORDS[swap.hours].toLowerCase()} hours
            </button>
          </p>
        )}
        <div className="packs-total">
          <p>
            <span>
              {all} hours on {g.month} {g.day}
            </span>{' '}
            <b key={sum}>{sum}</b>
            {also && <span>{also}, depending on its size</span>}
          </p>
          <a className="button" href="#book" onClick={() => setWay('accept')}>
            Book this
          </a>
          <a href="#book" onClick={() => setWay('talk')}>
            Talk first
          </a>
        </div>
      </section>

      <Albums albums={g.albums} />

      <Praise quotes={g.praise} weddings />

      {g.seen}

      <Book id={g.id} first={g.first} date={g.date} pack={pack} extras={g.extras} adds={adds} days={g.days} times={g.times} way={way} onWay={setWay} preview={g.preview} />
    </div>
  );
}
