'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useGlide } from '@/components/useGlide';
import { photoUrl, type Pic } from '@/lib/site';

/**
 * The Families opening. The photos stand in a circle around the page title and turn once as you scroll:
 * behind the word at the back, over it at the front, where the letters show again in white.
 * At the end the circle opens wide, onto one photo that fills the screen and the closing line.
 */
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => t * t * (3 - 2 * t);
/** The turn takes this much of the scroll, then the circle opens. */
const TURN = 0.84;

/** Where photo i of n stands. Used for the first render too, so the circle is there before any script runs. */
function stand(i: number, n: number, turn: number, open: number) {
  const a = (i / n - turn) * Math.PI * 2;
  const z = Math.cos(a);
  const s = 1 / (1 + (1 - z) * 0.72);
  // The word on the photo goes from black to white as the photo comes forward, so nothing jumps as it crosses.
  const white = Math.round(255 * ease(clamp(z * 2.6)));
  return {
    '--x': (Math.sin(a) * s * (1 + open * 2.6)).toFixed(4),
    '--y': ((1 - z) * s * -1 - open * 0.5 * z).toFixed(4),
    '--s': (s * (1 + open * 0.9 * clamp(z))).toFixed(4),
    '--shade': ease(clamp(z * 2.6)).toFixed(3),
    '--ink': `rgb(${white} ${white} ${white})`,
    zIndex: String(Math.round(50 + z * 40)),
    opacity: (clamp(0.35 + (z + 1) * 0.65) * (1 - clamp((open - 0.15) / 0.35))).toFixed(3),
  };
}

type Props = { word: string; heading: string; line: string; end: Pic; pics: Pic[]; children: React.ReactNode };

export default function Round({ word, heading, line, end, pics, children }: Props) {
  const root = useGlide(({ stage, p, look }) => {
    const turn = p / TURN;
    const open = ease(clamp((p - TURN + 0.06) / 0.16));
    stage.querySelectorAll<HTMLElement>('.sitter').forEach((node, i) => {
      const { zIndex, opacity, ...vars } = stand(i, pics.length, Math.min(1, turn) + look[0] * 0.008, open);
      for (const [k, v] of Object.entries(vars)) node.style.setProperty(k, v);
      node.style.zIndex = zIndex;
      node.style.opacity = opacity;
      node.style.visibility = Number(opacity) > 0 ? '' : 'hidden';
      node.toggleAttribute('data-front', Number(zIndex) > 50);
    });
    const ask = clamp(1 - p * 28);
    stage.style.setProperty('--ask', ask.toFixed(3));
    stage.style.setProperty('--ask-on', ask ? 'visible' : 'hidden');
    stage.style.setProperty('--word-on', (1 - clamp(open * 2)).toFixed(3));
    const last = clamp((open - 0.42) / 0.5);
    stage.style.setProperty('--line-on', last.toFixed(3));
    stage.style.setProperty('--end-on', last ? 'visible' : 'hidden');
  });

  return (
    <section ref={root} className="walk round" aria-label="Families, in a circle">
      <div className="stage">
        <h1 className="hush">{heading}</h1>
        <span className="round-word" aria-hidden="true">
          {word}
        </span>
        {pics.map((pic, i) => {
          const at = stand(i, pics.length, 0, 0);
          return (
            <Link
              key={pic.photo.src}
              className="sitter"
              href={pic.href}
              data-at={((i / pics.length) * TURN).toFixed(3)}
              data-front={Number(at.zIndex) > 50 ? '' : undefined}
              style={{ ...at, '--r': pic.photo.w / pic.photo.h } as unknown as React.CSSProperties}
            >
              <Image src={photoUrl(pic.photo)} alt={pic.alt} width={pic.photo.w} height={pic.photo.h} sizes="(max-aspect-ratio: 4 / 5) 80vw, 45vw" quality={82} loading="eager" fetchPriority={i ? 'low' : 'high'} />
              <span className="round-word" aria-hidden="true">
                {word}
              </span>
            </Link>
          );
        })}
        <Link className="round-end" href={end.href} data-at="1" style={{ '--at': end.at } as React.CSSProperties}>
          <Image src={photoUrl(end.photo)} alt={end.alt} width={end.photo.w} height={end.photo.h} sizes="(max-aspect-ratio: 4 / 5) 150vh, 100vw" quality={82} />
        </Link>
        <p className="round-line">{line}</p>
        <div className="scene-ask">{children}</div>
      </div>
    </section>
  );
}
