import Link from 'next/link';
import { longDate } from '@/lib/dates';

/** Who made it and when. A couple's story shows no dates: Brandon does not want them there. */
export default function Byline({ photos, shared, published, updated }: { photos?: boolean; shared?: string; published: string; updated?: string }) {
  if (photos)
    return (
      <p className="byline">
        Photographed by {shared && `${shared} and `}
        <Link href="/about/">Brandon Bibbins</Link>.
      </p>
    );
  return (
    <p className="byline">
      By <Link href="/about/">Brandon Bibbins</Link>. Published <time dateTime={published}>{longDate(published, false)}</time>
      {updated && (
        <>
          , updated <time dateTime={updated}>{longDate(updated, false)}</time>
        </>
      )}
      .
    </p>
  );
}
