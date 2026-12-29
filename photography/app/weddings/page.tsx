import type { Metadata } from 'next';
import Link from 'next/link';
import Aisle from '@/components/Aisle';
import Data from '@/components/Data';
import Moving from '@/components/Moving';
import Questions from '@/components/Questions';
import Spread from '@/components/Spread';
import Venues from '@/components/Venues';
import Praise from '@/components/couple/Praise';
import { Press } from '@/components/Words';
import { WEDDINGS } from '@/lib/praise';
import { coverOf, galleries, photosOf, stories, venueStories } from '@/lib/content';
import type { Question } from '@/lib/places';
import { crumbs, service } from '@/lib/schema';
import { share } from '@/lib/share';
import type { Pic } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Los Angeles Wedding Photographer',
  description:
    'Weddings in Los Angeles, El Segundo, Manhattan Beach, Redondo Beach, Torrance, Palos Verdes and Malibu, on film and digital. Now booking 2027.',
  alternates: { canonical: '/weddings/' },
  openGraph: share(coverOf(stories.find((s) => s.slug === 'the-odonnell-house-wedding-palm-springs')!)!, 'A bride and groom kissing in a desert garden, her long veil lifted by the wind beside pink bougainvillea'),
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
        ['Palm Springs', '/blog/the-odonnell-house-wedding-palm-springs/'],
        ['Napa Valley', '/blog/meadowood-napa-valley-wedding/'],
        ['See the venues', '/wedding-venues/'],
      ],
    ],
  },
  {
    q: 'How much does it cost?',
    a: ['Every wedding gets its own quote. Send me the date, the place and the hours you need.', [['Send me the date', BOOK]]],
  },
  {
    q: 'Have your weddings been published?',
    a: [
      'Yes. Style Me Pretty published Jon M. Chu and Kristin Hodge’s wedding in Napa Valley, with photos by Meg Sexton Photography and me. The rest is on the press page.',
      [
        ['Jon M. Chu and Kristin Hodge’s wedding', '/blog/meadowood-napa-valley-wedding/'],
        ['press page', '/press/'],
      ],
    ],
  },
  {
    q: 'Do you shoot film?',
    a: ['Yes. Medium format film, 35mm film and digital, whichever suits the picture. See the film contact sheets.', [['See the film contact sheets', '/film/']]],
  },
  {
    q: 'When should we take engagement photos?',
    a: [
      'A few months before the wedding, starting about an hour and a half before sunset. Sessions usually last one to two hours. There is more on the engagement page.',
      [['engagement page', '/engagements/']],
    ],
  },
  { q: 'Can you make an album?', a: 'Yes. I can turn your photos into a personalized book or custom wall art.' },
];
/** A photo from the gallery, linked to its place there. */
const shot = (id: string, n: number, alt: string, at?: string): Pic => ({
  photo: galleries.weddings.find((s) => s.id === id)!.photos[n],
  href: `${ALL}#${id}`,
  alt,
  at,
});
/** A photo from a full wedding story, linked to that story. */
const scene = (slug: string, n: number, alt: string, at?: string): Pic => ({
  photo: photosOf(stories.find((s) => s.slug === slug)!)[n],
  href: `/blog/${slug}/`,
  alt,
  at,
});

const aisle: [Pic, Pic][] = [
  [
    shot('set-27', 1, 'A bride in a lace dress and veil, head bowed, against a bright window, in black and white'),
    shot('set-19', 0, 'A groom in a navy suit fastening his jacket on a green lawn'),
  ],
  [
    shot('set-11', 2, 'A bride with an autumn bouquet beside a white horse'),
    shot('set-31', 1, 'A groom in a tall black cap and glasses, in profile, in black and white'),
  ],
  [
    shot('set-30', 2, 'Two grooms kissing in the garden on their wedding day'),
    shot('set-1', 2, 'A bride and groom holding hands in front of a wall of pink bougainvillea'),
  ],
  [
    shot('set-3', 2, 'A groom lifting his bride for a kiss, hills glowing behind them'),
    shot('set-15', 1, 'A bride and groom laughing as they walk down a garden path'),
  ],
  [
    shot('set-28', 2, 'A groom spinning his bride at the edge of the water at sunset'),
    shot('set-4', 2, 'A bride in a sheer lace top looking straight at the camera'),
  ],
];

