import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import PageHead from '@/components/PageHead';
import Sheets from '@/components/Sheets';
import Praise from '@/components/couple/Praise';
import { WEDDINGS } from '@/lib/praise';
import { coverOf, galleries, stories } from '@/lib/content';
import { crumbs, gallery } from '@/lib/schema';
import { share } from '@/lib/share';

export const metadata: Metadata = {
  title: 'Wedding Photos, Los Angeles',
  description: 'Wedding and engagement photos by Los Angeles photographer Brandon Bibbins: ceremonies, couples, wedding parties and the small details.',
  alternates: { canonical: '/weddings/photos/' },
  openGraph: share(coverOf(stories.find((s) => s.slug === 'the-odonnell-house-wedding-palm-springs')!)!, 'A bride and groom kissing in a desert garden, her long veil lifted by the wind beside pink bougainvillea'),
};

export default function WeddingPhotos() {
  return (
    <>
      <PageHead title="Weddings">
        <p>Weddings and engagements in Los Angeles, Malibu, Palos Verdes and Palm Springs.</p>
        <p>
          Read the <Link href="/blog/">wedding stories</Link>, or see the <Link href="/wedding-venues/">venues I’ve photographed</Link>.
        </p>
      </PageHead>
      <Sheets sets={galleries.weddings} subject="Wedding" moving />
      <Praise quotes={WEDDINGS} weddings />
      <Data of={gallery('Wedding photos', '/weddings/photos/', galleries.weddings)} />
      <Data of={crumbs(['Weddings', '/weddings/'], ['Photos', '/weddings/photos/'])} />
    </>
  );
}
