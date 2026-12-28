'use client';

import { useEffect, useRef } from 'react';
import reviews from '@/content/google-reviews.json';
import { PROFILES } from '@/lib/site';

/** How many reviews the Google listing had, all five stars, when these were copied on December 27, 2026. */
const COUNT = 90;

function Stars() {
  return (
    <span className="stars" role="img" aria-label="Five stars">
      ★★★★★
    </span>
  );
}

/** Google reviews, word for word, first names only. */
export default function Reviews({ onClose }: { onClose: () => void }) {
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
        <h2>Google reviews</h2>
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
        {reviews.map((r) => (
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
