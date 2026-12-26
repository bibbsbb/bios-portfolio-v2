import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import Kind from '@/components/Kind';
import Linked from '@/components/Linked';
import Moving from '@/components/Moving';
import PageHead from '@/components/PageHead';
import Questions from '@/components/Questions';
import Spread from '@/components/Spread';
import vinexpo from '@/content/vinexpo.json';
import { work } from '@/lib/commercial';
import { VINEXPO } from '@/lib/press';
import type { Question } from '@/lib/places';
import { crumbs, pictures, service } from '@/lib/schema';
import { share } from '@/lib/share';
import type { Pic } from '@/lib/site';

const PATH = '/commercial-events/';

export const metadata: Metadata = {
  title: 'Commercial & Event Photographer, Los Angeles',
  description:
    'Event, product, real estate and school photography, and video, in Manhattan Beach, El Segundo, the rest of the South Bay and Los Angeles.',
  alternates: { canonical: PATH },
  openGraph: share(work.cups, work.cups.alt!),
};

/** Each photo opens the booking form with its kind of shoot already picked. */
const to = (kind: string, ...names: (keyof typeof work)[]): Pic[] => names.map((n) => ({ photo: work[n], alt: work[n].alt, href: `/contact/#${kind}` }));

const questions: Question[] = [
  { q: 'What do you need for a quote?', a: 'What you want photographed, the place, the date, the hours, and where the photos will be used. A budget range helps too.' },
  { q: 'Why does it matter where the photos will be used?', a: 'A post on your own page and a national ad are different jobs, so it changes the price. Tell me where they will run and for how long.' },
  {
    q: 'Do we need a permit?',
    a: [
      'Not in a studio. A commercial shoot on a street, in a park or on a beach around Los Angeles usually needs one, and each city has its own rules. Here is what I know about photo permits.',
      [['what I know about photo permits', '/guides/photo-permits-los-angeles/']],
    ],
  },
  { q: 'Can you do photos and video on the same job?', a: 'Yes. Tell me both when you write, so I can plan the time.' },
  { q: 'Do you shoot from the air?', a: ['Yes. I shoot drone photos and video. The aerials page shows the coast and the city.', [['aerials page', '/aerials/']]] },
];

export default function Commercial() {
  return (
    <div className="kinds-page">
      <PageHead title="Commercial and events">
        <p>
          Photos and video for <a href="#product">brands</a>, <a href="#event">hosts</a>, <a href="#real-estate">agents</a> and <a href="#school">schools</a> in Manhattan Beach, El Segundo, the rest of the
          South Bay and Los Angeles.
        </p>
      </PageHead>
      <Moving>
        <Spread shape="wide" label="Product" pics={to('product', 'cups')} />
        <Kind id="product" title="Product" book="product">
          For brands and small businesses. Tell me what the product is, how many there are and where the photos will run.
        </Kind>
        <Spread shape="left" label="Cars and bottles" pics={to('product', 'headlight', 'bottles', 'wheel')} />

        <Kind id="event" title="Events" book="event">
          Parties, launches, trade shows and company events. Send me the date, the place, the number of guests and the hours you need. See{' '}
          <Link href={VINEXPO}>Martha Stewart at Vinexpo New York</Link>.
        </Kind>
        <Spread shape="row" label="Martha Stewart at Vinexpo New York" pics={[vinexpo.bottle, vinexpo.arriving].map((photo) => ({ photo, alt: photo.alt, href: VINEXPO }))} />
        <Spread shape="row" label="At a trade show" pics={to('event', 'tasting', 'booth')} />

        <Kind id="real-estate" title="Real estate" book="real">
          Homes, rentals and commercial spaces, inside, outside and from the air. Send me the address, the size and the day it goes on the market.
        </Kind>
        <Spread shape="right" label="Homes" pics={to('real', 'courtyard', 'fromAbove', 'kitchen')} />

        <Kind id="school" title="Schools" book="school">
          Graduations, campus photos, and school and class portraits. Send me the school, the date and the number of students.
        </Kind>
        <Spread shape="row" label="Schools" pics={to('school', 'graduation', 'library')} />

        <Kind id="video" title="Video" book="video">
          On its own or with the photos. Tell me what you want filmed, where, and how long you need me there.
        </Kind>
      </Moving>

      <div className="facts">
        <section>
          <h2>Where</h2>
          <Linked>
            {[
              'Manhattan Beach, El Segundo, Redondo Beach, Torrance, Palos Verdes and the rest of Los Angeles.',
              [
                ['Manhattan Beach', '/manhattan-beach-photographer/'],
                ['El Segundo', '/el-segundo-photographer/'],
                ['Redondo Beach', '/redondo-beach-photographer/'],
                ['Torrance', '/torrance-photographer/'],
                ['Palos Verdes', '/palos-verdes-photographer/'],
                ['Los Angeles', '/los-angeles-photographer/'],
              ],
            ]}
          </Linked>
        </section>
        <section>
          <h2>Questions</h2>
          <Questions of={questions} />
          <p className="facts-go">
            <Link className="button" href="/contact/">
              Ask for a quote
            </Link>{' '}
            <Link href="/corporate-headshots/">Corporate headshots</Link>{' '}
            <Link href="/portrait-branding/">Portraits and branding</Link>
          </p>
        </section>
      </div>
      <Data of={service('Event photography', `${PATH}#event`)} />
      <Data of={service('Product photography', `${PATH}#product`)} />
      <Data of={service('Real estate photography', `${PATH}#real-estate`)} />
      <Data of={service('School portrait photography', `${PATH}#school`)} />
      <Data of={service('Video production', `${PATH}#video`)} />
      <Data of={pictures(Object.values(work).map((photo) => ({ photo })))} />
      <Data of={crumbs(['Commercial and events', PATH])} />
    </div>
  );
}
