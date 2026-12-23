import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Data from '@/components/Data';
import Kern from '@/components/Kern';
import { LightFinder } from '@/components/Light';
import Linked from '@/components/Linked';
import MoreStories from '@/components/MoreStories';
import Questions from '@/components/Questions';
import { newGuides } from '@/lib/guides';
import { story } from '@/lib/places';
import { crumbs, PERSON } from '@/lib/schema';
import { photoUrl, SITE } from '@/lib/site';

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return newGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = newGuides.find((g) => g.slug === slug);
  if (!guide) return {};
  return {
    title: guide.name,
    description: guide.description,
    alternates: { canonical: `/guides/${slug}/` },
    openGraph: { type: 'article', title: guide.name, description: guide.description, images: [photoUrl(guide.cover)] },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = newGuides.find((g) => g.slug === slug);
  if (!guide) notFound();
  const { cover } = guide;

  return (
    <article className="story">
      <header className="story-head">
        <h1>
          <Kern>{guide.name}</Kern>
        </h1>
        <p>{guide.line}</p>
      </header>
      <Image
        className="story-cover"
        src={photoUrl(cover)}
        alt={guide.alt}
        width={cover.w}
        height={cover.h}
        sizes="100vw"
        quality={82}
        style={{ objectPosition: guide.at }}
        priority
      />
      <div className="story-body">
        {guide.parts.flatMap(({ h, p = [], list, rows, light, photo, alt }, i) => [
          h && <h2 key={h}>{h}</h2>,
          ...p.map((text, n) => <Linked key={`${i}-${n}`}>{text}</Linked>),
          list && (
            <ul key={`${i}-list`}>
              {list.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          ),
          rows && (
            <dl className="rows" key={`${i}-rows`}>
              {rows.map(([k, v, href]) => (
                <div key={k}>
                  <dt>{href ? <Link href={href}>{k}</Link> : k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          ),
          light && <LightFinder key={`${i}-light`} />,
          photo && <Image key={photo.src} src={photoUrl(photo)} alt={alt!} width={photo.w} height={photo.h} sizes="(max-width: 700px) 94vw, 640px" />,
        ])}
        <h2>Questions</h2>
        <Questions of={guide.questions} />
        <p>
          <Link className="button" href={guide.ask.href}>
            {guide.ask.label}
          </Link>
        </p>
        {guide.gallery && (
          <p>
            <Link href={guide.gallery.href}>{guide.gallery.label}</Link>
          </p>
        )}
        <p>
          <Link href="/guides/">All the guides</Link>
        </p>
      </div>
      {guide.more && <MoreStories of={guide.more.map(story)} />}
      <Data
        of={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: guide.name,
          description: guide.description,
          image: photoUrl(cover),
          datePublished: guide.published,
          author: { '@id': PERSON },
          mainEntityOfPage: `${SITE}/guides/${slug}/`,
        }}
      />
      <Data of={crumbs(['Guides', '/guides/'], [guide.name, `/guides/${slug}/`])} />
    </article>
  );
}
