import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import PageHead from '@/components/PageHead';
import Venues from '@/components/Venues';
import { coverOf } from '@/lib/content';
import { newGuides } from '@/lib/guides';
import { GUIDE, story } from '@/lib/places';
import { crumbs } from '@/lib/schema';
import { share } from '@/lib/share';

export const metadata: Metadata = {
  title: 'Photo Guides',
  description:
    'Guides to planning photos in Los Angeles and the South Bay: wedding timelines, permits, proposals, family outfits, maternity, portraits, drones and beach light.',
  alternates: { canonical: '/guides/' },
  openGraph: share(newGuides[0].cover, newGuides[0].alt),
};

const COST = 'how-much-does-a-wedding-photographer-cost-2023';

export default function Guides() {
  const [timeline, ...rest] = newGuides.map(({ slug, name, line, cover }) => ({ slug, name, place: line, cover, href: `/guides/${slug}/` }));
  const engagement = { slug: 'engagement', name: 'Engagement sessions', place: 'From outfits to poses', cover: coverOf(story('vasquez-rocks-engagement'))!, href: GUIDE };
  const cost = { slug: COST, name: 'What a wedding photographer costs', place: 'What is included, and what to ask', cover: coverOf(story('virginia-country-club-wedding'))!, href: `/blog/${COST}/` };
  return (
    <>
      <PageHead title="Guides">
        <p>
          How to plan the day, what to wear and when the light is best. Looking for a place? See the{' '}
          <Link href="/photoshoot-locations/">photoshoot locations</Link> and{' '}
          <Link href="/wedding-venues/">wedding venues</Link>.
        </p>
      </PageHead>
      <div className="guides-list">
        <Venues venues={[timeline, engagement, ...rest, cost]} />
      </div>
      <Data of={crumbs(['Guides', '/guides/'])} />
    </>
  );
}
