'use client';

import { useEffect, useRef, useState } from 'react';
import type { Extra, Pack } from '@/lib/couples';
import { WORDS, added, hoursOf, later, money, total } from '@/lib/guide-sums';

type Way = 'accept' | 'talk';
type State = 'idle' | 'sending' | 'invalid' | 'failed';
const dayOf = (iso: string, options: Intl.DateTimeFormatOptions) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', ...options });

/** The end of the guide: say yes, or pick a time to talk first. */
export default function Book({ id, first, date, pack, extras, adds, days, times, way, onWay, preview, solo }: {
  id: string;
  first: string;
  date: string;
  pack: Pack;
  extras: Extra[];
  adds: string[];
  days: string[];
  times: string[];
  way: Way;
  onWay: (way: Way) => void;
  preview: boolean;
  /** One person is booking, not a couple. */
  solo?: boolean;
}) {
  const [state, setState] = useState<State>('idle');
  const [sent, setSent] = useState<Way | null>(null);
  const [day, setDay] = useState('');
  const [time, setTime] = useState('');
  const done = useRef<HTMLDivElement>(null);
  // A party was quoted as one price, so its invoice is not called a first payment.
  const invoice = solo ? 'invoice' : 'invoice for the first payment';
  const hours = `${WORDS[hoursOf(pack, adds)].toLowerCase()} hours`;
  const sum = total(pack, extras, adds);
  const also = later(pack, extras, adds);
  const when = day && time ? `${dayOf(day, { weekday: 'long', month: 'long', day: 'numeric' })} at ${time}` : '';

  useEffect(() => {
    if (sent) done.current?.focus();
  }, [sent]);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === 'sending') return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState('sending');
    try {
      const res = await fetch('/api/guide/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, key: id, kind: way, hours: pack.hours, adds, day, time }),
      });
      if (res.ok) setSent(way);
      setState(res.ok ? 'idle' : res.status === 422 ? 'invalid' : 'failed');
    } catch {
      setState('failed');
    }
  }

  const problem = state === 'invalid' ? (way === 'accept' ? `Please add ${solo ? 'your full name' : 'both of your full names'}.` : 'Please pick a day and a time, and add a phone number.') : state === 'failed' ? 'That didn’t send. Please try again, or reply to my email.' : '';

  return (
    <section className="book" id="book">
      {sent ? (
        <div className="book-done" ref={done} tabIndex={-1} role="status">
          <h2>{sent === 'accept' ? `Thank you, ${first}` : 'Talk soon'}</h2>
          <p className="big">
            {sent === 'accept'
              ? `I have your choice: ${hours} on ${date}, ${sum}${also && `, ${also}`}. Next I’ll send your agreement and the ${invoice}. Your date is held once both are done.`
              : `You asked for ${when}, Los Angeles time. I’ll write back to confirm it.`}
          </p>
          <button type="button" className="book-again" onClick={() => setSent(null)}>
            {sent === 'accept' ? 'Change something' : 'Pick a different time'}
          </button>
          {preview && <p className="book-note">This is a preview, so nothing was sent.</p>}
        </div>
      ) : (
        <>
          <h2>{way === 'talk' ? 'Let’s talk' : solo ? `Book ${date.split(', ')[1]}` : 'Hold your date'}</h2>
          <div className="book-ways" role="group" aria-label="What would you like to do?">
            <button type="button" aria-pressed={way === 'accept'} onClick={() => { onWay('accept'); setState('idle'); }}>
              Accept and book
            </button>
            <button type="button" aria-pressed={way === 'talk'} onClick={() => { onWay('talk'); setState('idle'); }}>
              Talk first
            </button>
            {solo && <p>Just a quick question? Reply to my email.</p>}
          </div>
          <form className="form book-form" onSubmit={send} key={way}>
            {way === 'accept' ? (
              <>
                <dl className="form-wide book-sum">
                  <div>
                    <dt>{WORDS[pack.hours]} hours</dt>
                    <dd>{money(pack.price)}</dd>
                  </div>
                  {added(pack, extras, adds).map((e) => (
                    <div key={e.id}>
                      <dt>{e.name}</dt>
                      <dd>{`${e.atLeast ? 'from ' : ''}${money(e.price)}`}</dd>
                    </div>
                  ))}
                  <div>
                    <dt>{solo ? 'Total' : date}</dt>
                    <dd>{sum}</dd>
                  </div>
                </dl>
                {also && <p className="form-wide book-note">We’ll choose the size of your book together. Its price isn’t in the total yet.</p>}
                <a className="form-wide book-change" href="#packages">
                  Change this
                </a>
                <label className="form-wide">
                  {solo ? 'Your full name' : 'Both of your full names'}
                  <input name="names" autoComplete={solo ? 'name' : 'off'} required minLength={3} maxLength={160} />
                </label>
                <label className="form-wide">
                  Phone number, if you like
                  <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
                </label>
                <label className="form-wide">
                  Anything I should know?
                  <input name="note" maxLength={2000} />
                </label>
              </>
            ) : (
              <>
                <fieldset className="form-wide book-days">
                  <legend>Pick a day</legend>
                  {days.map((d) => (
                    <label key={d}>
                      <input type="radio" name="day" required checked={day === d} onChange={() => setDay(d)} />
                      <span>
                        <small>{dayOf(d, { weekday: 'short' })}</small> <b>{dayOf(d, { day: 'numeric' })}</b> <small>{dayOf(d, { month: 'short' })}</small>
                      </span>
                    </label>
                  ))}
                </fieldset>
                <fieldset className="form-wide book-times">
                  <legend>And a time, in Los Angeles</legend>
                  {times.map((t) => (
                    <label key={t}>
                      <input type="radio" name="time" required checked={time === t} onChange={() => setTime(t)} />
                      <span>{t}</span>
                    </label>
                  ))}
                </fieldset>
                <label className="form-wide">
                  What number should I call?
                  <input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={40} />
                </label>
                <label className="form-wide">
                  Anything you want to talk about?
                  <input name="note" maxLength={2000} />
                </label>
              </>
            )}
            <div className="form-wide form-send">
              <button className="button" type="submit" disabled={state === 'sending'}>
                {state === 'sending' ? 'Sending' : way === 'accept' ? `Accept ${hours}, ${sum}` : when ? `Ask for ${when}` : 'Ask for this time'}
              </button>
              <p aria-live="polite">{problem}</p>
              <p className="book-note">
                {way === 'accept' ? `You don’t pay anything here. I’ll send the agreement and an ${invoice}, and your date is held once both are done.` : 'I’ll write back to confirm the time.'}
              </p>
            </div>
          </form>
        </>
      )}
    </section>
  );
}
