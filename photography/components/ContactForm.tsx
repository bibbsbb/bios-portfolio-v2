'use client';

import { useEffect, useRef, useState } from 'react';
import DateInput from '@/components/DateInput';
import Finish, { type Sent } from '@/components/Finish';
import Slides, { type Slide } from '@/components/Slides';
import { SHOOT_TYPES } from '@/lib/shoots';
import { kindOf, track } from '@/lib/track';

type State = 'idle' | 'sending' | 'sent' | 'invalid' | 'failed';

/** The Bookings page: moving photos that follow the kind of shoot you pick, and the form beside them. */
export default function ContactForm({ opening, photos, children }: { opening: Slide[]; photos: Record<string, Slide[]>; children: React.ReactNode }) {
  const [state, setState] = useState<State>('idle');
  const [sent, setSent] = useState<Sent | null>(null);
  const [undecided, setUndecided] = useState(false);
  const [kind, setKind] = useState('');
  const started = useRef(0);
  const begun = useRef(false);
  const done = useRef<HTMLDivElement>(null);
  const types = useRef<HTMLFieldSetElement>(null);

  useEffect(() => {
    started.current = performance.now();
    // Links from the Weddings and Families pages fill in the kind of shoot: /contact/#wedding.
    const wanted = window.location.hash.slice(1);
    if (!wanted) return;
    for (const radio of types.current?.querySelectorAll('input') ?? []) {
      if (radio.value.toLowerCase().startsWith(wanted)) {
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
        <Slides photos={photos[kind] ?? opening} stop={!!sent} />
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
                  <input type="radio" name="type" value={t} required onChange={() => setKind(t)} />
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
