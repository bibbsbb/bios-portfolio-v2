import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import { LightFinder } from '@/components/Light';
import Moving from '@/components/Moving';
import PageHead from '@/components/PageHead';
import Questions from '@/components/Questions';
import Spread from '@/components/Spread';
import Venues from '@/components/Venues';
import { galleries } from '@/lib/content';
import type { Question } from '@/lib/places';
import { crumbs, service } from '@/lib/schema';
import { share } from '@/lib/share';
import type { Pic } from '@/lib/site';
import { spotHref, spots } from '@/lib/spots';

const BOOK = '/contact/#engagement';
const GUIDE = '/blog/an-engagement-session-guide-for-couples-from-outfits-to-poses/';
const ROCKS = '/blog/vasquez-rocks-engagement/';
const set = (id: string) => galleries.weddings.find((s) => s.id === id)!.photos;
const shot = (id: string, n: number, alt: string, href = `/weddings/photos/#${id}`): Pic => ({ photo: set(id)[n], href, alt });

export const metadata: Metadata = {
  title: 'Los Angeles Engagement Photographer',
  description:
    'Engagement photos in Los Angeles and the South Bay by Brandon Bibbins: beaches, wildflower hills, desert rocks and downtown, and how it works.',
  alternates: { canonical: '/engagements/' },
  openGraph: share(set('set-12')[2], 'A man spinning his partner in a yellow dress on a hillside of wildflowers'),
};

/** Spots whose cover shows a couple before the wedding day. The others are linked in the questions. */
const ELSEWHERE = ['el-segundo-beach', 'downtown-los-angeles', 'pasadena-city-hall'];
const forCouples = spots.filter((s) => !ELSEWHERE.includes(s.slug));

const questions: Question[] = [
  {
    q: 'When should we do it?',
    a: 'A few months before the wedding, so you can use the photos on the invitations or the website. On the day, we start about an hour and a half before sunset.',
  },
  {
    q: 'How long does it take?',
    a: 'Usually one to two hours.',
  },
  {
    q: 'What should we wear?',
    a: ['Solid colors that go together, and shoes you can walk in. The engagement guide has more.', [['engagement guide', GUIDE]]],
  },
  {
    q: 'We are not good in front of a camera. Is that a problem?',
    a: 'No. I give you direction, so you don’t have to know what to do. Forget the camera and look at each other.',
  },
  {
    q: 'Where else can we go?',
    a: [
      'I also take engagement photos in Manhattan Beach, where I meet clients, and I have notes on El Segundo, downtown Los Angeles and Pasadena City Hall. If you have a place of your own, tell me.',
      [
        ['engagement photos in Manhattan Beach', '/manhattan-beach-photographer/'],
        ['El Segundo', spotHref('el-segundo-beach')],
        ['downtown Los Angeles', spotHref('downtown-los-angeles')],
        ['Pasadena City Hall', spotHref('pasadena-city-hall')],
      ],
    ],
  },
  {
    q: 'Do we need a permit?',
    a: ['It depends on who runs the place. The permit guide lists the beaches, parks and cities I use.', [['permit guide', '/guides/photo-permits-los-angeles/']]],
  },
  {
    q: 'Can you photograph the proposal?',
    a: ['Yes. Read how to plan a proposal, then send me the place and the date.', [['how to plan a proposal', '/guides/how-to-plan-a-proposal/'], ['send me the place and the date', BOOK]]],
  },
];

export default function Engagements() {
  return (
    <>
      <PageHead title="Engagements">
        <p>Engagement photos in Los Angeles and the South Bay, at a place that means something to you or one of mine.</p>
        <p>
          <Link className="button" href={BOOK}>
            Book your engagement photos
          </Link>
        </p>
      </PageHead>
      <Moving>
        <Spread
          shape="strip"
          label="Out in the open"
          pics={[
            shot('set-12', 2, 'A man spinning his partner in a yellow dress on a hillside of wildflowers'),
            shot('set-2', 0, 'A couple kissing on the tilted rocks at Vasquez Rocks at sunset', ROCKS),
            shot('set-14', 2, 'A couple holding each other under a tree in golden light'),
          ]}
        />
        <Spread
          shape="row"
          label="By the water"
          pics={[shot('set-10', 0, 'A couple kissing in shallow water, the sun behind them'), shot('set-10', 1, 'A couple running through shallow water, holding hands')]}
        />
        <Spread
          shape="strip"
          label="On the trail"
          pics={[
            shot('set-13', 1, 'A couple holding each other on a sandy trail below a bluff'),
            shot('set-12', 1, 'A couple with their foreheads together, the sun between them'),
            shot('set-26', 1, 'A couple walking through tall grass in soft light'),
          ]}
        />
      </Moving>
      <section className="sitters">
        <h2>Where to go</h2>
        <p>These are places I have photographed. Each one has notes on the light and the permits.</p>
      </section>
      <div className="guides-list">
        <Venues venues={forCouples.map(({ slug, name, line, cover, alt }) => ({ slug, name, place: line, cover, alt, href: spotHref(slug) }))} />
      </div>
      <div className="facts">
        <section>
          <h2>Your light</h2>
          <div>
            <p>Start when the light turns soft, about an hour and a half before sunset.</p>
            <LightFinder />
          </div>
        </section>
        <section>
          <h2>Questions</h2>
          <Questions of={questions} />
          <p className="facts-go">
            <Link className="button" href={BOOK}>
              Book your engagement photos
            </Link>{' '}
            <Link href="/weddings/">Weddings</Link>{' '}
            <Link href={ROCKS}>An engagement at Vasquez Rocks</Link>{' '}
            <Link href="/blog/angeles-forest-engagement/">Forest engagement photos in the Angeles pines</Link>{' '}
            <Link href="/boudoir/bridal/">Bridal boudoir</Link>
          </p>
        </section>
      </div>
      <Data of={service('Engagement photography', '/engagements/')} />
      <Data of={crumbs(['Engagements', '/engagements/'])} />
    </>
  );
}
