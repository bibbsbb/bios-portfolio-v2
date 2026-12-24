import Link from 'next/link';
import { longDate } from '@/lib/dates';

/** Who made a story and when. The same dates go in the page's data. */
export default function Byline({ photos, published, updated }: { photos?: boolean; published: string; updated?: string }) {
  return (
    <p className="byline">
      {photos ? 'Photographed by' : 'By'} <Link href="/about/">Brandon Bibbins</Link>. Published <time dateTime={published}>{longDate(published, false)}</time>
      {updated && (
        <>
          , updated <time dateTime={updated}>{longDate(updated, false)}</time>
        </>
      )}
      .
    </p>
  );
}
