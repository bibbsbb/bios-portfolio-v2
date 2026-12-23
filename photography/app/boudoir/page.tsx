import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Kern from '@/components/Kern';
import Linked from '@/components/Linked';
import Questions from '@/components/Questions';
import { photosOf } from '@/lib/content';
import { story, type Question } from '@/lib/places';
import { photoUrl } from '@/lib/site';

// Only objects and empty rooms on this page: no people, so nobody can be taken for a boudoir client.
const [, sofa, curtains, bed] = photosOf(story('what-is-boudoir-photography'));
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
    q: 'Why are there no people on this page?',
    a: 'Because the people I photograph booked something private. Ask me for samples and I will share the few I have permission to show. I never show yours to anyone, online or privately, unless you say yes in writing.',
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
      <Image className="story-cover" src={photoUrl(bed)} alt="A white bed beside a brick wall and a tall window" width={bed.w} height={bed.h} sizes="100vw" quality={82} priority />
      <div className="story-body">
        <Linked>I photograph boudoir the way I photograph fashion: window light, simple rooms and time to settle in. You decide what you wear and how much you show.</Linked>
        <h2>Before the wedding</h2>
        <Linked>Bridal boudoir is often a gift for the person you are marrying. Bring the veil, the shoes or the robe you will wear that morning.</Linked>
        <h2>How it works</h2>
        <ol>
          <li>We talk first, about what you want and what is off limits.</li>
          <li>We shoot. You can bring someone you trust, and you can stop at any time.</li>
          <li>You choose your photos in a private gallery.</li>
        </ol>
        <Image src={photoUrl(sofa)} alt="A pale sofa beside a tall window with sheer curtains" width={sofa.w} height={sofa.h} sizes="(max-width: 700px) 94vw, 640px" />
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
