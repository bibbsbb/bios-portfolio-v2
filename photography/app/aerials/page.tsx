import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import PageHead from '@/components/PageHead';
import Sheets from '@/components/Sheets';
import { galleries } from '@/lib/content';
import { crumbs, gallery, service } from '@/lib/schema';
import { share } from '@/lib/share';

export const metadata: Metadata = {
  title: 'Los Angeles Aerial Photography',
  description:
    'Aerial and drone photography of the Los Angeles coast and city by Brandon Bibbins, from the Manhattan Beach Pier to Dodger Stadium.',
  alternates: { canonical: '/aerials/' },
  openGraph: share(galleries.aerials.find((s) => s.id === 'view-1')!.photos[0], 'The Manhattan Beach Pier and coastline from the air at golden hour'),
};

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
      <Data of={service('Aerial photography', '/aerials/')} />
      <Data of={gallery('Aerial photos', '/aerials/', galleries.aerials)} />
      <Data of={crumbs(['Aerials', '/aerials/'])} />
    </>
  );
}
