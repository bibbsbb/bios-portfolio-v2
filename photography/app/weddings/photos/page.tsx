import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Sheets from '@/components/Sheets';
import { Quotes } from '@/components/Words';
import { galleries } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Wedding Photos, Los Angeles',
  description: 'Wedding and engagement photos by Los Angeles photographer Brandon Bibbins, one spread for each couple.',
  alternates: { canonical: '/weddings/photos/' },
};

export default function WeddingPhotos() {
  return (
    <>
      <PageHead title="Weddings" />
      <Sheets sets={galleries.weddings} subject="Wedding" />
      <Quotes />
    </>
  );
}
