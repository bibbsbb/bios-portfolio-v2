import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Sheets from '@/components/Sheets';
import { galleries } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Los Angeles Aerial Photography',
  description:
    'Aerial and drone photography of the Los Angeles coast and city by Brandon Bibbins, from the Manhattan Beach Pier to Dodger Stadium.',
  alternates: { canonical: '/aerials/' },
};

export default function Aerials() {
  return (
    <>
      <PageHead title="Aerials">
        <p>
          Drone photography and video of the coast and the city, from the Manhattan Beach Pier to Dodger Stadium.
          Available as wall art and for commercial work.
        </p>
      </PageHead>
      <Sheets sets={galleries.aerials} subject="Aerial and coast" />
    </>
  );
}
