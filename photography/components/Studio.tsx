'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, type ReactNode } from 'react';
import { at } from '@/lib/studio';

/**
 * A studio with no walls: prints hang further and further back, and scrolling
 * walks the camera between them. The home page and Boudoir both open with it.
 * The projection itself is in site.css (.thing); this only moves the camera.
 *
 * x and y are measured from the middle of the screen (1 is the edge), z is depth.
 */
export type Print = { href?: string; src: string; w: number; h: number; alt: string; /** Height, if not the usual for its place. */ tall?: number };

/** Where the six prints hang. */
const spots = [
  { x: 0.52, y: -0.04, z: 2.1, tall: 0.78 },
  { x: -0.54, y: 0.02, z: 2.9, tall: 0.8 },
  { x: 0.5, y: 0.06, z: 3.75, tall: 0.7 },
  { x: -0.5, y: -0.05, z: 4.55, tall: 0.74 },
  { x: 0.54, y: 0.02, z: 5.4, tall: 0.78 },
  { x: -0.52, y: 0, z: 6.2, tall: 0.8 },
];

/** Where the camera stops: one step short of the closing line. */
const LAST = 7.2;
const END = LAST - 1;
type Path = [number, number][];

/** A phone is too narrow to pass between them, so there the camera turns to face each print, one after the other. */
const facing: Path = [
  [0, 0],
  ...spots.flatMap((p): Path => [
    [p.z - 1.1, p.x * 0.68],
    [p.z - 0.55, p.x * 0.68],
  ]),
  [END, 0],
];

const ease = (t: number) => t * t * (3 - 2 * t);
function sideways(cam: number, path: Path) {
  for (let i = 1; i < path.length; i++) {
    const [z0, x0] = path[i - 1];
    const [z1, x1] = path[i];
    if (cam <= z1) return x0 + (x1 - x0) * ease(Math.max(0, (cam - z0) / (z1 - z0)));
  }
  return 0;
}

type Props = {
  label: string;
  prints: Print[];
  /** The closing line. */
  line: string;
  /** How far the camera steps sideways on its way in, as [depth, sideways]. */
  path?: Path;
  /** The cover spells out the name, so the menu leaves it off. */
  named?: boolean;
  /** The cover. */
  children: ReactNode;
};

const straight: Path = [];

export default function Studio({ label, prints, line, path = straight, named = false, children }: Props) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const html = document.documentElement;
    const stage = el.firstElementChild as HTMLElement;
    const things = [...stage.querySelectorAll<HTMLElement>('.thing')].map((node) => ({
      node,
      z: Number(node.style.getPropertyValue('--z')),
    }));
    const narrow = window.matchMedia('(max-aspect-ratio: 4 / 5)');
    const hover = window.matchMedia('(hover: hover)').matches;
    let frame = 0;
    let cam = -1;
    let look = [0, 0];
    let lookAt = [0, 0];

    const target = () => {
      const run = el.offsetHeight - stage.offsetHeight;
      return Math.min(1, Math.max(0, -el.getBoundingClientRect().top / run)) * END;
    };
    const draw = () => {
      const want = target();
      // Land on the first frame where the page already is, then glide.
      cam = cam < 0 ? want : cam + (want - cam) * 0.14;
      look = look.map((v, i) => v + (lookAt[i] - v) * 0.08);
      if (Math.abs(want - cam) < 0.0005) cam = want;
      stage.style.setProperty('--cam', cam.toFixed(4));
      stage.style.setProperty('--side', (sideways(cam, narrow.matches ? facing : path) + look[0] * 0.05).toFixed(4));
      stage.style.setProperty('--up', (look[1] * 0.025).toFixed(4));
      for (const { node, z } of things) {
        const d = z - cam;
        node.style.visibility = d > 0.36 && d < 4.4 ? '' : 'hidden';
      }
      const box = el.getBoundingClientRect();
      html.dataset.walk = box.bottom > 70 ? (named && cam < 0.7 ? 'cover' : 'on') : 'off';
      const still = cam === want && Math.hypot(lookAt[0] - look[0], lookAt[1] - look[1]) < 0.002;
      frame = still ? 0 : requestAnimationFrame(draw);
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      if (el.getBoundingClientRect().bottom < 0) return;
      lookAt = [(e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1];
      ask();
    };
    // Tabbing to a print walks the camera up to it.
    const onFocus = (e: FocusEvent) => {
      const thing = things.find(({ node }) => node.contains(e.target as Node));
      if (!thing || !(e.target as HTMLElement).matches(':focus-visible')) return;
      const run = el.offsetHeight - stage.offsetHeight;
      window.scrollTo({ top: el.offsetTop + ((thing.z - 1.05) / END) * run });
    };

    draw();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    if (hover) window.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('focusin', onFocus);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
      window.removeEventListener('pointermove', onMove);
      el.removeEventListener('focusin', onFocus);
      delete html.dataset.walk;
    };
  }, [named, path]);

  return (
    <section ref={root} className="walk" aria-label={label}>
      <div className="stage">
        {children}
        {prints.map((p, i) => {
          const { x, y, z, tall } = spots[i];
          const look = { className: p.w > p.h ? 'thing print wide' : 'thing print', style: at(x, y, z, { '--tall': p.tall ?? tall, '--r': p.w / p.h, '--turn': x > 0 ? -9 : 9 }) };
          const photo = <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-aspect-ratio: 4 / 5) 120vw, 60vw" quality={82} loading="eager" fetchPriority="low" />;
          return p.href ? (
            <Link key={p.src} href={p.href} {...look}>
              {photo}
            </Link>
          ) : (
            <div key={p.src} {...look}>
              {photo}
            </div>
          );
        })}
        <p className="thing line" style={at(0, 0, LAST)}>
          {line}
        </p>
      </div>
    </section>
  );
}
