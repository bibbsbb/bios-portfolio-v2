import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Article from '@/components/Article';
import { articleMeta, newGuides } from '@/lib/guides';

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return newGuides.find((g) => g.slug === slug);
};

export function generateStaticParams() {
  return newGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const guide = await find(props);
  return guide ? articleMeta(guide, '/guides/') : {};
}

export default async function GuidePage(props: Props) {
  const guide = await find(props);
  if (!guide) notFound();
  return <Article page={guide} list={['Guides', '/guides/', 'All the guides']} />;
}
