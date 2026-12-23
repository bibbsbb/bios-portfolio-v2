import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Kern from '@/components/Kern';
import Linked from '@/components/Linked';
import Questions from '@/components/Questions';
import { photosOf } from '@/lib/content';
import { story, type Question } from '@/lib/places';
import { photoUrl } from '@/lib/site';

// The people on this page are mood images, not Brandon's photos or clients. Keep the captions, and keep faces out.
const mood = (name: string, w: number, h: number, alt: string) => ({ src: `/images/boudoir/${name}.jpg`, w, h, alt: `Bridal boudoir mood image: ${alt}` });
const cover = mood('bridal-boudoir-los-angeles-lace-robe-window', 1536, 1024, 'a bride from behind in a long lace robe, opening a sheer curtain');
const bridal = [
  mood('bridal-boudoir-lace-back-cathedral-veil', 1162, 1353, 'a lace-backed slip and a cathedral veil caught by the wind'),
  mood('wedding-morning-lace-robe-satin-heels', 1161, 1354, 'a lace robe and an ivory satin heel on the wedding morning'),
  mood('bridal-boudoir-lace-glove-engagement-ring', 1162, 1354, 'a lace glove and an engagement ring against a satin slip'),
  mood('bridal-boudoir-lace-sleeves-pearl-necklace', 1160, 1356, 'lace sleeves from behind, hands fastening a pearl necklace'),
];
const silk = [
  mood('boudoir-green-silk-slip', 1078, 1459, 'a woman from behind in a green silk slip, touching her earring'),
  mood('boudoir-lace-shadow-black-and-white', 1086, 1448, 'lace shadows across a woman’s shoulders, in black and white'),
];
const sunset = mood('bridal-boudoir-silk-robe-palm-trees-sunset', 1536, 1024, 'a silk robe moving in the wind at sunset, palm trees behind');

const Mood = ({ of }: { of: typeof bridal }) => (
  <figure className="mood">
    <div className="mood-row">
      {of.map((p) => (
        <Image key={p.src} src={p.src} alt={p.alt} width={p.w} height={p.h} sizes={of.length > 2 ? '(max-width: 700px) 50vw, 25vw' : of.length > 1 ? '50vw' : '100vw'} quality={82} />
      ))}
    </div>
    <figcaption>{of.length > 1 ? 'Mood images' : 'Mood image'}</figcaption>
  </figure>
);

const [, , curtains, bed] = photosOf(story('what-is-boudoir-photography'));
const ask = '/contact/#boudoir';

const description =
  'Private boudoir and bridal boudoir photos in Los Angeles by Brandon Bibbins. No faces in boudoir photos on the website, and nothing posted without written permission.';

export const metadata: Metadata = {
  title: 'Boudoir & Bridal Boudoir Photographer in Los Angeles',
  description,
  alternates: { canonical: '/boudoir/' },
  openGraph: { title: 'Boudoir', description, images: [photoUrl(bed)] },
};

const questions: Question[] = [
  {
    q: 'Will my photos be on your website?',
    a: 'No, not unless you say yes in writing. Even then I leave out your face.',
  },
  {
    q: 'Are these photos of your clients?',
    a: 'No, they are mood images, not photos I took. The people I photograph booked something private. Ask me for samples of my own work and I will share the few I have permission to show. I never show yours to anyone, online or privately, unless you say yes in writing.',
  },
  {
    q: 'When should I do it if it is a wedding gift?',
    a: 'Two or three months before the wedding is comfortable. That leaves time to choose the photos and print an album.',
  },
  {
    q: 'Can we do it as a couple?',
    a: 'Yes. Both of you need to want it, and both of you need to be 18 or older.',
  },
];

export default function Boudoir() {
  return (
    <article className="story">
      <header className="story-head">
        <h1>
          <Kern>Boudoir</Kern>
        </h1>
        <p>Private portraits in Los Angeles, for you or for the person you are marrying</p>
      </header>
      <figure className="mood">
        <Image className="story-cover" src={cover.src} alt={cover.alt} width={cover.w} height={cover.h} sizes="100vw" quality={82} priority />
        <figcaption>Mood image</figcaption>
      </figure>
      <div className="story-body">
        <Linked>I photograph boudoir the way I photograph fashion: window light, simple rooms and time to settle in. You decide what you wear and how much you show.</Linked>
        <h2>Before the wedding</h2>
        <Linked>Bridal boudoir is often a gift for the person you are marrying. Bring the veil, the shoes or the robe you will wear that morning.</Linked>
        <Mood of={bridal} />
        <h2>For yourself</h2>
        <Linked>You don’t need a wedding to do this. Wear silk, lace or a favorite shirt.</Linked>
        <Mood of={silk} />
        <h2>How it works</h2>
        <ol>
          <li>We talk first, about what you want and what is off limits.</li>
          <li>We shoot. You can bring someone you trust, and you can stop at any time.</li>
          <li>You choose your photos in a private gallery.</li>
        </ol>
        <h2>Your privacy</h2>
        <ul>
          <li>No faces in any boudoir photo on this website.</li>
          <li>Nothing is posted anywhere unless you say yes in writing.</li>
          <li>Your gallery is private and has a password.</li>
          <li>Everyone in the photos is 18 or older.</li>
        </ul>
        <p>
          <Link className="button" href={ask}>
            Ask for private samples
          </Link>
        </p>
        <h2>Where we shoot</h2>
        <Linked>A studio with big windows, a hotel room or your own home. Somewhere with a door that closes and soft light is enough.</Linked>
        <Image src={photoUrl(curtains)} alt="Sun through long white curtains in an empty studio" width={curtains.w} height={curtains.h} sizes="(max-width: 700px) 94vw, 640px" />
        <Mood of={[sunset]} />
        <h2>Questions</h2>
        <Questions of={questions} />
        <p>
          <Link className="button" href={ask}>
            Ask about a date
          </Link>
        </p>
      </div>
    </article>
  );
}
