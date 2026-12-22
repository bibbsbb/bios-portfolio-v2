import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';
import Sheets from '@/components/Sheets';
import { galleries } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Family & Maternity Photos, Los Angeles',
  description: 'Family and maternity photos by Los Angeles photographer Brandon Bibbins, one spread for each session.',
  alternates: { canonical: '/maternity-family/photos/' },
};

export default function FamilyPhotos() {
  return (
    <>
      <PageHead title="Families" />
      <Sheets sets={galleries.families} subject="Family" />
    </>
  );
}
