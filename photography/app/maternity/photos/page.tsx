import type { Metadata } from 'next';
import Link from 'next/link';
import Data from '@/components/Data';
import PageHead from '@/components/PageHead';
import Sheets from '@/components/Sheets';
import { maternity } from '@/lib/content';
import { crumbs, gallery } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Maternity Photos, Los Angeles',
  description: 'Maternity photos by Los Angeles photographer Brandon Bibbins, in the studio and on the beach, one spread for each shoot.',
  alternates: { canonical: '/maternity/photos/' },
};

export default function MaternityPhotos() {
  return (
    <>
      <PageHead title="Maternity">
        <p>Maternity photos in the studio, by a window and on the beach around Los Angeles.</p>
        <p>
          Planning yours? Start with the <Link href="/guides/maternity-photo-guide/">maternity photo guide</Link>.
        </p>
      </PageHead>
      <Sheets sets={maternity} subject="Maternity" moving />
      <Data of={gallery('Maternity photos', '/maternity/photos/', maternity)} />
      <Data of={crumbs(['Maternity', '/maternity/'], ['Photos', '/maternity/photos/'])} />
    </>
  );
}
