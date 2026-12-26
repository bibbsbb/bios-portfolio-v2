import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Data from '@/components/Data';
import Linked from '@/components/Linked';
import Moving from '@/components/Moving';
import Questions from '@/components/Questions';
import Spread from '@/components/Spread';
import Window from '@/components/Window';
import { maternity } from '@/lib/content';
import type { Question } from '@/lib/places';
import { crumbs, pictures, service } from '@/lib/schema';
import { share } from '@/lib/share';
import type { Pic } from '@/lib/site';

const BOOK = '/contact/#family';
const GUIDE = '/guides/maternity-photo-guide/';
const still = (name: string, w: number, h: number, alt: string) => ({ src: `/images/maternity/${name}.jpg`, w, h, alt });
const light = still('maternity-photographer-los-angeles-studio-window-light', 2000, 1335, 'An expecting mother in a brown two-piece on a studio floor, eyes closed, sunlight from a tall window across the wall');
const dark = still('maternity-studio-window-light-black-and-white', 2000, 1335, 'The same mother looking into the camera, one hand on her head, in black and white');

export const metadata: Metadata = {
  title: { absolute: 'South Bay & Los Angeles Maternity Photographer' },
  description:
    'Maternity photographer in Manhattan Beach, El Segundo, Redondo Beach, Torrance and Los Angeles. In a window-lit studio, at home or on the beach.',
  alternates: { canonical: '/maternity/' },
  openGraph: share({ ...light, c: '' }, light.alt),
};

const shot = (id: string, n: number, alt: string, at?: string): Pic => ({
  photo: maternity.find((s) => s.id === id)!.photos[n],
  href: `/maternity/photos/#${id}`,
  alt,
  at,
});

/** One roll, in the order it was laid out. */
const roll = [
  'laughing, a hand on her belly',
  'smiling, both hands under her belly',
  'head back, hair in the air',
  'smiling over her shoulder',
  'eyes closed, two peace signs',
  'chin resting on her hands',
  'a hand along her chin',
  'laughing out loud, hands in her hair',
  'blowing a kiss',
];
const lace = roll.map((what, i) => still(`maternity-black-lace-${i + 1}`, 638, 638, `An expecting mother in a black lace dress, ${what}, in black and white`));

const questions: Question[] = [
  { q: 'When should I book?', a: ['Early, for a date between 28 and 34 weeks. With twins, plan sooner. The maternity guide has more.', [['maternity guide', GUIDE]]] },
  { q: 'Can my partner and kids be in the photos?', a: 'Yes. We can do some with everyone and some of you alone.' },
  { q: 'Studio, home or beach?', a: 'The studio is quiet and simple, with a chair close by. Home is the easiest. The beach has the best light, but it can be windy.' },
  { q: 'What should I bring?', a: 'Water, a snack, flat shoes and a warm layer. Wear loose clothes on the way, because tight waistbands leave marks. Bring one small thing for the baby if you want it in a photo.' },
  {
    q: 'What should everyone else wear?',
    a: ['Solid colors that go with yours. There is more in the family photo guide.', [['the family photo guide', '/guides/what-to-wear-for-family-photos/']]],
  },
  { q: 'Do we need a permit for the beach?', a: 'A paid shoot on the sand can need one, and it depends on the beach. Ask me early and we will sort it out before the date is set.' },
  { q: 'What if the baby comes early?', a: 'Look after yourselves first. Write to me when you are ready, and we will photograph the baby instead.' },
];

