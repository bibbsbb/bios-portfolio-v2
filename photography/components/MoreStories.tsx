import Image from 'next/image';
import Link from 'next/link';
import Kern from '@/components/Kern';
import { coverOf, type Story } from '@/lib/content';
import { photoUrl } from '@/lib/site';

/** Two stories side by side, at the end of a story or a place. */
export default function MoreStories({ of }: { of: Story[] }) {
  return (
    <nav className="more" aria-label="More stories">
      <h2>More stories</h2>
      <ul>
        {of.map((s) => {
          const c = coverOf(s)!;
          return (
            <li key={s.slug}>
              <Link href={`/blog/${s.slug}/`}>
                <Image src={photoUrl(c)} alt="" width={c.w} height={c.h} sizes="(max-width: 700px) 94vw, 46vw" />
                <span>
                  <Kern>{s.name!}</Kern>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
