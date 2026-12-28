'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Lightbox, { type Shot } from '@/components/Lightbox';
import { photoUrl } from '@/lib/site';

export type Album = { name: string; place: string; keep: string; cover: Shot; photos: Shot[] };

/** Whole weddings to look through without leaving the guide. */
export default function Albums({ albums }: { albums: Album[] }) {
  const [open, setOpen] = useState<Album | null>(null);
  return (
    <section className="albums" id="weddings">
      <header>
        <h2>See a wedding from start to finish</h2>
        <p className="big">Open one and look through the whole day.</p>
      </header>
      <div className="albums-row">
        {albums.map((a) => (
          <button key={a.name} type="button" onClick={() => setOpen(a)}>
            <span className="albums-photo">
              <Image src={photoUrl(a.cover)} alt={a.cover.alt} width={a.cover.w} height={a.cover.h} sizes="(max-width: 800px) 100vw, 60vw" quality={82} style={{ objectPosition: a.keep }} />
            </span>
            <span className="albums-name">{a.name}</span>
            <span className="albums-place">{a.place}</span>
            <span className="albums-count">Look through the day</span>
          </button>
        ))}
      </div>
      {open && <Whole album={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

export function Whole({ album, onClose }: { album: Pick<Album, 'name' | 'photos'>; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState<number | null>(null);
  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) {
      el.showModal();
      el.focus();
    }
  }, []);
  return (
    <>
      <dialog ref={dialog} className="album" tabIndex={-1} aria-label={`${album.name}, all the photos`} onClose={(e) => e.target === e.currentTarget && onClose()}>
        <div className="album-bar">
          <h2>{album.name}</h2>
          <button type="button" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
        <div className="album-photos">
          {album.photos.map((p, i) => (
            <button key={p.src} type="button" onClick={() => setAt(i)} style={{ '--r': p.w / p.h, background: p.c } as React.CSSProperties}>
              <Image src={photoUrl(p)} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 800px) 100vw, 40vw" />
            </button>
          ))}
        </div>
        {at !== null && <Lightbox shots={album.photos} at={at} onMove={setAt} onClose={() => setAt(null)} />}
      </dialog>
    </>
  );
}
