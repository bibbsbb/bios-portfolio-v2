import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Data from '@/components/Data';
import Praise from '@/components/couple/Praise';
import { Press } from '@/components/Words';
import { EVERYONE } from '@/lib/praise';
import { clips } from '@/lib/press';
import { crumbs, PERSON, published } from '@/lib/schema';
import { shareCrop } from '@/lib/share';
import { photoUrl, PINTEREST, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Brandon Bibbins, Photographer',
  description:
    'Brandon Bibbins grew up in the South Bay and photographs weddings, families, fashion, portraits and commercial work in Los Angeles, on film and digital.',
  alternates: { canonical: '/about/' },
  openGraph: shareCrop('brandon-bibbins-film-photographer', 'Brandon in a black cap and sweater, laughing and holding a film camera, in black and white'),
};

const interview = clips.find((c) => c.kind === 'interview')!;

export default function About() {
  return (
    <>
      <article className="about">
        <Image
          src={photoUrl({ src: '/images/about/brandon-bibbins-film-photographer.jpg' })}
          alt="Brandon in a black cap and sweater, laughing and holding a film camera, in black and white"
          width={2000}
          height={2000}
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
            I started in 2011 with road trips, photographing my college basketball teammates. One of them asked me to
            shoot his wedding that year. I have photographed around 500 since. I told{' '}
            <a href={interview.href}>Voyage LA</a> the whole story.
          </p>
          <p>
            I have photographed <Link href="/blog/meadowood-napa-valley-wedding/">Jon M. Chu and Kristin Hodge’s wedding</Link>{' '}
            in Napa Valley, <Link href="/commercial-events/vinexpo-new-york/">Martha Stewart at a wine show</Link> in New York and{' '}
            <Link href="/portrait-branding/#shoot-3">Boris Kodjoe</Link>. What has been published is on the{' '}
            <Link href="/press/">press page</Link>.
          </p>
          <p>
            I use medium format film, 35mm film and digital, whichever suits the picture. After the shoot I can turn
            your photos into a personalized book or custom wall art.
          </p>
          <p>
            I’m from <Link href="/carson-photographer/">Carson</Link>, grew up in the{' '}
            <Link href="/south-bay-photographer/">South Bay</Link> and keep going back to the places I know: Palos Verdes and Malaga Cove, El
            Segundo, Manhattan Beach, Torrance, Malibu, Pasadena and Angeles National Forest. Work has also taken me to
            Palm Springs, Joshua Tree, Santa Barbara, Orange County and St. Lucia.
          </p>
          <p>
            When I’m not working I’m with friends and family, at the beach, reading about new tech, or playing
            basketball.
          </p>
        </div>
      </article>
      <Praise quotes={EVERYONE} dark />
      <Press />
      <Data
        of={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          '@id': `${SITE}/about/`,
          mainEntity: { '@type': 'Person', '@id': PERSON, name: 'Brandon Bibbins', sameAs: [PINTEREST], subjectOf: published(interview) },
        }}
      />
      <Data of={crumbs(['About', '/about/'])} />
    </>
  );
}
