import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Data from '@/components/Data';
import Linked from '@/components/Linked';
import Questions from '@/components/Questions';
import Studio from '@/components/Studio';
import { cathedral, curtain, green, heels, lily, MOOD_NOTE, morning, pearls, red, ribbon, ring, shadow, slip, sunset, tuxedo } from '@/lib/mood';
import type { Question } from '@/lib/places';
import { crumbs, service } from '@/lib/schema';
import { share } from '@/lib/share';
import { at } from '@/lib/studio';

// Mood images, not Brandon's photos or clients: see lib/mood.ts. Keep the line at the foot of the page, and keep faces out.
const prints = [cathedral, heels, pearls, green, shadow, morning];

const Shot = ({ of: p, sizes, first }: { of: typeof ribbon; sizes: string; first?: boolean }) => (
  <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes={sizes} quality={82} priority={first} />
);

const ask = '/contact/#boudoir';
const description =
  'Boudoir photographer in Los Angeles and the South Bay. Private portraits for yourself, a wedding or a couple. No faces online, nothing posted without your yes.';

export const metadata: Metadata = {
  title: { absolute: 'Boudoir Photographer in Los Angeles and the South Bay' },
  description,
  alternates: { canonical: '/boudoir/' },
  openGraph: share(curtain, curtain.alt),
};

const questions: Question[] = [
  { q: 'Will my photos be on your website?', a: 'No, not unless you say yes in writing. Even then I leave out your face.' },
  { q: 'Who will be in the room?', a: 'You, me and anyone you choose to bring. If you book hair and makeup, they can leave before we start.' },
  { q: 'I’m nervous. Is that normal?', a: 'Yes. We start with the easy photos, in a robe or a shirt, and go only as far as you want. I tell you where to sit, where to look and what to do with your hands.' },
  { q: 'Do I need to be in shape or know how to pose?', a: 'No to both. The light and the direction are my job.' },
  { q: 'Can we do it as a couple?', a: 'Yes. Both of you need to want it, and both of you need to be 18 or older.' },
  { q: 'What should I wear?', a: ['Whatever makes you feel good. The clothes guide has more, from lingerie to a favorite shirt.', [['clothes guide', '/guides/what-to-wear-for-boudoir-photos/']]] },
  { q: 'What does it cost?', a: ['I send a quote for each shoot, because the room and the hours change it. The cost guide explains what goes into a price.', [['The cost guide', '/guides/boudoir-photography-cost-los-angeles/']]] },
  { q: 'When should I do it if it is a wedding gift?', a: ['Two or three months before the wedding is comfortable. There is a plan on the bridal boudoir page.', [['bridal boudoir page', '/boudoir/bridal/']]] },
];

export default function Boudoir() {
  return (
    <div className="boudoir">
      <Studio label="Boudoir" prints={prints} line="You decide how much you show.">
        <h1 className="hush">Boudoir photographer in Los Angeles and the South Bay</h1>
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

      <section className="sitters">
        <h2>Boudoir photography in Los Angeles and the South Bay</h2>
        <p>Private portraits, for you or for someone you love. Nobody sees them unless you say so.</p>
        <Link className="button" href={ask}>
          Ask about a date
        </Link>
      </section>

      <section className="veil">
        <Shot of={curtain} sizes="(max-aspect-ratio: 4 / 5) 170vw, 100vw" />
        <h2>Bridal boudoir</h2>
        <Link className="button veil-ask" href="/boudoir/bridal/">
          See bridal boudoir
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

      <section className="sitters">
        <h2>From a Google review</h2>
        <p>“If you are on the hunt for a photographer (wedding, family, engagement, professional, boudoir, studio, or outdoor) look no further!!!”</p>
      </section>

      <div className="facts">
        <section>
          <h2>Who takes them</h2>
          <Linked>
            {[
              'I do. I’m Brandon Bibbins, a photographer from Carson. I shoot weddings, portraits and fashion, and I bring the same light to this. You can see my face and read more about me before you write.',
              [
                ['weddings', '/weddings/'],
                ['portraits and fashion', '/portrait-branding/'],
                ['read more about me', '/about/'],
              ],
            ]}
          </Linked>
        </section>
        <section>
          <h2>How it works</h2>
          <ol>
            <li>We talk first, about what you want and what is off limits.</li>
            <li>We shoot, one outfit at a time. You can bring someone you trust, and you can stop at any time.</li>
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
          <dl className="rows">
            <div>
              <dt>A hotel room</dt>
              <dd>Big windows, a clean bed and nothing of yours to tidy.</dd>
            </div>
            <div>
              <dt>A studio</dt>
              <dd>The most control over the light, and a private place to change.</dd>
            </div>
            <div>
              <dt>Your home</dt>
              <dd>
                <Linked>{['No room to pay for, and the most relaxed. I come to you in Los Angeles, Manhattan Beach and the rest of the South Bay.', [['Los Angeles', '/los-angeles-photographer/'], ['Manhattan Beach', '/manhattan-beach-photographer/'], ['the South Bay', '/south-bay-photographer/']]]}</Linked>
              </dd>
            </div>
          </dl>
        </section>
      </div>

      <Shot of={sunset} sizes="100vw" />

      <div className="facts">
        <section>
          <h2>Questions</h2>
          <Questions of={questions} />
          <p className="facts-go">
            <Link className="button" href={ask}>
              Ask about a date
            </Link>{' '}
            <Link href="/blog/what-is-boudoir-photography/">What boudoir is</Link>
          </p>
        </section>
      </div>
      <p className="mood-note">{MOOD_NOTE}</p>
      <Data of={service('Boudoir photography', '/boudoir/')} />
      <Data of={crumbs(['Boudoir', '/boudoir/'])} />
    </div>
  );
}
