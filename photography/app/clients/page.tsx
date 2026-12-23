import type { Metadata } from 'next';
import Data from '@/components/Data';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import { crumbs } from '@/lib/schema';
import { shareCrop } from '@/lib/share';

export const metadata: Metadata = {
  title: 'Client galleries',
  description: 'View, download and print the photos from your shoot with Brandon Bibbins.',
  alternates: { canonical: '/clients/' },
  openGraph: shareCrop('los-angeles-wedding-photo-gallery-veil', 'A bride under a veil lifted wide by the wind, in black and white'),
};

export default function Clients() {
  return (
    <>
    <PageHead title="Client galleries">
      <p>
        Your photos are in your own online gallery. You can look through everything from your shoot, pick favorites,
        order prints and download the full-size files.
      </p>
      <p>Can’t find your link? <Link href="/contact/">Write to me</Link>.</p>
      <p>
        <a className="button" href="https://bibbins.pixieset.com/">
          Open the galleries
        </a>
      </p>
    </PageHead>
      <Data of={crumbs(['Client galleries', '/clients/'])} />
    </>
  );
}
