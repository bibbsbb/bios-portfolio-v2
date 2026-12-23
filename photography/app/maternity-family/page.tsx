import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import Deck from '@/components/Deck';
import Questions from '@/components/Questions';
import { Opening, Pane } from '@/components/Slides';
import { galleries } from '@/lib/content';
import type { Question } from '@/lib/places';
import { crumbs, service } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Los Angeles Family & Maternity Photographer',
  description: 
    'Family and maternity photos in Los Angeles, El Segundo, Manhattan Beach, Redondo Beach, Torrance and Palos Verdes: in the studio, at the beach or in your own yard.',
  alternates: { canonical: '/maternity-family/' },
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
  { q: 'What should we wear?', a: ['Solid colors that go together, and shoes the kids can run in. The family guide and maternity guide have more.', [['family guide', '/guides/what-to-wear-for-family-photos/'], ['maternity guide', '/guides/maternity-photo-guide/']]] },
  { q: 'What time of day is best?', a: 'Outdoors, about an hour and a half before sunset, when the light is soft and warm.' },
  { q: 'What if the weather is bad?', a: 'We move the session to a better day.' },
];
type Look = { alt: string; at?: string; lead?: boolean; wide?: boolean; first?: boolean };
const Shot = ({ id, n, ...look }: Look & { id: string; n: number }) => (
  <Pane photo={galleries.families.find((s) => s.id === id)!.photos[n]} href={`${ALL}#${id}`} {...look} />
);

export default function Families() {
  return (
    <Deck>
      <section className="slide slide-split" aria-label="Families">
        <Shot id="set-1" n={0} lead first at="60% 88%" alt="An expecting couple sitting close in warm window light, both laughing" />
        <Shot id="set-1" n={1} first at="50% 10%" alt="The same couple standing by a curtain, a kiss on the forehead" />
        <Opening title="Families" ask="Book a session" href={BOOK} where="Los Angeles and the South Bay" />
      </section>

      <section className="slide slide-window" aria-label="Outdoors">
        <Shot id="set-0" n={0} lead wide at="50% 60%" alt="A mother holding a toddler while her older daughter hugs her, in a field of dry grass" />
      </section>

      <section className="slide slide-split" data-ink="light" aria-label="In the window light">
        <Shot id="set-8" n={0} lead at="50% 60%" alt="An expecting mother in a brown two-piece sitting on a studio floor, window light across the wall behind her" />
        <Shot id="set-8" n={1} at="50% 40%" alt="The same mother standing by the window, her hands under her belly" />
      </section>

      <section className="slide slide-split" data-ink="light" aria-label="In the studio">
        <Shot id="set-4" n={0} at="50% 30%" alt="An expecting mother in white silk on a stool, in black and white" />
        <Shot id="set-4" n={1} lead at="50% 20%" alt="The same mother up close, looking toward the light" />
      </section>

      <section className="slide slide-sheet credits words" aria-label="Sessions">
        <div>
          <p>
            Maternity and family sessions around Los Angeles, in the studio, on the sand or in the garden. Bring the kids
            as they are.
          </p>
        </div>
        <p className="words-go">
          <Link className="button" href={BOOK}>
            Book a session
          </Link>
          <Link className="on" href={ALL}>
            All the family photos
          </Link>
        </p>
      </section>

      <section className="slide slide-split" aria-label="By the ocean">
        <Shot id="set-2" n={1} lead alt="An expecting mother in white lace and a flower crown on a pebble beach at sunset" />
        <Shot id="set-3" n={0} at="50% 60%" alt="An expecting mother in a long white dress standing in the surf" />
      </section>

      <section className="slide slide-rise" data-ink="light" aria-label="With the kids">
        <Shot id="set-6" n={1} at="50% 40%" alt="A toddler in a green romper and leopard boots on stone steps" />
        <Shot id="set-6" n={0} lead at="50% 60%" alt="A mother walking through a garden with a toddler on her arm and her son by the hand" />
        <Shot id="set-6" n={2} at="50% 50%" alt="A boy in a denim jacket sitting on stone steps, smiling" />
      </section>

      <section className="slide slide-window" aria-label="On the rocks">
        <Shot id="set-7" n={1} lead wide at="60% 60%" alt="An expecting couple walking hand in hand through shallow water past the rocks" />
      </section>

      <section className="slide slide-sheet credits words" aria-label="Questions">
        <h2>Questions</h2>
        <Questions of={questions} />
        <Data of={service('Family and maternity photography', '/maternity-family/')} />
        <Data of={crumbs(['Families', '/maternity-family/'])} />
      </section>

      <section className="slide slide-window" data-ink="light" aria-label="At home">
        <Shot id="set-5" n={0} lead wide at="50% 50%" alt="Parents swinging their daughter between them on the lawn, a baby on the mother’s arm" />
      </section>
    </Deck>
  );
}
