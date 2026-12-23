import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import PageHead from '@/components/PageHead';
import Sheets from '@/components/Sheets';
import Questions from '@/components/Questions';
import { galleries } from '@/lib/content';
import type { Question } from '@/lib/places';
import { crumbs, gallery, service } from '@/lib/schema';
import { share } from '@/lib/share';

export const metadata: Metadata = {
  title: 'Los Angeles Aerial Photography',
  description:
    'Aerial and drone photography of the Los Angeles coast and city by Brandon Bibbins, from the Manhattan Beach Pier to Dodger Stadium.',
  alternates: { canonical: '/aerials/' },
  openGraph: share(galleries.aerials.find((s) => s.id === 'view-1')!.photos[0], 'The Manhattan Beach Pier and coastline from the air at golden hour'),
};

const questions: Question[] = [
  { q: 'Do you shoot stills and video?', a: 'Yes, both, and on the same flight if you need them.' },
  { q: 'Can I buy a print?', a: ['Yes. These are available as wall art. Tell me which one and how big.', [['Tell me which one', '/contact/#something']]] },
  {
    q: 'Can you photograph a house from the air?',
    a: ['Yes. See real estate photography, and send me the address so I can check the airspace.', [['real estate photography', '/commercial-events/#real-estate']]],
  },
  {
    q: 'When is the best time to fly?',
    a: ['Early or late, when the sun is low and shows the shape of the water and the buildings. There is more in how to plan an aerial shoot.', [['how to plan an aerial shoot', '/guides/how-to-plan-an-aerial-shoot/']]],
  },
];

export default function Aerials() {
  return (
    <>
      <PageHead title="Aerials">
        <p>
          Drone photography and video of the coast and the city, from the Manhattan Beach Pier to Dodger Stadium.
          Available as wall art and for <Link href="/commercial-events/">commercial work</Link>.
        </p>
        <p>
          Need something shot? Read <Link href="/guides/how-to-plan-an-aerial-shoot/">how to plan an aerial shoot</Link>.
        </p>
      </PageHead>
      <Sheets sets={galleries.aerials} subject="Aerial and coast" />
      <div className="facts">
        <section>
          <h2>Questions</h2>
          <Questions of={questions} />
          <p className="facts-go">
            <Link className="button" href="/contact/#aerial">
              Book a flight
            </Link>
            <Link href="/manhattan-beach-photographer/">Manhattan Beach</Link>
          </p>
        </section>
      </div>
      <Data of={service('Aerial photography', '/aerials/')} />
      <Data of={gallery('Aerial photos', '/aerials/', galleries.aerials)} />
      <Data of={crumbs(['Aerials', '/aerials/'])} />
    </>
  );
}
