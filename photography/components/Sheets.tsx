'use client';

import Image, { getImageProps } from 'next/image';
import { useMemo, useState } from 'react';
import Lightbox, { type Shot } from '@/components/Lightbox';
import Moving from '@/components/Moving';
import { photoUrl, SIZES, type PhotoSet } from '@/lib/site';

/** Threes of the same upright shape take turns: one large with two small, three edge to edge, then the first one mirrored. */
const TURNS = ['left', 'strip', 'right', 'strip'] as const;

/** The headline and the line under it for someone with a story of their own. Search engines still get the full name with each photo. */
const STORIES: Record<string, { title: string; words: string }> = {
  'LaShawn McFadden': { title: 'Mac', words: 'Mac and I have worked together for years. A few looks from our shoots.' },
};

function layouts(sets: PhotoSet[]) {
  let turn = 0;
  return sets.map(({ photos, full, pairs, as }) => {
    if (as) return as;
    if (full) return 'full';
    if (pairs) return 'pairs';
    if (photos.length === 1) return photos[0].w > photos[0].h ? 'wide' : 'one';
    const shapes = photos.map((p) => p.w / p.h);
    const same = Math.max(...shapes) - Math.min(...shapes) < 0.1 && shapes[0] < 1.05;
    return photos.length === 3 && same ? TURNS[turn++ % TURNS.length] : 'row';
  });
}

/** A small copy of the photo, blurred by site.css to carry its background out to the sides of the screen. */
const backdrop = (p: PhotoSet['photos'][number]) => `url("${getImageProps({ src: photoUrl(p), alt: '', width: 320, height: Math.round((320 * p.h) / p.w) }).props.src}")`;

/** A gallery, laid out like magazine spreads: one spread per shoot. `moving` opens each spread as you reach it. `lead` is off when something else opens the page. */
export default function Sheets({ sets, subject, moving = false, lead = true }: { sets: PhotoSet[]; subject: string; moving?: boolean; lead?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  const shots = useMemo<Shot[]>(
    () =>
      sets.flatMap((set, s) =>
        set.photos.map((p, i) => ({
          ...p,
          alt: p.alt ?? `${subject}, shoot ${s + 1}, photo ${i + 1}`,
        })),
      ),
    [sets, subject],
  );
  const firstOf = useMemo(() => {
    const starts: number[] = [];
    sets.reduce((n, set) => (starts.push(n), n + set.photos.length), 0);
    return starts;
  }, [sets]);
  const shapes = useMemo(() => layouts(sets), [sets]);

  const spread = (set: PhotoSet, s: number) => (
    <section key={set.id} id={set.story ? undefined : set.id} className={`sheet sheet-${shapes[s]}`} aria-label={set.story ? undefined : `${subject}, shoot ${s + 1}`}>
      {set.photos.map((p, i) => {
        const n = firstOf[s] + i;
        return (
          <button key={p.src} type="button" onClick={() => setOpen(n)} style={{ '--r': p.w / p.h, ...(shapes[s] === 'full' && { '--pic': backdrop(p) }) } as React.CSSProperties}>
            <Image src={photoUrl(p)} alt={shots[n].alt} width={p.w} height={p.h} sizes={SIZES[shapes[s]]} loading={lead && s === 0 ? 'eager' : 'lazy'} fetchPriority={lead && n === 0 ? 'high' : undefined} />
          </button>
        );
      })}
    </section>
  );

  return (
    <>
      <Moving on={moving}>
        {sets.map((set, s) => {
          if (!set.story || !set.person) return spread(set, s);
          if (sets[s - 1]?.story) return null;
          const end = sets.findIndex((other, i) => i > s && !other.story);
          return (
            <section key={set.id} id={set.id} className="sheets-story" aria-labelledby={`${set.id}-name`}>
              <header>
                <h2 id={`${set.id}-name`}>{STORIES[set.person].title}</h2>
                <p>{STORIES[set.person].words}</p>
              </header>
              {sets.slice(s, end < 0 ? undefined : end).map((part, i) => spread(part, s + i))}
            </section>
          );
        })}
      </Moving>
      {open !== null && <Lightbox shots={shots} at={open} onMove={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
