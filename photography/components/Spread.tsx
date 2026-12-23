import Image from 'next/image';
import Link from 'next/link';
import { photoUrl, SIZES, type Pic } from '@/lib/site';

/** One magazine spread on a page, each photo linked to its gallery or story. Sits inside <Moving>. */
export default function Spread({ shape, label, pics }: { shape: keyof typeof SIZES; label: string; pics: Pic[] }) {
  return (
    <section className={`sheet sheet-${shape}`} aria-label={label}>
      {pics.map(({ photo: p, alt, href, at }) => (
        <Link key={p.src} href={href} style={{ '--r': p.w / p.h } as React.CSSProperties}>
          <Image src={photoUrl(p)} alt={alt} width={p.w} height={p.h} sizes={SIZES[shape]} quality={82} style={at ? { objectPosition: at } : undefined} />
        </Link>
      ))}
    </section>
  );
}
