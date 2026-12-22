'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import Lightbox, { type Shot } from '@/components/Lightbox';
import { photoUrl, type PhotoSet } from '@/lib/site';

/** Threes of the same upright shape take turns: one large with two small, three edge to edge, then the first one mirrored. */
const TURNS = ['left', 'strip', 'right', 'strip'] as const;

function layouts(sets: PhotoSet[]) {
  let turn = 0;
  return sets.map(({ photos }) => {
    if (photos.length === 1) return photos[0].w > photos[0].h ? 'wide' : 'one';
    const shapes = photos.map((p) => p.w / p.h);
    const same = Math.max(...shapes) - Math.min(...shapes) < 0.1 && shapes[0] < 1.05;
    return photos.length === 3 && same ? TURNS[turn++ % TURNS.length] : 'row';
  });
}

const SIZES = {
  wide: '100vw',
  one: '(max-width: 800px) 100vw, 60vw',
  row: '(max-width: 800px) 100vw, 45vw',
  strip: '(max-width: 800px) 100vw, 34vw',
  left: '(max-width: 800px) 100vw, 60vw',
  right: '(max-width: 800px) 100vw, 60vw',
};

/** A gallery page, laid out like magazine spreads: one spread per shoot. */
export default function Sheets({ sets, subject }: { sets: PhotoSet[]; subject: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const shots = useMemo<Shot[]>(
    () =>
      sets.flatMap((set, s) =>
        set.photos.map((p, i) => ({
          ...p,
          alt: set.photos.length > 1 ? `${subject}, shoot ${s + 1}, photo ${i + 1}` : `${subject}, photo ${s + 1}`,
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

  return (
    <>
      <div className="sheets">
        {sets.map((set, s) => (
          <section key={set.id} id={set.id} className={`sheet sheet-${shapes[s]}`} aria-label={`${subject}, shoot ${s + 1}`}>
            {set.photos.map((p, i) => {
              const n = firstOf[s] + i;
              return (
                <button key={p.src} type="button" onClick={() => setOpen(n)} style={{ '--r': p.w / p.h } as React.CSSProperties}>
                  <Image src={photoUrl(p)} alt={shots[n].alt} width={p.w} height={p.h} sizes={SIZES[shapes[s]]} loading={s === 0 ? 'eager' : 'lazy'} />
                </button>
              );
            })}
          </section>
        ))}
      </div>
      {open !== null && <Lightbox shots={shots} at={open} onMove={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
