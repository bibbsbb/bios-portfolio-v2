import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import Deck from '@/components/Deck';
import Questions from '@/components/Questions';
import { Opening, Pane } from '@/components/Slides';
import Venues from '@/components/Venues';
import { Press, Quotes } from '@/components/Words';
import { coverOf, galleries, photosOf, stories, venueStories } from '@/lib/content';
import type { Question } from '@/lib/places';
import { crumbs, service } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Los Angeles Wedding Photographer',
  description:
    'Weddings and engagements in Los Angeles, El Segundo, Manhattan Beach, Redondo Beach, Torrance, Palos Verdes and Malibu, on film and digital. Now booking 2027.',
  alternates: { canonical: '/weddings/' },
};

const ALL = '/weddings/photos/';
const BOOK = '/contact/#wedding';
const questions: Question[] = [
  {
    q: 'Where do you photograph weddings?',
    a: [
      'Los Angeles, El Segundo, Manhattan Beach, Redondo Beach, Torrance, Palos Verdes and Malibu. I have also photographed weddings in Pasadena, Orange County, Santa Barbara, Palm Springs and Napa Valley. See the venues.',
      [
        ['Los Angeles', '/los-angeles-photographer/'],
        ['El Segundo', '/el-segundo-photographer/'],
        ['Manhattan Beach', '/manhattan-beach-photographer/'],
        ['Redondo Beach', '/redondo-beach-photographer/'],
        ['Torrance', '/torrance-photographer/'],
        ['Palos Verdes', '/palos-verdes-photographer/'],
        ['See the venues', '/wedding-venues/'],
      ],
    ],
  },
  {
    q: 'How much does it cost?',
    a: ['Every wedding gets its own quote. Send me the date, the place and the hours you need.', [['Send me the date', BOOK]]],
  },
  { q: 'Do you shoot film?', a: 'Yes. Medium format film, 35mm film and digital, whichever suits the picture.' },
  {
    q: 'When should we take engagement photos?',
    a: [
      'A few months before the wedding, starting about an hour and a half before sunset. Sessions usually last one to two hours. There is more in the engagement guide.',
      [['engagement guide', '/blog/an-engagement-session-guide-for-couples-from-outfits-to-poses/']],
    ],
  },
  { q: 'Can you make an album?', a: 'Yes. I can turn your photos into a personalized book or custom wall art.' },
];
type Look = { alt: string; at?: string; lead?: boolean; wide?: boolean; first?: boolean };
/** A photo from the gallery, linked to its place there. */
const Shot = ({ id, n, ...look }: Look & { id: string; n: number }) => (
  <Pane photo={galleries.weddings.find((s) => s.id === id)!.photos[n]} href={`${ALL}#${id}`} {...look} />
);
/** A photo from a full wedding story, linked to that story. */
const Scene = ({ slug, n, ...look }: Look & { slug: string; n: number }) => (
  <Pane photo={photosOf(stories.find((s) => s.slug === slug)!)[n]} href={`/blog/${slug}/`} lead wide {...look} />
);