export default function Weddings() {
  const venues = venueStories.filter((s) => s.kind === 'wedding' && s.photoCount > 16).flatMap((s) => {
    const cover = coverOf(s);
    return cover && s.name && s.place ? [{ slug: s.slug, name: s.name, place: s.slug === 'wayfarers-chapel-wedding' ? `${s.place}, now closed` : s.place, cover }] : [];
  });

  return (
    <div className="page-moves">
      <Aisle
        title={['Wed', 'dings']}
        heading="Weddings, photographed in Los Angeles and the South Bay"
        door={scene('the-adamson-house-wedding', 33, 'A bride under a veil lifted wide by the wind, in black and white', '38% 50%')}
        pairs={aisle}
        end={scene('millwick-wedding-venue', 44, 'A bride and groom walking away hand in hand up a wide concrete ramp, in black and white', '53.5% 60%')}
      >
        <Link className="button" href={BOOK}>
          Book your wedding
        </Link>
        <p>Los Angeles and the South Bay</p>
      </Aisle>

      <section className="sitters">
        <h2>How I shoot</h2>
        <p>
          I shoot weddings with a documentary focus: the invitations, the flowers, the first look, the dance floor. I
          keep it relaxed for you, your families and the other vendors.
        </p>
      </section>

      <Praise quotes={WEDDINGS} weddings />

      <Moving>
        <Spread
          shape="wide"
          label="The wedding party"
          pics={[scene('la-arboretum-wedding', 25, 'Sydney and Jason kissing on a lawn as their wedding party runs past in a blur, mountains behind them', '66% 50%')]}
        />
        <Spread
          shape="strip"
          label="Sydney and Jason"
          pics={[
            scene('la-arboretum-wedding', 53, 'Sydney and Jason smiling under her veil, in black and white'),
            scene('la-arboretum-wedding', 0, 'Sydney laughing at the camera as Jason leans his forehead against hers'),
            scene('la-arboretum-wedding', 23, 'Sydney and Jason from behind, holding hands, in black and white'),
          ]}
        />
        <Spread
          shape="row"
          label="In green and gray"
          pics={[
            scene('la-arboretum-wedding', 27, 'Sydney and her friends in shades of green, laughing as they walk down a tree-lined road'),
            scene('la-arboretum-wedding', 28, 'Jason in a white suit with six friends in gray suits and a green dress'),
          ]}
        />
        <Spread
          shape="strip"
          label="Chubi and Carl"
          pics={[
            shot('set-30', 0, 'Chubi in a purple tunic and green cap, sunlight falling through the trees behind him'),
            shot('set-29', 0, 'Chubi seated on a blue velvet sofa and Carl standing in a long white robe, flowers in front of them'),
            shot('set-30', 1, 'Carl in a long white robe among green plants and purple flowers'),
          ]}
        />
        <Spread
          shape="wide"
          label="Your friends"
          pics={[scene('the-adamson-house-wedding', 29, 'A bride and her bridesmaids in bright dresses walking beside a pool under a tiled roof', '48.5% 50%')]}
        />
        <Spread
          shape="left"
          label="Before the ceremony"
          pics={[
            shot('set-20', 0, 'A bride in lace sleeves, hands folded, in black and white'),
            shot('set-20', 1, 'A bride and her mother in a doorway, seen against the light, in black and white'),
            shot('set-20', 2, 'The buttoned back of a lace wedding dress under a long veil, in black and white'),
          ]}
        />
      </Moving>

      <Press />
      <Venues venues={venues} />

      <Moving>
        <Spread
          shape="wide"
          label="By the swing"
          pics={[shot('set-34', 1, 'A groom in a pale pink suit kissing his smiling bride on the temple beside a rope swing, in golden light', '44% 45%')]}
        />
        <Spread
          shape="left"
          label="At sunset"
          pics={[
            shot('set-34', 0, 'A couple cheek to cheek at sunset, her veil sweeping across them'),
            shot('set-3', 0, 'A couple walking hand in hand through tall grass above the hills at sunset'),
            shot('set-28', 0, 'A couple in white holding each other on the beach at sunset'),
          ]}
        />
        <Spread
          shape="strip"
          label="In the forest"
          pics={[
            shot('set-32', 0, 'A bride and groom crossing a small footbridge hand in hand, sunlight coming through very tall trees'),
            shot('set-32', 1, 'A bride and groom forehead to forehead among dark trees, in black and white'),
            shot('set-32', 2, 'A groom twirling his bride in a patch of sun under a great dark arch', '50% 100%'),
          ]}
        />
        <Spread
          shape="wide"
          label="Napa Valley"
          pics={[scene('meadowood-napa-valley-wedding', 44, 'A wedding ceremony on a wide lawn under very tall trees at Meadowood in Napa Valley', '50% 70%')]}
        />
        <Spread
          shape="wide"
          label="After dark"
          pics={[scene('millwick-wedding-venue', 49, 'A bride and groom kissing on two armchairs in front of a large lit mirror', '55.5% 60%')]}
        />
      </Moving>

      <div className="facts">
        <section>
          <h2>Questions</h2>
          <Questions of={questions} />
          <p className="facts-go">
            <Link className="button" href={BOOK}>
              Book your wedding
            </Link>{' '}
            <Link href={ALL}>All the wedding photos</Link>{' '}
            <Link href="/engagements/">Engagement photos</Link>{' '}
            <Link href="/guides/wedding-photography-cost-los-angeles/">What wedding photography costs</Link>{' '}
            <Link href="/boudoir/bridal/">Bridal boudoir</Link>{' '}
            <Link href="/guides/wedding-day-photo-timeline/">Plan your photo timeline</Link>
          </p>
        </section>
      </div>
      <Data of={service('Wedding photography', '/weddings/')} />
      <Data of={crumbs(['Weddings', '/weddings/'])} />
    </div>
  );
}
