import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import Kind from '@/components/Kind';
import Linked from '@/components/Linked';
import Moving from '@/components/Moving';
import PageHead from '@/components/PageHead';
import Questions from '@/components/Questions';
import Spread from '@/components/Spread';
import { headshots } from '@/lib/headshots';
import type { Question } from '@/lib/places';
import { crumbs, service } from '@/lib/schema';
import { shareCrop } from '@/lib/share';
import type { Pic } from '@/lib/site';

const PATH = '/corporate-headshots/';
const BOOK = 'corporate';

export const metadata: Metadata = {
  title: 'Corporate Headshots, Los Angeles & South Bay',
  description:
    'Corporate and business headshots, team photos and executive portraits for companies in El Segundo, Manhattan Beach, Torrance and Los Angeles. At your office or in a studio.',
  alternates: { canonical: PATH },
  openGraph: shareCrop('corporate-headshots-los-angeles-office-team', 'Four women from one team standing together in an office'),
};

/** Each photo opens the booking form with headshots already picked. */
const to = (...names: (keyof typeof headshots)[]): Pic[] => names.map((n) => ({ photo: headshots[n], alt: headshots[n].alt!, href: `/contact/#${BOOK}` }));

const questions: Question[] = [
  { q: 'Can you come to our office?', a: 'Yes. We can shoot at your office, in a studio or outside. Tell me about the room when you write.' },
  { q: 'How much does it cost?', a: 'You get a custom quote. Send me the number of people, the address, a date and where the photos will go.' },
  {
    q: 'What should people wear?',
    a: [
      'What they would wear to meet a client. One outfit is enough. Plain colors work best, and small tight patterns can shimmer on a screen. The prep guide has more.',
      [['The prep guide', '/guides/portrait-and-branding-shoot-prep/']],
    ],
  },
  { q: 'What if someone hates having their photo taken?', a: 'That’s common. I tell them where to stand, where to look and what to do with their hands.' },
  { q: 'Can you shoot video or an event on the same job?', a: ['Yes. Tell me when you write, so I can plan the time. See commercial and events.', [['commercial and events', '/commercial-events/']]] },
];

export default function Corporate() {
  return (
    <div className="kinds-page">
      <PageHead title="Corporate headshots">
        <p>
          I’m Brandon Bibbins. I photograph staff at your office or in a studio: business <a href="#headshots">headshots</a>, <a href="#teams">team photos</a>, <a href="#leaders">executive portraits</a> and photos of <a href="#work">people at work</a>, for companies in El Segundo,
          Manhattan Beach, the rest of the South Bay and Los Angeles.
        </p>
      </PageHead>
      <Moving>
        <Spread shape="left" label="An office team" pics={to('team', 'arms', 'desk')} />
        <Kind id="headshots" title="Headshots" book={BOOK}>
          For one person or the whole staff. Everyone gets the same light and the same backdrop, so the photos match on your team page.
        </Kind>
        <Spread shape="row" label="Two business headshots" pics={to('velvet', 'blazer')} />
        <Spread shape="row" label="Two officers, same light and backdrop" pics={to('officer', 'officerTwo')} />

        <Kind id="teams" title="Teams" book={BOOK}>
          Group photos for your website, press and hiring pages. Pick a day when everyone is in.
        </Kind>
        <Spread shape="row" label="Teams" pics={to('crew', 'partners')} />

        <Kind id="leaders" title="Founders and executives" book={BOOK}>
          Portraits for press, talks, books and your website. We can use your office, your home or a studio, and take some wide ones with room for words.
        </Kind>
        <Spread shape="strip" label="Founders and executives" pics={to('stairs', 'guitars', 'red')} />

        <Kind id="work" title="People at work" book={BOOK}>
          Your own people where they work, in place of stock photos. Tell me where the work happens and what I need to wear to be safe there.
        </Kind>
        <Spread shape="right" label="People at work" pics={to('builder', 'tablet', 'site')} />
      </Moving>

      <div className="facts">
        <section id="ready">
          <h2>Get your team ready</h2>
          <ul>
            <li>Pick a room with some space and a plug.</li>
            <li>Give each person a time, and leave a gap for the late ones.</li>
            <li>A week before, tell everyone what to wear.</li>
            <li>Send me the shapes you need: square for profiles, wide for the website, upright and wide for press.</li>
            <li>Tell me if you hire often, so we choose a look that is easy to repeat.</li>
          </ul>
        </section>
        <section>
          <h2>Where</h2>
          <Linked>
            {[
              'El Segundo, Manhattan Beach, Redondo Beach, Torrance, Palos Verdes and Los Angeles.',
              [
                ['El Segundo', '/el-segundo-photographer/'],
                ['Manhattan Beach', '/manhattan-beach-photographer/'],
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
            <Link className="button" href={`/contact/#${BOOK}`}>
              Ask for a quote
            </Link>
            <Link href="/portrait-branding/">Portraits and branding</Link>
          </p>
        </section>
      </div>
      <Data of={service('Corporate headshot photography', PATH)} />
      <Data of={crumbs(['Corporate headshots', PATH])} />
    </div>
  );
}
