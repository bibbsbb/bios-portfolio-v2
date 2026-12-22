'use client';

import { useEffect, useRef, useState } from 'react';
import { EMAIL } from '@/lib/site';
import { SHOOT_TYPES } from '@/lib/shoots';

type State = 'idle' | 'sending' | 'sent' | 'invalid' | 'failed';

export default function ContactForm() {
  const [state, setState] = useState<State>('idle');
  const started = useRef(0);
  const done = useRef<HTMLDivElement>(null);
  const type = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    started.current = performance.now();
    // Links from the Weddings and Families pages fill in the kind of shoot: /contact/#wedding.
    const kind = window.location.hash.slice(1);
    const match = kind && SHOOT_TYPES.find((t) => t.toLowerCase().startsWith(kind));
    if (match && type.current) type.current.value = match;
  }, []);
  useEffect(() => {
    if (state === 'sent') done.current?.focus();
  }, [state]);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState('sending');
    try {
      const res = await fetch('/api/contact/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, elapsed: Math.round(performance.now() - started.current) }),
      });
      setState(res.ok ? 'sent' : res.status === 422 ? 'invalid' : 'failed');
    } catch {
      setState('failed');
    }
  }

  if (state === 'sent') {
    return (
      <div className="form-done" ref={done} tabIndex={-1}>
        <h2>Message sent</h2>
        <p>Brandon will reply to the email address you gave.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={send}>
      <label>
        Your name
        <input name="name" autoComplete="name" required maxLength={120} />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required maxLength={200} />
      </label>
      <label>
        What are we shooting?
        <select ref={type} name="type" defaultValue="" required>
          <option value="" disabled>
            Choose one
          </option>
          {SHOOT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        When and where, if you know
        <input name="when" maxLength={200} />
      </label>
      <label className="form-wide">
        Tell me about it
        <textarea name="message" rows={5} required minLength={10} maxLength={5000} />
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
          {state === 'failed' && (
            <>
              The message did not go through. Your text is still here, so try again, or email it to{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
