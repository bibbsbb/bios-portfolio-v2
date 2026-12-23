import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import PageHead from '@/components/PageHead';
import Sheets from '@/components/Sheets';
import { galleries } from '@/lib/content';
import { crumbs, gallery } from '@/lib/schema';
import { share } from '@/lib/share';

export const metadata: Metadata = {
  title: 'Family & Maternity Photos, Los Angeles',
  description: 'Family and maternity photos by Los Angeles photographer Brandon Bibbins, one spread for each session.',
  alternates: { canonical: '/maternity-family/photos/' },
  openGraph: share(galleries.families[0].photos[0], 'An expecting couple sitting close in warm window light, both laughing'),
};

export default function FamilyPhotos() {
  return (
    <>
      <PageHead title="Families">
        <p>Families and growing families in the studio, outside and at the beach around Los Angeles.</p>
        <p>
          Planning yours? See <Link href="/guides/what-to-wear-for-family-photos/">what to wear</Link>.
        </p>
      </PageHead>
      <Sheets sets={galleries.families} subject="Family" moving />
      <Data of={gallery('Family photos', '/maternity-family/photos/', galleries.families)} />
      <Data of={crumbs(['Families', '/maternity-family/'], ['Photos', '/maternity-family/photos/'])} />
    </>
  );
}
