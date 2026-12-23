import type { Metadata } from 'next';
import Data from '@/components/Data';
import PageHead from '@/components/PageHead';
import Venues from '@/components/Venues';
import { coverOf } from '@/lib/content';
import { newGuides } from '@/lib/guides';
import { GUIDE, story } from '@/lib/places';
import { crumbs } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Photo Guides',
  description:
    'Plain guides to planning photos in Los Angeles and the South Bay: wedding day timelines, family outfits, maternity, portraits, fashion briefs, drones and beach light.',
  alternates: { canonical: '/guides/' },
};

const COST = 'how-much-does-a-wedding-photographer-cost-2023';

export default function Guides() {
  const [timeline, ...rest] = newGuides.map(({ slug, name, line, cover }) => ({ slug, name, place: line, cover, href: `/guides/${slug}/` }));
  const engagement = { slug: 'engagement', name: 'Engagement sessions', place: 'From outfits to poses', cover: coverOf(story('vasquez-rocks-engagement'))!, href: GUIDE };
  const cost = { slug: COST, name: 'What a wedding photographer costs', place: 'What is included, and what to ask', cover: coverOf(story('the-adamson-house-wedding'))!, href: `/blog/${COST}/` };
  return (
    <>
      <PageHead title="Guides">
        <p>How to plan the day, what to wear and when the light is best.</p>
      </PageHead>
      <div className="guides-list">
        <Venues venues={[timeline, engagement, ...rest, cost]} />
      </div>
      <Data of={crumbs(['Guides', '/guides/'])} />
    </>
  );
}
