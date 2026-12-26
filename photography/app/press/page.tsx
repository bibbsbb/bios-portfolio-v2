import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Data from '@/components/Data';
import Kern from '@/components/Kern';
import PageHead from '@/components/PageHead';
import { clips, type Clip } from '@/lib/press';
import { crumbs, published } from '@/lib/schema';
import { share } from '@/lib/share';
import { photoUrl, SITE } from '@/lib/site';

const [first] = clips;

export const metadata: Metadata = {
  title: 'Press & Published Photography',
  description:
    'Published photography by Brandon Bibbins: Style Me Pretty, EDGE, The Martha Blog, 100 Layer Cake, The Knot and more, with a link to each one.',
  alternates: { canonical: '/press/' },
  openGraph: share(first.photo!, first.alt!),
};

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2021-01-07" reads as "January 2021", and "2019" stays "2019". */
const when = (date?: string) => {
  if (!date) return '';
  const [year, month] = date.split('-');
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
};

function Links({ of: c }: { of: Clip }) {
  return (
    <p className="clip-go">
      {c.here && <Link href={c.here.href}>{`${c.here.label} `}</Link>}
      <a href={c.href}>{c.archived ? 'Saved copy of the article' : `Read it at ${c.name}`}</a>
    </p>
  );
}

export default function PressPage() {
  const shown = clips.filter((c) => c.photo);
  const rest = clips.filter((c) => !c.photo);
  return (
    <>
      <PageHead title="Press">
        <p>Magazines, wedding publications and blogs that have run my photos, with a link to each one.</p>
      </PageHead>

      <div className="clips">
        {shown.map((c, i) => (
          <article key={c.id} id={c.id} className="clip">
            <Image
              src={photoUrl(c.photo!)}
              alt={c.alt!}
              width={c.photo!.w}
              height={c.photo!.h}
              sizes={c.photo!.w > c.photo!.h ? '(max-width: 800px) 100vw, 60vw' : '(max-width: 800px) 100vw, 45vw'}
              quality={82}
              priority={i === 0}
              style={{ '--r': c.photo!.w / c.photo!.h } as React.CSSProperties}
            />
            <div>
              <h2>
                <Kern>{c.name}</Kern>
              </h2>
              <p className="clip-title">{c.title}</p>
              <p>{c.line}</p>
              <p className="clip-date">{when(c.date)}</p>
              <Links of={c} />
            </div>
          </article>
        ))}
      </div>

      <section className="clips-more">
        <h2>Also published</h2>
        <ul>
          {rest.map((c) => (
            <li key={c.id} id={c.id}>
              <h3>
                <Kern>{c.name}</Kern>
              </h3>
              <div>
                <p className="clip-title">{c.title}</p>
                <p>{c.line}</p>
                <Links of={c} />
              </div>
              <p className="clip-date">{when(c.date)}</p>
            </li>
          ))}
        </ul>
        <p id="also">Also featured by The Hollywood Reporter, Inside Weddings, Brides and Martha Stewart Wine Co.</p>
        <p>
          For permission to publish a photo, <Link href="/contact/">write to me</Link> with the picture and where it will run.
        </p>
      </section>

      <Data
        of={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': `${SITE}/press/`,
          mainEntity: { '@type': 'ItemList', itemListElement: clips.map((c, i) => ({ '@type': 'ListItem', position: i + 1, item: published(c) })) },
        }}
      />
      <Data of={crumbs(['Press', '/press/'])} />
    </>
  );
}
