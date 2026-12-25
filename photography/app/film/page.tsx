import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import Questions from '@/components/Questions';
import Rolls, { type Roll } from '@/components/Rolls';
import filmJson from '@/content/film.json';
import { film } from '@/lib/content';
import type { Question } from '@/lib/places';
import { crumbs, gallery, service } from '@/lib/schema';
import { share } from '@/lib/share';

const rolls = filmJson as Roll[];
const cover = rolls.flatMap((r) => r.rows.flat()).find((f) => f.alt.includes('under her veil'))!;

export const metadata: Metadata = {
  title: 'Film Wedding Photographer, Los Angeles',
  description:
    'Medium format film photographer in Los Angeles for weddings, bridal portraits, fashion and editorial. See contact sheets on Kodak Portra and Ektar.',
  alternates: { canonical: '/film/' },
  openGraph: share(cover, cover.alt),
};

const questions: Question[] = [
  {
    q: 'Do you shoot weddings on film?',
    a: [
      'Yes. Medium format film, 35mm film and digital, whichever suits the picture. Here is how I split a wedding day between film and digital. Tell me how much of yours you want on film.',
      [
        ['how I split a wedding day between film and digital', '/blog/film-or-digital-wedding-photos/'],
        ['Tell me how much of yours you want on film', '/contact/#wedding'],
      ],
    ],
  },
  {
    q: 'Do you shoot fashion and editorial on film?',
    a: ['Yes, and portraits too. If you have a shoot in mind, here is how to brief it.', [['how to brief it', '/guides/how-to-brief-a-fashion-shoot/']]],
  },
  {
    q: 'What is medium format film?',
    a: 'Film on a wide roll, called 120. A 6x7 negative has about four and a half times the area of a 35mm one, so there is more detail and finer grain in the same size print.',
  },
  {
    q: 'Which film do you use?',
    a: 'The sheets here include Kodak Portra 160, Portra 400 and Ektar 100, along with black and white. On some frames you can read the name along the edge.',
  },
  {
    q: 'Does film cost more than digital?',
    a: 'Yes. Film, developing and scanning are paid for by the roll. A 35mm roll has 36 photos, and most medium format cameras get 10 to 16. Tell me early if you want film, so it goes in the quote.',
  },
  {
    q: 'Which parts of a wedding day suit film?',
    a: 'Portraits of the two of you outside, and getting ready by a window. I shoot the family groups, dinner and dancing on digital, because it handles dark rooms and fast moments better.',
  },
  {
    q: 'Do film photos take longer?',
    a: 'Yes. The rolls go to a lab to be developed and scanned before I can start on them.',
  },
  {
    q: 'Where do you shoot film?',
    a: [
      'Los Angeles and the South Bay: El Segundo, Manhattan Beach, Redondo Beach, Torrance and Palos Verdes.',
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
];

export default function Film() {
  return (
    <>
      <h1 className="hush">Film wedding and editorial photographer in Los Angeles</h1>
      <Rolls cover={cover} rolls={rolls}>
        <Link className="button" href="/contact/">
          Book a film shoot
        </Link>
        <p>I shoot a lot of medium format film, for weddings and editorial.</p>
      </Rolls>
      <section className="sitters">
        <h2>On these sheets</h2>
        <p>
          Every photo was shot on film, for <Link href="/weddings/">weddings</Link>, bridal portraits and <Link href="/portrait-branding/">editorial</Link>.
        </p>
        <Link className="button" href="/contact/">
          Book a film shoot
        </Link>
      </section>
      <div className="facts">
        <section>
          <h2>Questions</h2>
          <Questions of={questions} />
        </section>
      </div>
      <Data of={service('Film photography', '/film/')} />
      <Data of={gallery('Film photos', '/film/', film)} />
      <Data of={crumbs(['Film', '/film/'])} />
    </>
  );
}
