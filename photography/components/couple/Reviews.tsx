'use client';

import { useEffect, useRef } from 'react';
import { GoogleMark, Stars } from '@/components/couple/Google';
import reviews from '@/content/google-reviews.json';
import { PROFILES } from '@/lib/site';

/** How many reviews the Google listing had, all five stars, when these were copied on December 27, 2026. */
const COUNT = 90;

const married = (r: (typeof reviews)[number]) => /(my|our|their) wedding|wedding day/i.test(r.text) && !/my business/i.test(r.text);

/** Google reviews, word for word, first names only. For a couple, the ones about a wedding come first. */
export default function Reviews({ weddings, onClose }: { weddings: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) {
      el.showModal();
      el.focus();
    }
  }, []);
  return (
    <dialog ref={dialog} className="album reviews" tabIndex={-1} aria-label="Google reviews" onClose={onClose}>
      <div className="album-bar">
        <h2>
          <GoogleMark /> Google reviews
        </h2>
        <button type="button" onClick={() => dialog.current?.close()}>
          Close
        </button>
      </div>
      <p className="big">
        All {COUNT} are five stars. Here are {reviews.length} of them, word for word.{' '}
        <a href={PROFILES[0]} target="_blank" rel="noreferrer">
          Read them on Google
        </a>
      </p>
      <div className="reviews-all">
        {(weddings ? [...reviews.filter(married), ...reviews.filter((r) => !married(r))] : reviews).map((r) => (
          <figure key={r.text}>
            <Stars />
            <blockquote>{r.text}</blockquote>
            <figcaption>{r.who}</figcaption>
          </figure>
        ))}
      </div>
    </dialog>
  );
}
