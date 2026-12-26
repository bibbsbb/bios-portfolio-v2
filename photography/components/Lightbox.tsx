'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef } from 'react';
import { photoUrl, type Photo } from '@/lib/site';

export type Shot = Photo & { alt: string };

/** One photo at a time, full screen. Arrow keys, swipe and Escape all work. */
export default function Lightbox({
  shots,
  at,
  onMove,
  onClose,
}: {
  shots: Shot[];
  at: number;
  onMove: (next: number) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const shot = shots[at];
  const go = useCallback((by: number) => onMove((at + by + shots.length) % shots.length), [at, onMove, shots.length]);

  useEffect(() => {
    const el = dialog.current;
    if (el && !el.open) {
      el.showModal();
      // Otherwise the browser puts the focus, and a box, on Previous.
      el.focus();
    }
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const near = [at + 1, at - 1].map((i) => shots[(i + shots.length) % shots.length]);

  return (
    <dialog
      ref={dialog}
      className="box"
      tabIndex={-1}
      aria-label="Photo viewer"
      onClose={onClose}
      onPointerDown={(e) => {
        startX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        const moved = e.clientX - (startX.current ?? e.clientX);
        startX.current = null;
        if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1);
      }}
    >
      <div className="box-photo">
        <Image key={shot.src} src={photoUrl(shot)} alt={shot.alt} width={shot.w} height={shot.h} sizes="96vw" quality={82} draggable={false} loading="eager" />
      </div>
      <div className="box-ahead" aria-hidden="true">
        {near.map((p, i) => (
          <Image key={`${p.src}${i}`} src={photoUrl(p)} alt="" width={p.w} height={p.h} sizes="96vw" quality={82} loading="eager" />
        ))}
      </div>
      <div className="box-bar">
        <p aria-live="polite">
          {at + 1} of {shots.length}
        </p>
        <div>
          <button type="button" onClick={() => go(-1)}>
            Previous
          </button>
          <button type="button" onClick={() => go(1)}>
            Next
          </button>
          <button type="button" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
