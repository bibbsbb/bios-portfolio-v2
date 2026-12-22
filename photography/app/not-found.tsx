import type { Metadata } from 'next';
import Link from 'next/link';
import PageHead from '@/components/PageHead';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageHead title="Not found">
      <p>There’s no page at this address. It may have moved when the site was rebuilt.</p>
      <p>
        Try <Link href="/portrait-branding/">editorial</Link>, <Link href="/weddings/">weddings</Link>,{' '}
        <Link href="/blog/">stories</Link> or <Link href="/clients/">client galleries</Link>.
      </p>
    </PageHead>
  );
}
