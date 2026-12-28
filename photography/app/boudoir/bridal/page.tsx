import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Data from '@/components/Data';
import Linked from '@/components/Linked';
import Questions from '@/components/Questions';
import { cathedral, curtain, heels, MOOD_NOTE, pearls, ribbon, sunset } from '@/lib/mood';
import type { Question } from '@/lib/places';
import { crumbs, service } from '@/lib/schema';
import { share } from '@/lib/share';

const ask = '/contact/#boudoir';

export const metadata: Metadata = {
  title: { absolute: 'Bridal Boudoir Photographer in Los Angeles, CA' },
  description: 'Bridal boudoir photos in Los Angeles and the South Bay by wedding photographer Brandon Bibbins. When to book, what to bring and how to keep it a surprise.',
  alternates: { canonical: '/boudoir/bridal/' },
  openGraph: share(curtain, curtain.alt),
};

const questions: Question[] = [
  {
    q: 'What is bridal boudoir?',
    a: ['Private portraits taken before a wedding, usually in lingerie, a robe or a slip, with something from the day itself, like the veil. Some people call it wedding boudoir. Here is what boudoir means in general.', [['what boudoir means in general', '/blog/what-is-boudoir-photography/']]],
  },
  { q: 'Is it only for brides?', a: 'No. Anyone getting married can do it, and so can couples, if both of you want to. Everyone in the photos is 18 or older.' },
  { q: 'Can we do it on the wedding morning?', a: 'Sometimes. It needs its own hour, a room with a door that closes and nobody waiting outside it. A separate day is calmer, and it leaves time for an album.' },
  { q: 'Can you photograph the wedding too?', a: ['Yes. Tell me about both when you write. Here are my weddings.', [['my weddings', '/weddings/']]] },
  { q: 'Will my photos be on your website?', a: 'No, not unless you say yes in writing. Even then I leave out your face.' },
  { q: 'What does it cost?', a: ['I send a quote for each shoot. The cost guide shows what goes into the price.', [['The cost guide', '/guides/boudoir-photography-cost-los-angeles/']]] },
];

export default function BridalBoudoir() {
  return (
    <div className="boudoir">
      <section className="veil">
        <Image src={curtain.src} alt={curtain.alt} width={curtain.w} height={curtain.h} sizes="(max-aspect-ratio: 4 / 5) 170vw, 100vw" quality={82} priority />
        <h1>Bridal boudoir</h1>
        <Link className="button veil-ask" href={ask}>
          Ask about a date
        </Link>
      </section>

      <section className="sitters">
        <h2>In Los Angeles and the South Bay</h2>
        <p>Private portraits before the wedding. Give them to the person you are marrying, or keep them for yourself.</p>
      </section>
      <div className="spread spread-b">
        <Image src={ribbon.src} alt={ribbon.alt} width={ribbon.w} height={ribbon.h} sizes="(max-width: 800px) 100vw, 50vw" quality={82} />
        <Image src={cathedral.src} alt={cathedral.alt} width={cathedral.w} height={cathedral.h} sizes="(max-width: 800px) 100vw, 50vw" quality={82} />
      </div>

      <div className="facts">
        <section>
          <h2>When to book</h2>
          <div>
            <p>Write to me about three months before the wedding. Here is what that time is for.</p>
            <dl className="rows">
              <div>
                <dt>Three months before</dt>
                <dd>We talk, pick a place and set the day.</dd>
              </div>
              <div>
                <dt>Two months before</dt>
                <dd>We take the photos. By now you may have the veil and the shoes.</dd>
              </div>
              <div>
                <dt>Six weeks before</dt>
                <dd>You choose your favorites, and the album goes to print.</dd>
              </div>
              <div>
                <dt>The night before</dt>
                <dd>You wrap it, or hand it to someone you trust to deliver in the morning.</dd>
              </div>
            </dl>
            <p>Is your wedding sooner than that? Ask anyway. You can give one print now and the album later.</p>
          </div>
        </section>
        <section>
          <h2>What to bring</h2>
          <div>
            <ul>
              <li>The veil, if you have it. It is the one thing that says wedding right away.</li>
              <li>Your shoes, earrings and ring.</li>
              <li>The robe you will wear that morning.</li>
              <li>Something of theirs, like a white shirt or a jacket.</li>
              <li>One thing that has nothing to do with the wedding.</li>
            </ul>
            <Linked>{['Leave the dress at home if it is a surprise too. There is more in the guide on what to wear.', [['what to wear', '/guides/what-to-wear-for-boudoir-photos/']]]}</Linked>
          </div>
        </section>
      </div>

      <div className="spread spread-b">
        <Image src={heels.src} alt={heels.alt} width={heels.w} height={heels.h} sizes="(max-width: 800px) 100vw, 50vw" quality={82} />
        <Image src={pearls.src} alt={pearls.alt} width={pearls.w} height={pearls.h} sizes="(max-width: 800px) 100vw, 50vw" quality={82} />
      </div>

      <div className="facts">
        <section>
          <h2>Keep it a surprise</h2>
          <ul>
            <li>The automatic email you get after writing to me doesn’t say what kind of shoot it is.</li>
            <li>Tell me which email address or phone number is safe to use.</li>
            <li>If you share a calendar, call it a fitting.</li>
            <li>Your gallery is private and has a password.</li>
            <li>Nothing is posted anywhere unless you say yes in writing.</li>
          </ul>
        </section>
        <section>
          <h2>Where we shoot</h2>
          <Linked>
            {[
              'A hotel room, a studio with big windows or your own home, anywhere in Los Angeles or the South Bay. If you are getting ready in a hotel suite, we could use the same one a few weeks earlier. The boudoir page has more on how a session works, and you can read about me too.',
              [
                ['The boudoir page', '/boudoir/'],
                ['read about me', '/about/'],
              ],
            ]}
          </Linked>
        </section>
      </div>

      <Image src={sunset.src} alt={sunset.alt} width={sunset.w} height={sunset.h} sizes="100vw" quality={82} />

      <div className="facts">
        <section>
          <h2>Questions</h2>
          <Questions of={questions} />
          <p className="facts-go">
            <Link className="button" href={ask}>
              Ask about a date
            </Link>{' '}
            <Link href="/weddings/">Weddings</Link> <Link href="/boudoir/">Boudoir</Link>
          </p>
        </section>
      </div>
      <p className="mood-note">{MOOD_NOTE}</p>
      <Data of={service('Bridal boudoir photography', '/boudoir/bridal/')} />
      <Data of={crumbs(['Boudoir', '/boudoir/'], ['Bridal boudoir', '/boudoir/bridal/'])} />
    </div>
  );
}
