'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import DateInput from '@/components/DateInput';
import Finish from '@/components/Finish';
import { longDate } from '@/lib/dates';
import { BOOKING } from '@/lib/site';
import { SHOOT_TYPES } from '@/lib/shoots';
import { kindOf, track } from '@/lib/track';

/**
 * The booking tab in the corner. It asks one question at a time and sends the answers the same way
 * the Bookings page does. It is not a live chat, and says so.
 */
const ASK = {
  type: 'Hi, what are we shooting?',
  date: 'What’s the event or shoot date?',
  place: 'Where will it be? A city is fine.',
  about: 'Tell me a little about it.',
  who: 'Where should I send my reply?',
};
/** What each answer is called once it is given. */
const NAMED = { type: 'Shoot', date: 'Date', place: 'Place', about: 'About', who: 'Reply to' };
const UNSURE = 'Not sure yet';
type Step = keyof typeof ASK;
const steps = Object.keys(ASK) as Step[];
type Said = Partial<Record<Step, string>>;

const X = () => (
  <svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true">
    <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export default function Chat() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const [gone, setGone] = useState(false);
  // The page being read downward, if any.
  const [reading, setReading] = useState('');
  const [name, setName] = useState('');
  const [said, setSaid] = useState<Said>({});
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'invalid' | 'failed'>('idle');
  const tab = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const started = useRef(0);
  const step = steps.find((s) => said[s] === undefined) ?? 'who';
  const here = path.startsWith('/contact');

  // The footer, the wedding photo on the home page and the button under a place page already ask for bookings, so the tab steps aside.
  useEffect(() => {
    const seen = new Set<Element>();
    const mark = (entries: IntersectionObserverEntry[]) => {
      for (const e of entries) seen[e.isIntersecting ? 'add' : 'delete'](e.target);
      setAway(seen.size > 0);
    };
    const watch = new IntersectionObserver(mark, { rootMargin: '0px 0px -35% 0px' });
    const foot = document.querySelector('.foot');
    if (foot) watch.observe(foot);
    const near = new IntersectionObserver(mark);
    for (const button of document.querySelectorAll('.story-body .button, .veil-ask')) near.observe(button);
    return () => {
      watch.disconnect();
      near.disconnect();
    };
  }, [path]);

  // The tab leaves the photos alone on the way down and comes back on the way up. Slides settle by up to half a step
  // either way once the scrolling stops, so there it takes more than that to count as a turn.
  useEffect(() => {
    let turn = scrollY;
    let down = false;
    const deck = document.querySelector('.deck');
    const move = () => {
      const y = scrollY;
      if (down ? y > turn : y < turn) turn = y;
      const slides = deck && deck.getBoundingClientRect().bottom > innerHeight;
      if (y > 40 && Math.abs(y - turn) < (slides ? innerHeight * 0.35 : 60)) return;
      if (y <= 40 && !down) return;
      down = y > 40 && y > turn;
      turn = y;
      setReading(down ? path : '');
    };
    addEventListener('scroll', move, { passive: true });
    return () => removeEventListener('scroll', move);
  }, [path]);

  // Each new question takes the focus and stays in view.
  useEffect(() => {
    const el = panel.current;
    if (!open || !el) return;
    (el.querySelector<HTMLElement>('[data-first]') ?? el).focus({ preventScroll: true });
    const log = el.querySelector('.chat-log');
    log?.scrollTo({ top: state === 'sent' ? 0 : log.scrollHeight });
  }, [open, step, state]);

  if (here || gone) return null;

  const show = () => {
    if (!started.current) track('inquiry_start', { from: 'tab' });
    started.current ||= performance.now();
    setOpen(true);
  };
  const hide = () => {
    setOpen(false);
    setReading('');
    requestAnimationFrame(() => tab.current?.focus({ preventScroll: true }));
  };
  const say = (text: string) => setSaid({ ...said, [step]: text });
  const back = () => {
    const now = steps.indexOf(step);
    setState('idle');
    setSaid(Object.fromEntries(steps.slice(0, now - 1).map((s) => [s, said[s]])));
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (step !== 'who') {
      const text = data.answer.trim();
      if (text) say(text);
      return;
    }
    setState('sending');
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          website: data.website,
          type: said.type,
          date: said.date,
          undecided: said.date === UNSURE,
          place: said.place,
          message: `${said.about}\n\n(From the booking chat)`,
          elapsed: Math.round(performance.now() - started.current),
        }),
      });
      if (res.ok) track('inquiry_sent', { kind: kindOf(said.type ?? ''), from: 'tab' });
      if (res.ok) setName(data.name);
      setState(res.ok ? 'sent' : res.status === 422 ? 'invalid' : 'failed');
    } catch {
      setState('failed');
    }
  }

  return (
    <aside className="chat" aria-label="Booking" data-open={open} data-away={(away || reading === path) && !open}>
      <div className="chat-bar">
        <button ref={tab} className="chat-tab" type="button" aria-expanded={open} aria-controls="chat" onClick={open ? hide : show}>
          {BOOKING} <span>Book now</span>
        </button>
        <button className="chat-x" type="button" aria-label="Hide booking" onClick={() => setGone(true)}>
          <X />
        </button>
      </div>
      <div
        ref={panel}
        className="chat-panel"
        id="chat"
        role="dialog"
        aria-label={BOOKING}
        tabIndex={-1}
        data-sent={state === 'sent' || undefined}
        hidden={!open}
        onKeyDown={(e) => e.key === 'Escape' && hide()}
      >
        <div className="chat-top">
          {state === 'sent' ? <span /> : <h2>{BOOKING}</h2>}
          <button className="chat-x" type="button" aria-label="Close" onClick={hide}>
            <X />
          </button>
        </div>
        <div className="chat-log" aria-live="polite">
          {state === 'sent' && (
            <div className="finish" data-first tabIndex={-1}>
              <Finish small sent={{ type: said.type ?? '', date: said.date ?? '', name }} />
            </div>
          )}
          <dl hidden={state === 'sent'}>
            {steps.map(
              (s) =>
                said[s] !== undefined && (
                  <div key={s}>
                    <dt>{NAMED[s]}</dt>
                    <dd>{longDate(said[s]) || said[s]}</dd>
                  </div>
                ),
            )}
          </dl>
          {state !== 'sent' && <p className="chat-ask">{ASK[step]}</p>}
        </div>
        {state === 'sent' ? null : step === 'type' ? (
          <div className="chat-pick">
            {SHOOT_TYPES.map((t) => (
              <button key={t} type="button" onClick={() => say(t)}>
                {t}
              </button>
            ))}
          </div>
        ) : (
          <form key={step} onSubmit={submit}>
            {step === 'date' && <DateInput data-first name="answer" aria-label={ASK.date} required />}
            {step === 'place' && <input data-first name="answer" aria-label={ASK.place} required maxLength={200} />}
            {step === 'about' && <textarea data-first className="lined" name="answer" aria-label={ASK.about} rows={4} required maxLength={4000} />}
            {step === 'who' && (
              <>
                <label>
                  Your name
                  <input data-first name="name" autoComplete="name" required maxLength={120} />
                </label>
                <label>
                  Email
                  <input name="email" type="email" autoComplete="email" required maxLength={200} />
                </label>
                <label className="form-trap" aria-hidden="true">
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </>
            )}
            <p className="chat-note" role="status">
              {state === 'invalid' && 'Check your name and email, then send again.'}
              {state === 'failed' && 'It did not go through. Wait a minute and send it again.'}
            </p>
            <div className="chat-send">
              <button className="button" type="submit" disabled={state === 'sending'}>
                {step !== 'who' ? 'Next' : state === 'sending' ? 'Sending' : 'Send'}
              </button>
              {(step === 'date' || step === 'place') && (
                <button type="button" onClick={() => say(UNSURE)}>
                  {UNSURE}
                </button>
              )}
              <button type="button" onClick={back}>
                Back
              </button>
            </div>
          </form>
        )}
        {state !== 'sent' && step === 'type' && <p className="chat-note">This is not a live chat. I reply by email.</p>}
      </div>
    </aside>
  );
}
