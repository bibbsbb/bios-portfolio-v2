import type { Metadata } from 'next';
import Data from '@/components/Data';
import { LightFinder } from '@/components/Light';
import PageHead from '@/components/PageHead';
import Questions from '@/components/Questions';
import Venues from '@/components/Venues';
import type { Question } from '@/lib/places';
import { crumbs } from '@/lib/schema';
import { SITE } from '@/lib/site';
import { spotHref, spots } from '@/lib/spots';
import { share } from '@/lib/share';

export const metadata: Metadata = {
  title: { absolute: 'Photoshoot Locations in Los Angeles and the South Bay' },
  description:
    'Places I have photographed around Los Angeles: Malaga Cove, Redondo Beach, El Segundo, downtown, Pasadena, Malibu and the desert, with light and permits.',
  alternates: { canonical: '/photoshoot-locations/' },
  openGraph: share(spots[0].cover, spots[0].alt),
};

const questions: Question[] = [
  {
    q: 'Which one is best for engagement photos?',
    a: [
      'Malaga Cove if you can’t decide. It has brick arches, a green path and a beach close together. For something with no people in it, go to the dunes or the forest.',
      [['Malaga Cove', '/photoshoot-locations/malaga-cove/']],
    ],
  },
  {
    q: 'Do we need a permit?',
    a: ['It depends on who runs the land. Each page here says what I found, and the permit guide puts them side by side.', [['the permit guide', '/guides/photo-permits-los-angeles/']]],
  },
  { q: 'Can we use a place that isn’t on the list?', a: 'Yes. Send me the place and I’ll look into the light and the rules before we settle on it.' },
];

export default function Locations() {
  return (
    <>
      <PageHead title="Photoshoot locations">
        <p>Places I’ve photographed around Los Angeles and the South Bay. Every picture here is mine, taken there.</p>
      </PageHead>
      <div className="guides-list">
        <Venues venues={spots.map(({ slug, name, line, cover, alt }) => ({ slug, name, place: line, cover, alt, href: spotHref(slug) }))} />
      </div>
      <div className="story-body">
        <h2>When the light is good</h2>
        <p>Pick your date to see when to start.</p>
        <LightFinder />
        <h2>Questions</h2>
        <Questions of={questions} />
      </div>
      <Data
        of={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: spots.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: SITE + spotHref(s.slug) })),
        }}
      />
      <Data of={crumbs(['Photoshoot locations', '/photoshoot-locations/'])} />
    </>
  );
}
