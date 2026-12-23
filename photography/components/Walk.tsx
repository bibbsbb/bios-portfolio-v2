'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { photoUrl } from '@/lib/site';

/**
 * The opening. A studio with no walls: the name is woven around the cover model,
 * prints hang further back, and scrolling walks the camera between them.
 * The projection itself is in site.css (.thing); this only moves the camera.
 *
 * x and y are measured from the middle of the screen (1 is the edge), z is depth.
 */
type Print = { href: string; src: string; w: number; h: number; alt: string; x: number; y: number; z: number; tall: number };

/** Weddings and editorial take turns. */
const prints: Print[] = [
  { href: '/weddings/photos/#set-27', src: 'elementfield/111157622/los-angeles-wedding-photographer-82-ff54fce9.jpg', w: 1200, h: 1679, alt: 'A bride in a lace dress and veil, head bowed, against a bright window, in black and white', x: 0.52, y: -0.04, z: 2.1, tall: 0.78 },
  { href: '/portrait-branding/#shoot-8', src: 'elementfield/90671422/los-angeles-portrait-photographer023-f9533d0f.jpg', w: 1200, h: 1600, alt: 'A woman striding across a rooftop in a striped silk two-piece under a deep blue sky', x: -0.54, y: 0.02, z: 2.9, tall: 0.8 },
  { href: '/portrait-branding/#shoot-19', src: 'elementfield/90671422/los-angeles-portrait-photographer058-40a5f689.jpg', w: 1200, h: 1500, alt: 'A woman with a shaved head and hoop earrings, chin on her hand, in black and white', x: 0.5, y: 0.06, z: 3.75, tall: 0.7 },
  { href: '/weddings/photos/#set-1', src: 'elementfield/111157622/los-angeles-wedding-photographer-03-5fc5d749.jpg', w: 1200, h: 1800, alt: 'A bride and groom holding hands in front of a wall of pink bougainvillea', x: -0.5, y: -0.05, z: 4.55, tall: 0.74 },
  { href: '/portrait-branding/#shoot-9', src: 'elementfield/90671422/los-angeles-portrait-photographer028-20daf4f0.jpg', w: 1200, h: 1500, alt: 'A woman in an oversized grey blazer, her hair falling over her face, in black and white', x: 0.54, y: 0.02, z: 5.4, tall: 0.78 },
  { href: '/weddings/photos/#set-3', src: 'elementfield/111157622/los-angeles-wedding-photographer-13-3251d477.jpg', w: 1200, h: 1500, alt: 'A groom lifting his bride for a kiss in a garden above the hills at sunset', x: -0.52, y: 0, z: 6.2, tall: 0.8 },
];

/** Where the camera stops: one step short of the closing line. */
const LAST = 7.2;
const END = LAST - 1;
/** The camera steps right to let the cover model pass, then settles back between the prints. */
const between: [number, number][] = [
  [0, 0],
  [0.62, 0.46],
  [1.5, 0.02],
  [END, 0],
];

/** A phone is too narrow to pass between them, so there the camera turns to face each print, one after the other. */
const facing: [number, number][] = [
  [0, 0],
  ...prints.flatMap((p): [number, number][] => [
    [p.z - 1.1, p.x * 0.68],
    [p.z - 0.55, p.x * 0.68],
  ]),
  [END, 0],
];

const ease = (t: number) => t * t * (3 - 2 * t);
function sideways(cam: number, path: [number, number][]) {
  for (let i = 1; i < path.length; i++) {
    const [z0, x0] = path[i - 1];
    const [z1, x1] = path[i];
    if (cam <= z1) return x0 + (x1 - x0) * ease(Math.max(0, (cam - z0) / (z1 - z0)));
  }
  return 0;
}

const at = (x: number, y: number, z: number, more: Record<string, number> = {}) =>
  ({ '--x': x, '--y': y, '--z': z, zIndex: Math.round(100 - z * 10), ...more }) as React.CSSProperties;

export default function Walk() {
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
      stage.style.setProperty('--side', (sideways(cam, narrow.matches ? facing : between) + look[0] * 0.05).toFixed(4));
      stage.style.setProperty('--up', (look[1] * 0.025).toFixed(4));
      for (const { node, z } of things) {
        const d = z - cam;
        node.style.visibility = d > 0.36 && d < 4.4 ? '' : 'hidden';
      }
      const box = el.getBoundingClientRect();
      html.dataset.walk = box.bottom > 70 ? (cam < 0.7 ? 'cover' : 'on') : 'off';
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
  }, []);

  return (
    <section ref={root} className="walk" aria-label="Selected work">
      <div className="stage">
        <h1 className="hush">Brandon Bibbins, wedding, fashion and portrait photographer in Los Angeles</h1>
        <Link className="thing model" href="/portrait-branding/#shoot-18" style={at(0, 0, 1)}>
          <span className="name name-front" aria-hidden="true">
            BIBBINS
          </span>
          {/* Cut out, sized and compressed when the site is built, see lib/cutouts.ts. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cutouts/cover.webp"
            srcSet="/cutouts/cover-small.webp 800w, /cutouts/cover.webp 1200w"
            sizes="(max-aspect-ratio: 4 / 5) 145vw, 75svh"
            width={1200}
            height={1600}
            alt="A model in a black top with a feather trim and gold hoops, looking straight into the camera"
            fetchPriority="high"
          />
          {/* The same letters again in white, showing only where they cross the model. */}
          <span className="over" aria-hidden="true">
            <span className="name name-front">BIBBINS</span>
          </span>
        </Link>
        <p className="thing role" style={at(0, 0, 1)} aria-hidden="true">
          <span>
            Weddings and fashion, <span>Los Angeles</span>
          </span>
        </p>
        <p className="thing name name-back" style={at(0, 0, 1.2)} aria-hidden="true">
          <span>
            BRAN<span className="gap" />
            DON
          </span>
        </p>
        {prints.map((p) => (
          <Link
            key={p.href}
            className="thing print"
            href={p.href}
            style={at(p.x, p.y, p.z, { '--tall': p.tall, '--r': p.w / p.h, '--turn': p.x > 0 ? -9 : 9 })}
          >
            <Image src={photoUrl(p)} alt={p.alt} width={p.w} height={p.h} sizes="(max-aspect-ratio: 4 / 5) 120vw, 60vw" quality={82} loading="eager" fetchPriority="low" />
          </Link>
        ))}
        <p className="thing line" style={at(0, 0, LAST)}>
          Weddings, fashion and portraits, photographed in Los Angeles.
        </p>
      </div>
    </section>
  );
}
