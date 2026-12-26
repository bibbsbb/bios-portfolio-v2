import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import Deck from '@/components/Deck';
import { More } from '@/components/MoreStories';
import Wall from '@/components/Wall';
import { film, galleries, mac } from '@/lib/content';
import { mac as plan } from '@/lib/decks';
import { crumbs, gallery } from '@/lib/schema';
import { share } from '@/lib/share';

const PATH = '/portrait-branding/mac/';
const shots = mac[0].photos.map((p) => ({ ...p, alt: p.alt! }));

export const metadata: Metadata = {
  title: 'Mac, Editorial Portraits Over the Years',
  description: 'Mac and I have worked together for years. A few looks from our shoots: a white tank and blue jeans, all cream, denim, a black suit, and a red jumpsuit.',
  alternates: { canonical: PATH },
  openGraph: share(shots[0], shots[0].alt),
};

const words = {
  'White tank and blue jeans': { text: 'These are a few looks from our shoots. My favorites are the white tank with jeans, the all-cream look and the black suit.', links: [] },
  'The black suit': { text: 'Ten frames, one wooden box and the light from a window.', links: [] },
};

export default function Mac() {
  return (
    <article className="story">
      <Deck plan={plan} shots={shots} words={words} />
      <section className="story-all" id="photos">
        <h2>All the photos</h2>
        <Wall photos={shots} title="Mac" total={shots.length} />
        <p className="story-ask">
          <Link className="button" href="/contact/#fashion">
            Book a shoot
          </Link>
        </p>
      </section>
      <More
        title="More work"
        of={[
          { href: '/portrait-branding/', name: 'Editorial', cover: galleries.portraits[0].photos[1] },
          { href: '/film/', name: 'Film', cover: film[0].photos[0] },
        ]}
      />
      <Data of={gallery('Mac', PATH, mac)} />
      <Data of={crumbs(['Editorial', '/portrait-branding/'], ['Mac', PATH])} />
    </article>
  );
}
