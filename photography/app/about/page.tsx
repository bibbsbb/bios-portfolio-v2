import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Data from '@/components/Data';
import { Press, Quotes } from '@/components/Words';
import { clips } from '@/lib/press';
import { crumbs, PERSON, published } from '@/lib/schema';
import { shareCrop } from '@/lib/share';
import { photoUrl, SITE, social } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Brandon Bibbins, Photographer',
  description:
    'Brandon Bibbins grew up in the South Bay and photographs weddings, families, fashion, portraits and commercial work in Los Angeles, on film and digital.',
  alternates: { canonical: '/about/' },
  openGraph: shareCrop('brandon-bibbins-photographer-beach-camera', 'Brandon crouched on the beach, looking through a camera'),
};

const interview = clips.find((c) => c.kind === 'interview')!;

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
            I started in 2011 with road trips, photographing my college basketball teammates. One of them asked me to
            shoot his wedding that year. By 2019 I had photographed more than 120. I told{' '}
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
      <Quotes />
      <Press />
      <Data
        of={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          '@id': `${SITE}/about/`,
          mainEntity: { '@type': 'Person', '@id': PERSON, name: 'Brandon Bibbins', sameAs: social.map((s) => s.href), subjectOf: published(interview) },
        }}
      />
      <Data of={crumbs(['About', '/about/'])} />
    </>
  );
}
