import type { Metadata } from 'next';
import Edit from '@/components/Edit';
import { galleries } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Los Angeles Fashion & Portrait Photographer',
  description:
    'Fashion, editorial, portrait and branding photos in Los Angeles by Brandon Bibbins, for people, magazines, small businesses and brands.',
  alternates: { canonical: '/portrait-branding/' },
};

export default function Portraits() {
  return <Edit sets={galleries.portraits} />;
}
