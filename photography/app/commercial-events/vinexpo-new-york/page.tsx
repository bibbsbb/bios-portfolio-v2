import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Data from '@/components/Data';
import Kern from '@/components/Kern';
import Linked from '@/components/Linked';
import Moving from '@/components/Moving';
import vinexpo from '@/content/vinexpo.json';
import { clips, clipsFor, VINEXPO } from '@/lib/press';
import { crumbs, image, PERSON, published } from '@/lib/schema';
import { share } from '@/lib/share';
import { photoUrl, SITE } from '@/lib/site';

const { bottle, arriving, hall, tasting, sip, listening, talking } = vinexpo;
const all = Object.values(vinexpo);
const JAVITS = {
  '@type': 'Place',
  name: 'Jacob K. Javits Convention Center',
  address: { '@type': 'PostalAddress', addressLocality: 'New York', addressRegion: 'NY', addressCountry: 'US' },
  geo: { '@type': 'GeoCoordinates', latitude: 40.7584, longitude: -74.0022 },
};
const martha = clips.find((c) => c.id === 'martha-blog')!;
const chilled = clips.find((c) => c.id === 'chilled')!;
const description = 'Photos of Martha Stewart at Vinexpo New York in March 2018, by Brandon Bibbins. Published on The Martha Blog.';

export const metadata: Metadata = {
  title: { absolute: 'Martha Stewart at Vinexpo New York | Brandon Bibbins' },
  description,
  alternates: { canonical: VINEXPO },
  openGraph: share(bottle, bottle.alt),
};

type Still = typeof bottle;
const Shot = ({ of: p, sizes = '(max-width: 800px) 100vw, 50vw' }: { of: Still; sizes?: string }) => (
  <div className="sheet-still" style={{ '--r': p.w / p.h } as React.CSSProperties}>
    <Image src={photoUrl(p)} alt={p.alt} width={p.w} height={p.h} sizes={sizes} quality={82} />
  </div>
);

export default function Vinexpo() {
  return (
    <article className="story">
      <header className="story-head">
        <h1>
          <Kern>Martha Stewart at Vinexpo</Kern>
        </h1>
        <p>A wine trade show in New York, March 2018</p>
      </header>
      <Image className="story-cover" src={photoUrl(bottle)} alt={bottle.alt} width={bottle.w} height={bottle.h} sizes="100vw" quality={82} priority />
      <div className="story-body">
        <Linked>
          {[
            'Vinexpo is a trade show for wine. In 2018 it came to the Javits Center for two days. I was there with DRINKS, the wine company, and photographed Martha Stewart as she went from booth to booth.',
            [],
          ]}
        </Linked>
        <Linked>
          {[
            'She put the photos on The Martha Blog that week, credited to “Brandon Bibbins of DRINKS.” Chilled magazine ran one of my photos in its recap of the show.',
            [
              ['The Martha Blog', martha.href],
              ['its recap of the show', chilled.href],
            ],
          ]}
        </Linked>
      </div>
      <div className="stills">
        <Moving>
          <section className="sheet sheet-row" aria-label="Arriving">
            <Shot of={hall} />
            <Shot of={arriving} />
          </section>
          <section className="sheet sheet-row" aria-label="Tasting">
            <Shot of={tasting} />
            <Shot of={sip} />
          </section>
          <section className="sheet sheet-row" aria-label="Talking wine">
            <Shot of={listening} />
            <Shot of={talking} />
          </section>
        </Moving>
      </div>
      <div className="story-body">
        <h2>Photos at a trade show</h2>
        <p>
          I photograph trade shows, launches, parties and company events. Send me the date, the place, the number of guests and the hours you need.
        </p>
        <p>
          <Link className="button" href="/contact/#event">
            Ask about your event
          </Link>
        </p>
        <p>
          <Link href="/commercial-events/">Commercial and event photography</Link>
        </p>
        <p>
          <Link href="/press/">More published work</Link>
        </p>
      </div>
      <Data
        of={{
          '@context': 'https://schema.org',
          '@type': 'ImageGallery',
          name: 'Martha Stewart at Vinexpo New York, March 2018',
          description,
          url: SITE + VINEXPO,
          author: { '@id': PERSON },
          about: [
            { '@type': 'Person', name: 'Martha Stewart' },
            JAVITS,
          ],
          image: all.map((p) => ({ ...image(p), contentLocation: JAVITS })),
          citation: clipsFor(VINEXPO).map(published),
        }}
      />
      <Data of={crumbs(['Commercial and events', '/commercial-events/'], ['Martha Stewart at Vinexpo New York', VINEXPO])} />
    </article>
  );
}
