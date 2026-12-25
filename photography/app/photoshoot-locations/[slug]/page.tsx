import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Article from '@/components/Article';
import { articleMeta } from '@/lib/guides';
import { pageTitle } from '@/lib/site';
import { spotHref, spots } from '@/lib/spots';

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return spots.find((s) => s.slug === slug);
};

export function generateStaticParams() {
  return spots.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const spot = await find(props);
  return spot ? { ...articleMeta(spot, '/photoshoot-locations/'), title: pageTitle(spot.title) } : {};
}

export default async function SpotPage(props: Props) {
  const spot = await find(props);
  if (!spot) notFound();
  const near = spot.near.map((slug) => spots.find((s) => s.slug === slug)!);
  return (
    <Article
      page={spot}
      list={['Photoshoot locations', '/photoshoot-locations/', 'All the photoshoot locations']}
      near={near.map((s) => ({ href: spotHref(s.slug), name: s.name, cover: s.cover, alt: s.alt }))}
      about={spot.name}
    />
  );
}
