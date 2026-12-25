import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Data from '@/components/Data';
import Kern from '@/components/Kern';
import { More } from '@/components/MoreStories';
import PageHead from '@/components/PageHead';
import { coverOf, guides, venueStories } from '@/lib/content';
import { newGuides } from '@/lib/guides';
import { posts } from '@/lib/posts';
import { crumbs } from '@/lib/schema';
import { share } from '@/lib/share';
import { photoUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Wedding & Engagement Stories',
  description:
    'Weddings and engagements in Malibu, Los Angeles, Palos Verdes, Long Beach, Palm Springs and Napa Valley, plus posts on venues, weather, film and pricing.',
  alternates: { canonical: '/blog/' },
  openGraph: share(coverOf(venueStories.find((s) => s.slug === 'quail-ranch-wedding-simi-valley')!)!, 'A bride and groom at sunset in a field of tall grass'),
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
                <Image src={photoUrl(cover)} alt={cover.alt ?? s.name!} width={cover.w} height={cover.h} sizes="(max-width: 700px) 94vw, 60vw" loading={i < 2 ? 'eager' : 'lazy'} />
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
      <More title="Venues, weather and film" of={posts.map((p) => ({ href: `/blog/${p.slug}/`, name: p.name, cover: p.cover, alt: p.alt }))} />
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
      <Data of={crumbs(['Stories', '/blog/'])} />
    </>
  );
}
