'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import DateInput from '@/components/DateInput';
import Finish, { type Sent } from '@/components/Finish';
import { SHOOT_TYPES } from '@/lib/shoots';
import { kindOf, track } from '@/lib/track';

type State = 'idle' | 'sending' | 'sent' | 'invalid' | 'failed';
export type BookingPhoto = { url: string; w: number; h: number; alt: string };

/** The Bookings page: a photo that follows the kind of shoot you pick, and the form beside it. */
export default function ContactForm({ photos, children }: { photos: Record<string, BookingPhoto>; children: React.ReactNode }) {
  const [state, setState] = useState<State>('idle');
  const [sent, setSent] = useState<Sent | null>(null);
  const [undecided, setUndecided] = useState(false);
  // Only photos someone has asked for are loaded. The old one stays until the new one is ready.
  const [asked, setAsked] = useState([SHOOT_TYPES[0]]);
  const [ready, setReady] = useState<string[]>([]);
  const current = asked.findLast((t) => ready.includes(t)) ?? SHOOT_TYPES[0];
  const started = useRef(0);
  const begun = useRef(false);
  const done = useRef<HTMLDivElement>(null);
  const types = useRef<HTMLFieldSetElement>(null);

  useEffect(() => {
    started.current = performance.now();
    // Links from the Weddings and Families pages fill in the kind of shoot: /contact/#wedding.
    const kind = window.location.hash.slice(1);
    if (!kind) return;
    for (const radio of types.current?.querySelectorAll('input') ?? []) {
      if (radio.value.toLowerCase().startsWith(kind)) {
        radio.click();
        break;
      }
    }
  }, []);
  useEffect(() => {
    if (!sent) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    done.current?.focus({ preventScroll: true });
  }, [sent]);

  const pick = (type: string) => setAsked((was) => [...was.filter((t) => t !== type), type]);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState('sending');
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, undecided, elapsed: Math.round(performance.now() - started.current) }),
      });
      if (res.ok) track('inquiry_sent', { kind: kindOf(String(data.type)), from: 'page' });
      if (res.ok) setSent({ type: String(data.type), date: String(data.date ?? ''), name: String(data.name) });
      setState(res.ok ? 'sent' : res.status === 422 ? 'invalid' : 'failed');
    } catch {
      setState('failed');
    }
  }

  return (
    <div className="contact" data-sent={!!sent || undefined}>
      <div className="contact-photo">
        {SHOOT_TYPES.filter((t) => asked.includes(t)).map((t) => {
          const { url, w, h, alt } = photos[t];
          return (
            <Image
              key={t}
              src={url}
              alt={t === current ? alt : ''}
              width={w}
              height={h}
              sizes="(max-width: 900px) 100vw, 46vw"
              quality={82}
              priority={t === SHOOT_TYPES[0]}
              data-on={t === current}
              onLoad={() => setReady((was) => (was.includes(t) ? was : [...was, t]))}
            />
          );
        })}
      </div>
      <div className="contact-side">
        {!sent && children}
        {sent ? (
          <div className="finish" ref={done} tabIndex={-1}>
            <Finish sent={sent} />
          </div>
        ) : (
          <form
            className="form"
            onSubmit={send}
            onInput={() => {
              if (!begun.current) track('inquiry_start', { from: 'page' });
              begun.current = true;
            }}
          >
            <fieldset className="form-wide form-types" ref={types}>
              <legend>What are we shooting?</legend>
              {SHOOT_TYPES.map((t) => (
                <label key={t}>
                  <input type="radio" name="type" value={t} required onChange={() => pick(t)} />
                  {t}
                </label>
              ))}
            </fieldset>
            <div>
              <label>
                Event or shoot date
                <DateInput name="date" required={!undecided} disabled={undecided} />
              </label>
              <label className="form-check">
                <input type="checkbox" checked={undecided} onChange={(e) => setUndecided(e.target.checked)} />
                No date yet
              </label>
            </div>
            <label>
              City or venue
              <input name="place" maxLength={200} />
            </label>
            <label>
              Your name
              <input name="name" autoComplete="name" required maxLength={120} />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required maxLength={200} />
            </label>
            <label className="form-wide">
              Tell me about it
              <textarea className="lined" name="message" rows={5} required minLength={10} maxLength={5000} />
            </label>
            <label className="form-trap" aria-hidden="true">
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            <div className="form-wide form-send">
              <button className="button" type="submit" disabled={state === 'sending'}>
                {state === 'sending' ? 'Sending' : 'Send message'}
              </button>
              <p role="status">
                {state === 'invalid' && 'Check your name and email, and write at least a sentence about the shoot.'}
                {state === 'failed' && 'The message did not go through. Your text is still here, so wait a minute and send it again.'}
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
