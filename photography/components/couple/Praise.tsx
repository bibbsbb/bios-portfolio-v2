'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { GoogleMark, GoogleWord, Stars } from '@/components/couple/Google';

/** Fetched when it is opened: it is a lot of words. */
const Reviews = dynamic(() => import('@/components/couple/Reviews'), { ssr: false });

/** One review in large type, and a way to read the others without leaving the page. */
export default function Praise({ who, text, weddings = false }: { who: string; text: string; weddings?: boolean }) {
  const [read, setRead] = useState(false);
  return (
    <section className="praise" aria-label="Reviews">
      <blockquote>
        <p>“{text}”</p>
        <cite>{who}</cite>
      </blockquote>
      <div>
        <div className="score">
          <GoogleMark />
          <b>5.0</b>
          <Stars grow />
        </div>
        <p className="big">
          from 90 <GoogleWord /> reviews
        </p>
        <button type="button" className="button" onClick={() => setRead(true)}>
          See all my reviews
        </button>
      </div>
      {read && <Reviews weddings={weddings} onClose={() => setRead(false)} />}
    </section>
  );
}
