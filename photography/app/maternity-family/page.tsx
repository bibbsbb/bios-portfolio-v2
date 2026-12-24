import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import Linked from '@/components/Linked';
import Moving from '@/components/Moving';
import Questions from '@/components/Questions';
import Round from '@/components/Round';
import Spread from '@/components/Spread';
import { galleries } from '@/lib/content';
import type { Question } from '@/lib/places';
import { crumbs, service } from '@/lib/schema';
import { share } from '@/lib/share';
import type { Pic } from '@/lib/site';

export const metadata: Metadata = {
  title: 'South Bay & Los Angeles Family Photographer',
  description:
    'Family photographer in Manhattan Beach, El Segundo, Redondo Beach, Torrance and Los Angeles. Sessions at the beach, in the studio or in your own yard.',
  alternates: { canonical: '/maternity-family/' },
  openGraph: share(galleries.families[0].photos[0], 'An expecting couple sitting close in warm window light, both laughing'),
};

const ALL = '/maternity-family/photos/';
const BOOK = '/contact/#family';
const where = [
  ['Manhattan Beach', '/manhattan-beach-photographer/', 'The sand a little way from the pier, where there is room to run.'],
  ['El Segundo', '/el-segundo-photographer/', 'A quiet street, your own yard, or a beach with fewer people on it.'],
  ['Redondo Beach', '/redondo-beach-photographer/', 'Tall trees at Wilderness Park, the beach, or the lawn above the ocean in Veterans Park.'],
  ['Torrance', '/torrance-photographer/', 'Your house, or open sand with the Palos Verdes hills behind you.'],
  ['Palos Verdes', '/palos-verdes-photographer/', 'Cliffs, stone stairs and the ocean below.'],
  ['Los Angeles', '/los-angeles-photographer/', 'In the studio, or out in the city.'],
];
const questions: Question[] = [
  { q: 'What should we wear?', a: ['Solid colors that go together, and shoes the kids can run in. The family guide has more.', [['family guide', '/guides/what-to-wear-for-family-photos/']]] },
  { q: 'Do you photograph maternity too?', a: ['Yes, in the studio, at home or on the beach. See the maternity page.', [['the maternity page', '/maternity/']]] },
  { q: 'What time of day is best?', a: 'Outdoors, about an hour and a half before sunset, when the light is soft and warm.' },
  { q: 'Do we need a permit for the beach?', a: ['A paid shoot on the sand can need one, and it depends on the beach. The South Bay guide lists them. Ask me before you pick.', [['The South Bay guide', '/guides/south-bay-beach-photos/']]] },
  { q: 'What if the weather is bad?', a: 'We move the session to a better day.' },
];
const shot = (id: string, n: number, alt: string, at?: string): Pic => ({
  photo: galleries.families.find((s) => s.id === id)!.photos[n],
  href: `${ALL}#${id}`,
  alt,
  at,
});

/** In the order they come round. The first one opens the page. */
const circle = [
  shot('set-1', 0, 'An expecting couple sitting close in warm window light, both laughing'),
  shot('woods-1', 2, 'An expecting mother holding her laughing son under tall trees'),
  shot('set-6', 0, 'A mother walking through a garden with a toddler on her arm and her son by the hand'),
  shot('beach-1', 0, 'A dad holding his toddler high over his head at the beach, the mom reaching up for him'),
  shot('set-2', 0, 'An expecting couple barefoot on the sand, holding each other'),
  shot('set-6', 2, 'A boy in a denim jacket sitting on stone steps, smiling'),
  shot('set-5', 1, 'Parents running across the lawn with their daughter between them'),
  shot('set-6', 1, 'A toddler in a green romper and leopard boots on stone steps'),
];

export default function Families() {
  return (
    <div className="page-moves">
      <Round
        word="FAMILIES"
        heading="Families, photographed in Los Angeles and the South Bay"
        line="Bring the kids as they are."
        end={shot('set-0', 0, 'A mother holding a toddler while her older daughter hugs her, in a field of dry grass', '50% 60%')}
        pics={circle}
      >
        <Link className="button" href={BOOK}>
          Book a session
        </Link>
        <p>Los Angeles and the South Bay</p>
      </Round>

      <section className="sitters">
        <h2>Sessions</h2>
        <p>Family sessions around the South Bay and Los Angeles, in the studio, on the sand or under the trees.</p>
        <Link className="on" href="/maternity/">
          Expecting? See maternity
        </Link>
      </section>

      <Moving>
        <Spread
          shape="row"
          label="Under the trees"
          pics={[
            shot('woods-1', 0, 'A boy running ahead of his parents under tall trees, all of them laughing'),
            shot('woods-1', 1, 'Parents kissing their son on both cheeks among the trees'),
          ]}
        />
        <Spread
          shape="row"
          label="Expecting"
          pics={[
            shot('expecting-1', 0, 'An expecting mother leaning back against her partner on a low wicker sofa, his arms around her belly'),
            shot('expecting-1', 1, 'An expecting mother on her partner’s lap, foreheads together, big green leaves behind them'),
          ]}
        />
        <Spread
          shape="row"
          label="Held close"
          pics={[
            shot('woods-3', 0, 'Parents holding their son between them in soft light under the trees'),
            shot('woods-3', 1, 'A boy in a cardigan running toward the camera while his parents kiss behind him'),
          ]}
        />
        <Spread shape="wide" label="At home" pics={[shot('set-5', 0, 'Parents swinging their daughter between them on the lawn, a baby on the mother’s arm', '50% 50%')]} />
      </Moving>

      <div className="facts">
        <section>
          <h2>Where we shoot</h2>
          <ul>
            {where.map((w) => (
              <li key={w[0]}>
                <Link href={w[1]}>{w[0]}</Link>. {w[2]}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>With small children</h2>
          <Linked>
            {[
              'Late afternoon has the best light. If your children are done for the day by then, come in the morning, or let me come to you and use the light at home. The first ten minutes can be messy. They need to get used to me. The family guide covers clothes, snacks and timing.',
              [['The family guide', '/guides/what-to-wear-for-family-photos/']],
            ]}
          </Linked>
        </section>
        <section>
          <h2>Questions</h2>
          <Questions of={questions} />
          <p className="facts-go">
            <Link className="button" href={BOOK}>
              Book a session
            </Link>
            <Link href={ALL}>All the family photos</Link>
            <Link href="/maternity/">Maternity</Link>
          </p>
        </section>
      </div>
      <Data of={service('Family photography', '/maternity-family/')} />
      <Data of={crumbs(['Families', '/maternity-family/'])} />
    </div>
  );
}
