import type { Metadata } from 'next';
import Data from '@/components/Data';
import Edit from '@/components/Edit';
import { galleries } from '@/lib/content';
import { crumbs, gallery, service } from '@/lib/schema';
import { shareCrop } from '@/lib/share';

export const metadata: Metadata = {
  title: 'Los Angeles Fashion & Portrait Photographer',
  description:
    'Fashion, editorial, portrait and branding photos in Los Angeles by Brandon Bibbins, for people, magazines, small businesses and brands.',
  alternates: { canonical: '/portrait-branding/' },
  openGraph: shareCrop('los-angeles-fashion-photographer-green-velvet', 'A woman laughing behind the collar of a green velvet jacket'),
};

export default function Portraits() {
  return (
    <>
      <Edit sets={galleries.portraits} />
      <Data of={service('Fashion, editorial, portrait and branding photography', '/portrait-branding/')} />
      <Data of={gallery('Editorial photos', '/portrait-branding/', galleries.portraits)} />
      <Data of={crumbs(['Editorial', '/portrait-branding/'])} />
    </>
  );
}
