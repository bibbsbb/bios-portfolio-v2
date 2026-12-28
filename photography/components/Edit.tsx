'use client';

import Link from 'next/link';
import { useEffect, useMemo, useSyncExternalStore } from 'react';
import Sheets from '@/components/Sheets';
import type { PhotoSet } from '@/lib/site';

const KINDS = [
  ['editorial', 'Editorial'],
  ['portraits', 'Portraits'],
  ['branding', 'Branding'],
  ['athletes', 'Athletes'],
] as const;

const onHash = (change: () => void) => {
  window.addEventListener('hashchange', change);
  return () => window.removeEventListener('hashchange', change);
};

/** Editorial shows every shoot, in the order of galleries.json; the other titles filter it. The address keeps the choice (#portraits), or a single shoot (#shoot-12). */
export default function Edit({ sets }: { sets: PhotoSet[] }) {
  const hash = useSyncExternalStore(
    onHash,
    () => window.location.hash.slice(1),
    () => '',
  );
  const kind = sets.find((s) => s.id === hash)?.kind ?? KINDS.find(([k]) => k === hash)?.[0] ?? 'editorial';
  const shown = useMemo(() => (kind === 'editorial' ? sets : sets.filter((s) => s.kind === kind)), [sets, kind]);
  const label = KINDS.find(([k]) => k === kind)![1];

  useEffect(() => {
    if (sets.some((s) => s.id === hash)) document.getElementById(hash)?.scrollIntoView();
  }, [hash, sets]);

  // The menu link to this page has no hash, so on its own it would leave the filter where it was.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || !(e.target as Element).closest('a[href="/portrait-branding/"]')) return;
      e.preventDefault();
      window.location.hash = 'editorial';
      window.scrollTo(0, 0);
    };
    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, []);

  return (
    <>
      <header className="head">
        <h1 className="hush">{label}</h1>
        <nav className="kinds" aria-label="Kind of work">
          {KINDS.map(([k, name]) => (
            <a key={k} href={`#${k}`} aria-current={k === kind ? 'true' : undefined}>
              {`${name} `}
            </a>
          ))}
        </nav>
        <p className="head-text">
          Fashion, portraits and branding, in the studio and around Los Angeles. I’ve photographed <Link href="/commercial-events/vinexpo-new-york/">Martha Stewart</Link>, Steve Nash, Boris Kodjoe, Amber Borzotra, Harrison Barnes, Lindsey Pelas
          and Nikki Howard.{' '}
          <span>
            I also shoot <Link href="/boudoir/">boudoir</Link> and <Link href="/boudoir/bridal/">bridal boudoir</Link>, kept private.
          </span>{' '}
          <span>
            Some of it is on <Link href="/film/">medium format film</Link>.
          </span>{' '}
          <span>
            Planning a shoot? Here is <Link href="/guides/how-to-brief-a-fashion-shoot/">how to brief it</Link>.
          </span>
        </p>
      </header>
      <Sheets key={kind} sets={shown} subject={label} moving />
    </>
  );
}
