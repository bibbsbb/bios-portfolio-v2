'use client';

import Image from 'next/image';
import { useGlide } from '@/components/useGlide';

type Still = { src: string; w: number; h: number; alt: string };

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * The Maternity opening. The same corner of the studio twice, in black and white and in color. Scrolling lets the
 * sun in: slanted bars of light, like the ones on the floor, widen until the whole picture is in color.
 */
export default function Window({ title, dark, light, children }: { title: string; dark: Still; light: Still; children: React.ReactNode }) {
  const root = useGlide(({ stage, p }) => {
    const sun = clamp(p / 0.82);
    stage.style.setProperty('--sun', sun.toFixed(4));
    stage.toggleAttribute('data-lit', sun === 1);
    // The words are gone before the picture scrolls up under the menu.
    const words = clamp((0.92 - p) * 14);
    stage.style.setProperty('--ask', words.toFixed(3));
    stage.style.setProperty('--ask-on', words ? 'visible' : 'hidden');
    document.documentElement.dataset.ink = 'light';
  });
  return (
    <section ref={root} className="walk window" aria-label={title}>
      <div className="stage">
        <Image className="window-dark" src={dark.src} alt={dark.alt} width={dark.w} height={dark.h} sizes="(max-aspect-ratio: 4 / 5) 150vh, 100vw" quality={82} loading="eager" fetchPriority="high" />
        <Image className="window-light" src={light.src} alt={light.alt} width={light.w} height={light.h} sizes="(max-aspect-ratio: 4 / 5) 150vh, 100vw" quality={82} loading="eager" />
        <h1 className="window-title">{title}</h1>
        <div className="scene-ask">{children}</div>
      </div>
    </section>
  );
}
