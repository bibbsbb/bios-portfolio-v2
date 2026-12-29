'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { GoogleMark, GoogleWord, Stars } from '@/components/couple/Google';
import Quotes from '@/components/couple/Quotes';
import type { Quote } from '@/lib/praise';
import './reviews.css';

/** Fetched when it is opened: it is a lot of words. */
const Reviews = dynamic(() => import('@/components/couple/Reviews'), { ssr: false });

/** A few lines from reviews, one at a time, and a way to read the full ones without leaving the page. */
export default function Praise({ quotes, weddings = false, dark = false }: { quotes: Quote[]; weddings?: boolean; dark?: boolean }) {
  const [read, setRead] = useState(false);
  return (
    <section className={dark ? 'praise dark' : 'praise'} aria-label="Reviews">
      <Quotes quotes={quotes} hold={read} />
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
