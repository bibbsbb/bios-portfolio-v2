import type { Metadata } from 'next';
import Image from 'next/image';
import Data from '@/components/Data';
import { Press, Quotes } from '@/components/Words';
import { crumbs, PERSON } from '@/lib/schema';
import { shareCrop } from '@/lib/share';
import { photoUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Brandon Bibbins, Photographer',
  description:
    'Brandon Bibbins grew up in the South Bay and photographs weddings, families, fashion, portraits and commercial work in Los Angeles, on film and digital.',
  alternates: { canonical: '/about/' },
  openGraph: shareCrop('brandon-bibbins-photographer-beach-camera', 'Brandon crouched on the beach, looking through a camera'),
};

export default function About() {
  return (
    <>
      <article className="about">
        <Image
          src={photoUrl({ src: 'elementfield/06571422/BB-bio-22-bb00c86f.jpg' })}
          alt="Brandon crouched on the beach with a camera in his hands"
          width={2500}
          height={3125}
          sizes="(max-width: 900px) 100vw, 50vw"
          priority
        />
        <div className="about-text">
          <h1>I’m Brandon</h1>
          <p className="big">
            I’m a photographer in Los Angeles. I shoot fashion, editorial and portraits, and I bring the same eye to weddings, families and commercial work.
          </p>
          <p>
            Every shoot is a chance to help someone hold on to a day they care about, and I still love that. I want the
            finished pictures to tell your story, add something to your business or your home, and go past what you
            expected.
          </p>
          <p>
            I use medium format film, 35mm film and digital, whichever suits the picture. After the shoot I can turn
            your photos into a personalized book or custom wall art.
          </p>
          <p>
            I grew up in the South Bay and keep going back to the places I know: Palos Verdes and Malaga Cove, El
            Segundo, Manhattan Beach, Torrance, Malibu, Pasadena and Angeles National Forest. Work has also taken me to
            Palm Springs, Joshua Tree, Santa Barbara, Orange County and St. Lucia.
          </p>
          <p>
            When I’m not working I’m with friends and family, at the beach, reading about new tech, or playing
            basketball.
          </p>
        </div>
      </article>
      <Quotes />
      <Press />
      <Data of={{ '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: { '@type': 'Person', '@id': PERSON, name: 'Brandon Bibbins' } }} />
      <Data of={crumbs(['About', '/about/'])} />
    </>
  );
}
