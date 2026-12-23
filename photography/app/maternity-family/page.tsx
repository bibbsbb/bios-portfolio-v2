import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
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
  title: 'Los Angeles Family Photographer',
  description:
    'Family photos in Los Angeles, El Segundo, Manhattan Beach, Redondo Beach, Torrance and Palos Verdes: in the studio, at the beach or in your own yard.',
  alternates: { canonical: '/maternity-family/' },
  openGraph: share(galleries.families[0].photos[0], 'An expecting couple sitting close in warm window light, both laughing'),
};

const ALL = '/maternity-family/photos/';
const BOOK = '/contact/#family';
const questions: Question[] = [
  {
    q: 'Where do family sessions happen?',
    a: [
      'In the studio, on the beach, in a park or in your own yard, around Los Angeles, El Segundo, Manhattan Beach, Redondo Beach, Torrance and Palos Verdes.',
      [
        ['Los Angeles', '/los-angeles-photographer/'],
        ['El Segundo', '/el-segundo-photographer/'],
        ['Manhattan Beach', '/manhattan-beach-photographer/'],
        ['Redondo Beach', '/redondo-beach-photographer/'],
        ['Torrance', '/torrance-photographer/'],
        ['Palos Verdes', '/palos-verdes-photographer/'],
      ],
    ],
  },
  { q: 'What should we wear?', a: ['Solid colors that go together, and shoes the kids can run in. The family guide has more.', [['family guide', '/guides/what-to-wear-for-family-photos/']]] },
  { q: 'Do you photograph maternity too?', a: ['Yes, in the studio, at home or on the beach. See the maternity page.', [['the maternity page', '/maternity/']]] },
  { q: 'What time of day is best?', a: 'Outdoors, about an hour and a half before sunset, when the light is soft and warm.' },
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
  shot('set-6', 0, 'A mother walking through a garden with a toddler on her arm and her son by the hand'),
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
        <p>Family sessions around Los Angeles, in the studio, on the sand or in the garden.</p>
        <Link className="on" href="/maternity/">
          Expecting? See maternity
        </Link>
      </section>

      <Moving>
        <Spread shape="wide" label="At home" pics={[shot('set-5', 0, 'Parents swinging their daughter between them on the lawn, a baby on the mother’s arm', '50% 50%')]} />
      </Moving>

      <div className="facts">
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