export default function Maternity() {
  return (
    <div className="page-moves">
      <Window title="Maternity" dark={dark} light={light}>
        <Link className="button" href={BOOK}>
          Book a session
        </Link>
        <p>Los Angeles and the South Bay</p>
      </Window>

      <section className="sitters">
        <h2>In the studio or by the sea</h2>
        <p>Window light, flowing fabric or the beach at sunset.</p>
      </section>

      <Moving>
        <Spread
          shape="row"
          label="In white"
          pics={[
            shot('arch', 1, 'An expecting mother in white, a shirt off her shoulders, beside tall green leaves'),
            shot('arch', 0, 'An expecting mother in white knit standing in a white archway'),
          ]}
        />
        <Spread
          shape="wide"
          label="At sunset"
          pics={[
            shot('sea', 0, 'An expecting mother in a long pale dress standing in the ocean at sunset'),
          ]}
        />
        <Spread
          shape="row"
          label="The two of you"
          pics={[
            shot('set-1', 0, 'An expecting couple sitting close in warm window light, both laughing'),
            shot('set-1', 1, 'The same couple standing by a curtain, a kiss on the forehead'),
          ]}
        />
        <Spread
          shape="strip"
          label="In flowing fabric"
          pics={[
            shot('silk', 0, 'An expecting mother wrapped in white fabric that flies up behind her, on black'),
            shot('peach', 0, 'An expecting mother in a long cream gown, the fabric lifting behind her on deep blue'),
            shot('tulle', 0, 'An expecting mother in sheer white fabric circling around her, on black'),
          ]}
        />
        <section className="sheet sheet-tiles" aria-label="One roll in black lace">
          {roll.map((what, i) => (
            <div key={what} style={{ '--i': i } as React.CSSProperties}>
              <Image src={lace[i].src} alt={lace[i].alt} width={638} height={638} sizes="34vw" />
            </div>
          ))}
        </section>
        <Spread
          shape="strip"
          label="On the beach"
          pics={[
            shot('set-7', 1, 'An expecting couple holding hands in the waves beside tall rocks, the sun low behind them', '78% 50%'),
            shot('set-2', 1, 'An expecting mother in white lace and a flower crown on a pebble beach at sunset'),
            shot('yellow', 0, 'An expecting mother in a long yellow gown on a bluff above the ocean'),
          ]}
        />
        <Spread
          shape="row"
          label="Last light"
          pics={[
            shot('dusk', 0, 'An expecting mother in outline against a cloudy sunset, looking down at her belly'),
            shot('set-2', 0, 'An expecting couple barefoot on the sand, holding each other'),
          ]}
        />
      </Moving>

      <div className="facts">
        <section>
          <h2>What to wear</h2>
          <ul>
            <li>Something close to the body, so the shape shows.</li>
            <li>A long, light dress for the beach.</li>
            <li>A shirt, a knit or denim for the studio.</li>
          </ul>
        </section>
        <section>
          <h2>Where we shoot</h2>
          <ul>
            <li>In a studio, by the window.</li>
            <li>At your home, in the rooms you already love.</li>
            <li>On the beach, starting about an hour and a half before sunset.</li>
          </ul>
          <Linked>
            {[
              'I work in Manhattan Beach, El Segundo, Redondo Beach, Torrance, Palos Verdes and across Los Angeles. The South Bay guide has the best hour for every month.',
              [
                ['Manhattan Beach', '/manhattan-beach-photographer/'],
                ['El Segundo', '/el-segundo-photographer/'],
                ['Redondo Beach', '/redondo-beach-photographer/'],
                ['Torrance', '/torrance-photographer/'],
                ['Palos Verdes', '/palos-verdes-photographer/'],
                ['Los Angeles', '/los-angeles-photographer/'],
                ['South Bay guide', '/guides/south-bay-beach-photos/'],
              ],
            ]}
          </Linked>
        </section>
        <section>
          <h2>Questions</h2>
          <Questions of={questions} />
          <p className="facts-go">
            <Link className="button" href={BOOK}>
              Book a session
            </Link>{' '}
            <Link href="/maternity/photos/">More maternity photos</Link>{' '}
            <Link href={GUIDE}>Maternity photo guide</Link>{' '}
            <Link href="/maternity-family/">Families</Link>
          </p>
        </section>
      </div>
      <Data of={service('Maternity photography', '/maternity/')} />
      <Data of={pictures([light, dark, ...lace].map((photo) => ({ photo })))} />
      <Data of={crumbs(['Maternity', '/maternity/'])} />
    </div>
  );
}
