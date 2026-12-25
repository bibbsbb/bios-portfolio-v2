import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Data from '@/components/Data';
import Linked from '@/components/Linked';
import MoreStories from '@/components/MoreStories';
import Questions from '@/components/Questions';
import { stories } from '@/lib/content';
import { places } from '@/lib/places';
import { crumbs, pictures } from '@/lib/schema';
import { share } from '@/lib/share';
import { pageTitle, photoUrl } from '@/lib/site';
import { spotHref, spots } from '@/lib/spots';

export const dynamicParams = false;

type Props = { params: Promise<{ place: string }> };

export function generateStaticParams() {
  return places.map((p) => ({ place: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { place } = await params;
  const page = places.find((p) => p.slug === place);
  if (!page) return {};
  return {
    title: pageTitle(page.title),
    description: page.description,
    alternates: { canonical: `/${page.slug}/` },
    openGraph: share(page.cover, page.alt),
  };
}

export default async function PlacePage({ params }: Props) {
  const { place } = await params;
  const page = places.find((p) => p.slug === place);
  if (!page) notFound();
  const { cover } = page;
  const near = spots.filter((s) => s.city === page.slug);

  return (
    <article className="story">
      <header className="story-head">
        <h1>{page.title}</h1>
        <p>{page.line}</p>
      </header>
      <Image className="story-cover" src={photoUrl(cover)} alt={page.alt} width={cover.w} height={cover.h} sizes="100vw" quality={82} priority />
      <div className="story-body">
        {page.parts.flatMap(({ h, p, rows, photo, alt }, i) => [
          h && <h2 key={h}>{h}</h2>,
          ...p.map((text, n) => <Linked key={`${i}-${n}`}>{text}</Linked>),
          rows && (
            <dl className="rows" key={`${i}-rows`}>
              {rows.map(([name, text]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>
                    <Linked>{text}</Linked>
                  </dd>
                </div>
              ))}
            </dl>
          ),
          photo && (
            <Image key={photo.src} src={photoUrl(photo)} alt={alt!} width={photo.w} height={photo.h} sizes="(max-width: 700px) 94vw, 640px" />
          ),
        ])}
        {near.length > 1 && (
          <>
            <h2>Where I’ve taken photos</h2>
            <dl className="rows">
              {near.map((s) => (
                <div key={s.slug}>
                  <dt>
                    <Link href={spotHref(s.slug)}>{s.name}</Link>
                  </dt>
                  <dd>{s.line}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
        <h2>Questions</h2>
        <Questions of={page.questions} />
        <p>
          <Link className="button" href="/contact/">
            Ask about your date
          </Link>
        </p>
      </div>
      <MoreStories of={page.more.map((slug) => stories.find((s) => s.slug === slug)!)} />
      <Data of={pictures([{ photo: cover, alt: page.alt }, ...page.parts])} />
      <Data of={crumbs([page.name, `/${page.slug}/`])} />
    </article>
  );
}
