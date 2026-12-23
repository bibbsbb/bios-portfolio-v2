import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Article from '@/components/Article';
import { articleMeta } from '@/lib/guides';
import { pageTitle } from '@/lib/site';
import { venueNamed, venues } from '@/lib/venues';

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return venues.find((v) => v.slug === slug);
};

export function generateStaticParams() {
  return venues.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const venue = await find(props);
  return venue ? { ...articleMeta(venue, '/wedding-venues/'), title: pageTitle(venue.title) } : {};
}

export default async function VenuePage(props: Props) {
  const venue = await find(props);
  if (!venue) notFound();
  return (
    <Article
      page={venue}
      list={['Wedding venues', '/wedding-venues/', 'All the wedding venues']}
      near={venue.near.map(venueNamed)}
      about={venue.name}
    />
  );
}
