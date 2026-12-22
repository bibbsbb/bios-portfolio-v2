import Image from 'next/image';
import Link from 'next/link';
import Kern from '@/components/Kern';
import { photoUrl, type Photo } from '@/lib/site';

type PaneProps = { photo: Photo; alt: string; href: string; at?: string; lead?: boolean; wide?: boolean; first?: boolean };

/** One photo in a slide. Upright screens show only the `lead` photo. `at` is the part to keep in view. */
export function Pane({ photo, alt, href, at = '50% 25%', lead, wide, first }: PaneProps) {
  return (
    <Link className="pane" href={href} data-lead={lead || undefined} style={{ '--at': at } as React.CSSProperties}>
      <Image
        src={photoUrl(photo)}
        alt={alt}
        width={photo.w}
        height={photo.h}
        sizes={`(max-aspect-ratio: 4 / 5) ${Math.round((photo.w / photo.h) * 100)}vh, ${wide ? '100vw' : '60vw'}`}
        quality={82}
        loading={first ? 'eager' : 'lazy'}
        fetchPriority={first ? 'high' : undefined}
      />
    </Link>
  );
}

/** The page title on its first slide, with the way to book and the area under it. */
export function Opening({ title, ask, href, where }: { title: string; ask: string; href: string; where: string }) {
  return (
    <>
      <h1 className="slide-title">
        <span className="slide-line">
          <Kern>{title}</Kern>
        </span>
      </h1>
      <div className="slide-ask">
        <Link className="button" href={href}>
          {ask}
        </Link>
        <p>{where}</p>
      </div>
    </>
  );
}
