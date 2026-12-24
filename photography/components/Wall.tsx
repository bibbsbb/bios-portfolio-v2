'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import Lightbox, { type Shot } from '@/components/Lightbox';
import { photoUrl, type Photo } from '@/lib/site';

/** The full set from one day, in rows that always fill the width without cropping a photo. */
export default function Wall({ photos, title, start = 0, total }: { photos: Photo[]; title: string; start?: number; total: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const shots = useMemo<Shot[]>(
    () => photos.map((p, i) => ({ ...p, alt: p.alt ?? `${title}, photo ${start + i + 1} of ${total}` })),
    [photos, start, title, total],
  );
  return (
    <>
      <div className="wall">
        {photos.map((p, i) => (
          <button key={`${p.src}${i}`} type="button" onClick={() => setOpen(i)} style={{ '--r': p.w / p.h } as React.CSSProperties}>
            <Image src={photoUrl(p)} alt={shots[i].alt} width={p.w} height={p.h} sizes={p.w > p.h ? '(max-width: 700px) 94vw, 50vw' : '(max-width: 700px) 50vw, 30vw'} />
          </button>
        ))}
      </div>
      {open !== null && <Lightbox shots={shots} at={open} onMove={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