export default function Weddings() {
  // Full weddings only, so the list fits on one screen.
  const venues = venueStories.filter((s) => s.kind === 'wedding' && s.photoCount > 20).flatMap((s) => {
    const cover = coverOf(s);
    return cover && s.name && s.place ? [{ slug: s.slug, name: s.name, place: s.place, cover }] : [];
  });

  return (
    <Deck>
      <section className="slide slide-window" data-ink="light" aria-label="Weddings">
        <Scene slug="the-adamson-house-wedding" n={29} first at="38% 50%" alt="A bride under a veil lifted wide by the wind, in black and white" />
        <Opening title="Weddings" ask="Book your wedding" href={BOOK} where="Los Angeles and the South Bay" />
      </section>

      <section className="slide slide-split" aria-label="At sunset">
        <Shot id="set-3" n={0} at="50% 60%" alt="A couple walking hand in hand through tall grass above the hills at sunset" />
        <Shot id="set-3" n={2} lead at="50% 60%" alt="The groom lifting the bride for a kiss, hills glowing behind them" />
      </section>

      <section className="slide slide-split" data-ink="light" aria-label="In the garden">
        <Shot id="set-29" n={0} lead at="50% 60%" alt="Two grooms, one seated on a blue velvet sofa in purple and one standing in a long white robe, flowers in front of them" />
        <Shot id="set-29" n={1} at="50% 75%" alt="Two grooms facing each other at their ceremony in front of a green garden wall lit in blue" />
      </section>

      <section className="slide slide-rise" data-ink="light" aria-label="Chubi and Carl">
        <Shot id="set-30" n={0} at="50% 35%" alt="Chubi in a purple tunic and green cap, sunlight falling through the trees behind him" />
        <Shot id="set-30" n={2} lead at="50% 30%" alt="Chubi and Carl kissing in the garden on their wedding day" />
        <Shot id="set-30" n={1} at="50% 35%" alt="Carl in a long white robe among green plants and purple flowers" />
      </section>

      <section className="slide slide-split" data-ink="light" aria-label="Before the ceremony">
        <Shot id="set-27" n={0} lead alt="A bride in a lace dress in profile against a bright window, in black and white" />
        <Shot id="set-20" n={0} at="50% 40%" alt="A bride in lace sleeves, hands folded, in black and white" />
      </section>

      <section className="slide slide-sheet credits words" aria-label="How I shoot">
        <div>
          <p>
            I shoot weddings with a documentary focus: the invitations, the flowers, the first look, the dance floor. I
            keep it relaxed for you, your families and the other vendors.
          </p>
        </div>
        <Press />
      </section>

      <section className="slide slide-window" aria-label="The two of you">
        <Scene slug="millwick-wedding-venue" n={59} at="53.5% 60%" alt="A bride and groom walking away hand in hand up a wide concrete ramp, in black and white" />
      </section>

      <section className="slide slide-rise" aria-label="Portraits of the day">
        <Shot id="set-4" n={0} alt="A bride from behind on a green and white porch, bouquet at her side" />
        <Shot id="set-4" n={2} lead alt="A bride in a sheer lace top looking straight at the camera" />
        <Shot id="set-11" n={2} at="40% 50%" alt="A bride with an autumn bouquet beside a white horse" />
      </section>

      <section className="slide slide-sheet" aria-label="Wedding places">
        <Venues venues={venues} />
      </section>

      <section className="slide slide-window" data-ink="light" aria-label="Your friends">
        <Scene slug="the-adamson-house-wedding" n={25} at="48.5% 50%" alt="A bride and her bridesmaids in bright dresses walking beside a pool under a tiled roof" />
      </section>

      <section className="slide slide-split" aria-label="By the ocean">
        <Shot id="set-28" n={0} at="50% 60%" alt="A couple in white holding each other on the beach at sunset" />
        <Shot id="set-28" n={2} lead at="50% 60%" alt="The groom spinning the bride at the edge of the water" />
      </section>

      <section className="slide slide-window" data-ink="light" aria-label="After dark">
        <Scene slug="millwick-wedding-venue" n={77} at="55.5% 60%" alt="A bride and groom kissing on two armchairs in front of a large lit mirror" />
      </section>

      <section className="slide slide-sheet credits words" aria-label="Questions">
        <h2>Questions</h2>
        <Questions of={questions} />
        <Data of={service('Wedding and engagement photography', '/weddings/')} />
        <Data of={crumbs(['Weddings', '/weddings/'])} />
      </section>

      <section className="slide slide-sheet credits words" aria-label="What couples say">
        <Quotes show={2} />
        <p className="words-go">
          <Link className="button" href={BOOK}>
            Book your wedding
          </Link>
          <Link className="on" href={ALL}>
            All the wedding photos
          </Link>
          <Link className="on" href="/wedding-venues/">
            Wedding venues I know
          </Link>
          <Link className="on" href="/boudoir/">
            Bridal boudoir
          </Link>
          <Link className="on" href="/guides/wedding-day-photo-timeline/">
            Plan your photo timeline
          </Link>
        </p>
      </section>
    </Deck>
  );
}
