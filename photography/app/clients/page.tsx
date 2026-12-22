import type { Metadata } from 'next';
import PageHead from '@/components/PageHead';

export const metadata: Metadata = {
  title: 'Client galleries',
  description: 'View, download and print the photos from your shoot with Brandon Bibbins.',
  alternates: { canonical: '/clients/' },
};

export default function Clients() {
  return (
    <PageHead title="Client galleries">
      <p>
        Your photos are in your own online gallery. You can look through everything from your shoot, pick favorites,
        order prints and download the full-size files.
      </p>
      <p>
        <a className="button" href="https://bibbins.pixieset.com/">
          Open the galleries
        </a>
      </p>
    </PageHead>
  );
}
