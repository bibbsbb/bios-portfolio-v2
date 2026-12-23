import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import PageHead from '@/components/PageHead';
import Sheets from '@/components/Sheets';
import { Quotes } from '@/components/Words';
import { galleries } from '@/lib/content';
import { crumbs, gallery } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Wedding Photos, Los Angeles',
  description: 'Wedding and engagement photos by Los Angeles photographer Brandon Bibbins: ceremonies, couples, wedding parties and the small details.',
  alternates: { canonical: '/weddings/photos/' },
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
      <Quotes />
      <Data of={gallery('Wedding photos', '/weddings/photos/', galleries.weddings)} />
      <Data of={crumbs(['Weddings', '/weddings/'], ['Photos', '/weddings/photos/'])} />
    </>
  );
}
