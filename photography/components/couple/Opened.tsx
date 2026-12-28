'use client';

import { useEffect } from 'react';
import { uncounted } from '@/lib/track';

/** Lets Brandon know the guide was opened, once someone has really looked at it. Browsers that asked not to be counted are left alone. */
export default function Opened({ id }: { id: string }) {
  useEffect(() => {
    // Mail programs open links in a hidden browser to check them. Those are not a person.
    if (navigator.webdriver || uncounted()) return;
    let told = false;
    const tell = () => {
      if (told || document.visibilityState !== 'visible') return;
      told = true;
      stop();
      fetch('/api/guide/', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: id, kind: 'opened' }) }).catch(() => {});
    };
    const signs = ['pointerdown', 'keydown', 'scroll', 'visibilitychange'] as const;
    // Scrolling and touching count at once. Otherwise the page has to stay open for a few seconds.
    let wait = setTimeout(tell, 5000);
    const sign = (e: Event) => {
      if (e.type !== 'visibilitychange') return tell();
      clearTimeout(wait);
      if (document.visibilityState === 'visible') wait = setTimeout(tell, 5000);
    };
    const stop = () => {
      clearTimeout(wait);
      signs.forEach((s) => document.removeEventListener(s, sign));
    };
    signs.forEach((s) => document.addEventListener(s, sign, { passive: true }));
    return stop;
  }, [id]);
  return null;
}
