import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Data from '@/components/Data';
import Linked from '@/components/Linked';
import Questions from '@/components/Questions';
import Studio from '@/components/Studio';
import type { Question } from '@/lib/places';
import { crumbs, service } from '@/lib/schema';
import { share } from '@/lib/share';
import { at } from '@/lib/studio';

// These are mood images, not Brandon's photos or clients. Keep the line at the foot of the page, and keep faces out.
const mood = (name: string, w: number, h: number, alt: string) => ({ src: `/images/boudoir/${name}.jpg`, w, h, alt: `Boudoir mood image: ${alt}` });

const ribbon = mood('bridal-boudoir-los-angeles-white-lace-corset-satin-ribbon', 1162, 1354, 'a bride in a white lace corset untying a satin ribbon on a sunlit bed');
const tuxedo = mood('bridal-boudoir-white-lace-bodysuit-tuxedo-jacket', 1161, 1354, 'a white lace bodysuit under a black tuxedo jacket, in black and white');
const prints = [
  mood('bridal-boudoir-lace-back-cathedral-veil', 1162, 1353, 'a lace-backed slip and a cathedral veil caught by the wind'),
  mood('wedding-morning-lace-robe-satin-heels', 1161, 1354, 'a lace robe and an ivory satin heel on the wedding morning'),
  mood('bridal-boudoir-lace-sleeves-pearl-necklace', 1160, 1356, 'lace sleeves from behind, hands fastening a pearl necklace'),
  mood('boudoir-green-silk-slip', 1078, 1459, 'a woman from behind in a green silk slip, touching her earring'),
  mood('boudoir-lace-shadow-black-and-white', 1086, 1448, 'lace shadows across a woman’s shoulders, in black and white'),
  mood('bridal-boudoir-short-lace-robe-morning-light', 1161, 1354, 'a short lace robe from behind, walking through morning light'),
];
const curtain = mood('bridal-boudoir-los-angeles-lace-robe-window', 1536, 1024, 'a bride from behind in a long lace robe, opening a sheer curtain');
const lily = mood('bridal-boudoir-white-lace-calla-lily', 1499, 1049, 'white lace on a linen bed, a calla lily in one hand');
const ring = mood('bridal-boudoir-lace-glove-engagement-ring', 1162, 1354, 'a lace glove and an engagement ring against a satin slip');
const slip = mood('boudoir-black-silk-slip-velvet-chair', 1085, 1449, 'a black silk slip on a velvet chair');
const red = mood('boudoir-red-satin-corset', 1161, 1355, 'a red satin corset and robe in low light');
const sunset = mood('bridal-boudoir-silk-robe-palm-trees-sunset', 1536, 1024, 'a silk robe moving in the wind at sunset, palm trees behind');

const Shot = ({ of: p, sizes, first }: { of: typeof ribbon; sizes: string; first?: boolean }) => (
  <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes={sizes} quality={82} priority={first} />
);

const ask = '/contact/#boudoir';
const description =
  'Private boudoir and bridal boudoir photos in Los Angeles by Brandon Bibbins. No faces on the website, and nothing posted without written permission.';

export const metadata: Metadata = {
  title: { absolute: 'Boudoir & Bridal Boudoir Photographer in Los Angeles' },
  description,
  alternates: { canonical: '/boudoir/' },
  openGraph: share({ ...curtain, c: '' }, curtain.alt),
};

const questions: Question[] = [
  {
    q: 'Will my photos be on your website?',
    a: 'No, not unless you say yes in writing. Even then I leave out your face.',
  },
  {
    q: 'When should I do it if it is a wedding gift?',
    a: 'Two or three months before the wedding is comfortable. That leaves time to choose the photos and print an album.',
  },
  {
    q: 'Can we do it as a couple?',
    a: 'Yes. Both of you need to want it, and both of you need to be 18 or older.',
  },
  {
    q: 'What should I wear?',
    a: ['Whatever makes you feel good. The boudoir guide has more on clothes, places and privacy.', [['boudoir guide', '/blog/what-is-boudoir-photography/']]],
  },
];

export default function Boudoir() {
  return (
    <div className="boudoir">
      <Studio label="Boudoir" prints={prints} line="You decide how much you show.">
        <h1 className="hush">Boudoir and bridal boudoir photographer in Los Angeles</h1>
        <div className="thing leads" style={at(0, 0, 1)}>
          <span className="word" aria-hidden="true">
            BOUDOIR
          </span>
          {[ribbon, tuxedo].map((p) => (
            <div className="lead" key={p.src}>
              <Shot of={p} sizes="(max-aspect-ratio: 4 / 5) 74vw, 42vw" first />
              {/* The same letters again in white, showing only where they cross the picture. */}
              <span className="word" aria-hidden="true">
                BOUDOIR
              </span>
            </div>
          ))}
        </div>
      </Studio>

      <section className="veil">
        <Shot of={curtain} sizes="(max-aspect-ratio: 4 / 5) 170vw, 100vw" />
        <h2>Bridal boudoir</h2>
        <Link className="button veil-ask" href={ask}>
          Ask about a date
        </Link>
      </section>

      <section className="sitters">
        <h2>Before the wedding</h2>
        <p>Often a gift for the person you are marrying. Bring the veil, the shoes or the robe you will wear that morning.</p>
      </section>
      <div className="spread spread-a">
        <Shot of={lily} sizes="(max-width: 800px) 100vw, 58vw" />
        <Shot of={ring} sizes="(max-width: 800px) 100vw, 30vw" />
      </div>

      <section className="sitters">
        <h2>For yourself</h2>
        <p>You don’t need a wedding to do this. Wear silk, lace or a favorite shirt.</p>
      </section>
      <div className="spread spread-b">
        <Shot of={slip} sizes="(max-width: 800px) 100vw, 50vw" />
        <Shot of={red} sizes="(max-width: 800px) 100vw, 50vw" />
      </div>

      <div className="facts">
        <section>
          <h2>How it works</h2>
          <ol>
            <li>We talk first, about what you want and what is off limits.</li>
            <li>We shoot. You can bring someone you trust, and you can stop at any time.</li>
            <li>You choose your photos in a private gallery.</li>
          </ol>
        </section>
        <section>
          <h2>Your privacy</h2>
          <ul>
            <li>No faces in any boudoir photo on this website.</li>
            <li>Nothing is posted anywhere unless you say yes in writing.</li>
            <li>Your gallery is private and has a password.</li>
            <li>Everyone in the photos is 18 or older.</li>
          </ul>
          <Link className="button" href={ask}>
            Ask for private samples
          </Link>
        </section>
        <section>
          <h2>Where we shoot</h2>
          <Linked>A studio with big windows, a hotel room or your own home. Somewhere with a door that closes and soft light is enough.</Linked>
        </section>
      </div>

      <Shot of={sunset} sizes="100vw" />

      <div className="facts">
        <section>
          <h2>Questions</h2>
          <Questions of={questions} />
          <Link className="button" href={ask}>
            Ask about a date
          </Link>
        </section>
      </div>
      <p className="mood-note">The images on this page are mood images, not client photos, to protect their privacy.</p>
      <Data of={service('Boudoir photography', '/boudoir/')} />
      <Data of={crumbs(['Boudoir', '/boudoir/'])} />
    </div>
  );
}
