import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import PageHead from '@/components/PageHead';
import Questions from '@/components/Questions';
import Venues from '@/components/Venues';
import type { Question } from '@/lib/places';
import { crumbs } from '@/lib/schema';
import { SITE } from '@/lib/site';
import { alsoAt, AREAS, venueList, venues } from '@/lib/venues';
import { share } from '@/lib/share';

export const metadata: Metadata = {
  title: { absolute: 'Los Angeles Wedding Venues I Have Photographed' },
  description:
    'Wedding venues in Los Angeles, Palos Verdes, Redondo Beach, Malibu, Pasadena and Orange County, photographed by Brandon Bibbins, with light and guest numbers.',
  alternates: { canonical: '/wedding-venues/' },
  openGraph: share(venues[0].cover, venues[0].alt),
};

const questions: Question[] = [
  {
    q: 'Which venues have an ocean view?',
    a: [
      'The Neighborhood Church, La Venta Inn, the Redondo Beach Historic Library, the Bel-Air Bay Club and Surf & Sand Resort. I compared the ones around Palos Verdes.',
      [
        ['The Neighborhood Church', '/wedding-venues/neighborhood-church-palos-verdes/'],
        ['La Venta Inn', '/blog/la-venta-inn-wedding/'],
        ['the Redondo Beach Historic Library', '/wedding-venues/redondo-beach-historic-library/'],
        ['the Bel-Air Bay Club', '/wedding-venues/bel-air-bay-club/'],
        ['Surf & Sand Resort', '/wedding-venues/surf-and-sand-laguna-beach/'],
        ['the ones around Palos Verdes', '/blog/ocean-view-wedding-venues-palos-verdes/'],
      ],
    ],
  },
  {
    q: 'Which one is best for a big wedding?',
    a: [
      'By the venues’ own numbers, the Langham Huntington, Calamigos Ranch and Saddlerock Ranch each have a space for 500 or more.',
      [
        ['the Langham Huntington', '/wedding-venues/langham-huntington-pasadena/'],
        ['Calamigos Ranch', '/wedding-venues/calamigos-ranch/'],
        ['Saddlerock Ranch', '/wedding-venues/saddlerock-ranch/'],
      ],
    ],
  },
  { q: 'Our venue isn’t on the list. Is that a problem?', a: 'No. Send me the name and I’ll look at the light and the rules before the day.' },
];

const id = (area: string) => area.toLowerCase().replace(/[^a-z]+/g, '-');

export default function WeddingVenues() {
  return (
    <>
      <PageHead title="Wedding venues">
        <p>Places where I’ve photographed weddings. Every picture is from a real wedding there, with what I’d plan around.</p>
      </PageHead>
      <nav className="venues-jump" aria-label="Areas">
        {AREAS.map((area) => (
          <a className="on" key={area} href={`#${id(area)}`}>
            {area}
          </a>
        ))}
      </nav>
      {AREAS.map((area) => (
        <section className="venues-area" id={id(area)} key={area}>
          <h2>{area}</h2>
          <Venues venues={venueList.filter((v) => v.area === area)} />
        </section>
      ))}
      <div className="story-body">
        <h2>And more</h2>
        <p>I have also photographed weddings at {alsoAt}.</p>
        <h2>Questions</h2>
        <Questions of={questions} />
        <p>
          <Link className="button" href="/contact/#wedding">
            Ask about your date
          </Link>
        </p>
      </div>
      <Data
        of={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: AREAS.flatMap((area) => venueList.filter((v) => v.area === area)).map((v, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: v.name,
            url: SITE + v.href,
          })),
        }}
      />
      <Data of={crumbs(['Wedding venues', '/wedding-venues/'])} />
    </>
  );
}
