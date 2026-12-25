import Image from 'next/image';
import Link from 'next/link';
import Kern from '@/components/Kern';
import { coverOf, type Story } from '@/lib/content';
import { photoUrl, type Photo } from '@/lib/site';

/** Two photos side by side, each a link, at the end of a page. */
export function More({ title, of }: { title: string; of: { href: string; name: string; cover: Photo; alt?: string }[] }) {
  return (
    <nav className="more" aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {of.map(({ href, name, cover: c, alt }) => (
          <li key={href}>
            <Link href={href}>
              <Image src={photoUrl(c)} alt={alt ?? c.alt ?? name} width={c.w} height={c.h} sizes="(max-width: 700px) 94vw, 46vw" />
              <span>
                <Kern>{name}</Kern>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Two stories, at the end of a story, a place or a guide. */
export default function MoreStories({ of }: { of: Story[] }) {
  return <More title="More stories" of={of.map((s) => ({ href: `/blog/${s.slug}/`, name: s.name!, cover: coverOf(s)! }))} />;
}
