'use client';

import Image from 'next/image';
import Link from 'next/link';
import Kern from '@/components/Kern';
import { useGlide } from '@/components/useGlide';
import { photoUrl, type Pic } from '@/lib/site';

/**
 * The Weddings opening. A photo closes the way like a pair of doors. Scrolling opens them, walks you down an
 * aisle with photos on both sides, and stops when the photo at the far end fills the screen.
 * The hall is real 3D in site.css; this moves the camera. Distances are in screen heights.
 */
const FIRST = 1.35;
const STEP = 1.05;
/** The doors are open before the camera sets off. */
const OPEN = 0.13;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => t * t * (3 - 2 * t);

type Props = {
  /** The page title is cut in two by the doors. */
  title: [string, string];
  heading: string;
  door: Pic;
  /** Left and right, in the order you pass them. */
  pairs: [Pic, Pic][];
  end: Pic;
  children: React.ReactNode;
};

export default function Aisle({ title, heading, door, pairs, end, children }: Props) {
  const far = FIRST + STEP * (pairs.length - 1) + 1.5;
  const root = useGlide(({ stage, p, look }) => {
    const open = ease(clamp(p / OPEN));
    // Reaches the far photo a little before the scene ends, so it rests there.
    const cam = clamp((p - OPEN * 0.55) / (0.95 - OPEN * 0.55)) * far;
    stage.style.setProperty('--open', open.toFixed(4));
    stage.style.setProperty('--cam', cam.toFixed(4));
    const ask = clamp(1 - p * 28);
    stage.style.setProperty('--ask', ask.toFixed(3));
    stage.style.setProperty('--ask-on', ask ? 'visible' : 'hidden');
    const steady = 1 - clamp((cam - far + 1) / 0.8);
    stage.style.setProperty('--side', (look[0] * -1.6 * steady).toFixed(3));
    for (const node of stage.querySelectorAll<HTMLElement>('[data-z]')) {
      const d = Number(node.dataset.z) - cam + 1;
      const seen = Math.min(clamp((d - 0.3) * 5), clamp((5.6 - d) * 0.8));
      node.style.opacity = seen.toFixed(3);
      node.style.visibility = seen > 0 ? '' : 'hidden';
    }
    document.documentElement.dataset.ink = open < 0.55 ? 'light' : 'dark';
  });

  return (
    <section ref={root} className="walk aisle" aria-label="Weddings, down the aisle">
      <div className="stage">
        <h1 className="hush">{heading}</h1>
        <div className="hall">
          <div className="runner" aria-hidden="true" />
          <Link className="far" href={end.href} data-at="1" style={{ '--z': far, '--at': end.at } as React.CSSProperties}>
            <Image src={photoUrl(end.photo)} alt={end.alt} width={end.photo.w} height={end.photo.h} sizes="(max-aspect-ratio: 4 / 5) 60vh, 100vw" quality={82} loading="eager" fetchPriority="low" />
          </Link>
          {pairs.flatMap((pair, i) =>
            pair.map((pic, k) => {
              const z = FIRST + STEP * i;
              return (
                <Link
                  key={pic.photo.src}
                  className="pew"
                  href={pic.href}
                  data-z={z}
                  data-at={(OPEN * 0.55 + ((z - 0.5) / far) * (0.95 - OPEN * 0.55)).toFixed(3)}
                  style={{ '--z': z, '--hand': k ? 1 : -1, '--r': pic.photo.w / pic.photo.h } as React.CSSProperties}
                >
                  <Image src={photoUrl(pic.photo)} alt={pic.alt} width={pic.photo.w} height={pic.photo.h} sizes="(max-aspect-ratio: 4 / 5) 90vw, 50vw" quality={82} loading="eager" fetchPriority="low" />
                </Link>
              );
            }),
          )}
          {title.map((half, k) => (
            <div key={half} className="door" data-z="0" aria-hidden={k ? true : undefined} style={{ '--at': door.at } as React.CSSProperties}>
              <Image src={photoUrl(door.photo)} alt={k ? '' : door.alt} width={door.photo.w} height={door.photo.h} sizes="(max-aspect-ratio: 4 / 5) 120vw, 100vw" quality={82} loading="eager" fetchPriority="high" />
              <span className="door-word" aria-hidden="true">
                <Kern>{half}</Kern>
              </span>
            </div>
          ))}
        </div>
        <div className="scene-ask">{children}</div>
      </div>
    </section>
  );
}
