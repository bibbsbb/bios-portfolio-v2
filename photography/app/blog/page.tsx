import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Kern from '@/components/Kern';
import PageHead from '@/components/PageHead';
import { coverOf, guides, venueStories } from '@/lib/content';
import { newGuides } from '@/lib/guides';
import { photoUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Wedding & Engagement Stories',
  description:
    'Weddings and engagements in Malibu, Los Angeles, Palos Verdes, Palm Springs and Napa Valley, plus guides to pricing, outfits and posing.',
  alternates: { canonical: '/blog/' },
};

export default function Stories() {
  return (
    <>
      <PageHead title="Stories">
        <p>Weddings and engagements, place by place, and a few guides for planning your own.</p>
      </PageHead>
      <ul className="stories">
        {venueStories.map((s, i) => {
          const cover = coverOf(s)!;
          return (
            <li key={s.slug}>
              <Link href={`/blog/${s.slug}/`}>
                <Image src={photoUrl(cover)} alt="" width={cover.w} height={cover.h} sizes="(max-width: 700px) 94vw, 60vw" loading={i < 2 ? 'eager' : 'lazy'} />
                <h2>
                  <Kern>{s.name!}</Kern>
                </h2>
                <p>
                  {s.kind === 'wedding' ? 'Wedding' : 'Engagement'} in {s.place}, {s.photoCount} photos
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
      <section className="guides">
        <h2>Guides</h2>
        <ul>
          {newGuides.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}/`}>
                <Kern>{g.name}</Kern>
              </Link>
            </li>
          ))}
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/blog/${g.slug}/`}>
                <Kern>{g.title}</Kern>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
