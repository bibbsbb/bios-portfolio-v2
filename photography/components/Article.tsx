import Image from 'next/image';
import Link from 'next/link';
import Byline from '@/components/Byline';
import Data from '@/components/Data';
import Kern from '@/components/Kern';
import { LightFinder } from '@/components/Light';
import Linked from '@/components/Linked';
import MoreStories, { More } from '@/components/MoreStories';
import Questions from '@/components/Questions';
import type { Guide } from '@/lib/guides';
import { story } from '@/lib/places';
import { changed } from '@/lib/changed';
import { located } from '@/lib/geo';
import { MOOD_NOTE } from '@/lib/mood';
import { AUTHOR, crumbs, pictures, PUBLISHER } from '@/lib/schema';
import { photoUrl, SITE, type Photo } from '@/lib/site';

type Props = {
  page: Guide;
  /** The list this page belongs to: its name, its address and the words of the link back. */
  list: [name: string, href: string, back: string];
  near?: { href: string; name: string; cover: Photo; alt?: string }[];
  about?: string;
};

/** A guide, a photoshoot spot or a blog post. */
export default function Article({ page, list: [name, base, back], near, about }: Props) {
  const { cover } = page;
  const href = `${base}${page.slug}/`;

  return (
    <article className="story">
      <header className="story-head">
        <h1>
          <Kern>{page.name}</Kern>
        </h1>
        <p>{page.line}</p>
      </header>
      <Image
        className="story-cover"
        src={photoUrl(cover)}
        alt={page.alt}
        width={cover.w}
        height={cover.h}
        sizes="100vw"
        quality={82}
        style={{ objectPosition: page.at }}
        priority
      />
      <div className="story-body">
        {page.parts.flatMap(({ h, p = [], list, rows, light, photo, alt }, i) => [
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
              {rows.map(([k, v, to]) => (
                <div key={k}>
                  <dt>{to ? <Link href={to}>{k}</Link> : k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          ),
          light && <LightFinder key={`${i}-light`} />,
          photo && <Image key={photo.src} src={photoUrl(photo)} alt={alt!} width={photo.w} height={photo.h} sizes="(max-width: 700px) 94vw, 640px" />,
        ])}
        <h2>Questions</h2>
        <Questions of={page.questions} />
        <p>
          <Link className="button" href={page.ask.href}>
            {page.ask.label}
          </Link>
        </p>
        {page.gallery && (
          <p>
            <Link href={page.gallery.href}>{page.gallery.label}</Link>
          </p>
        )}
        <p>
          <Link href={base}>{back}</Link>
        </p>
      </div>
      {near && <More title="More places" of={near} />}
      {page.more && <MoreStories of={page.more.map(story)} />}
      {page.mood && <p className="mood-note">{MOOD_NOTE}</p>}
      {base === '/blog/' && <Byline published={page.published} updated={changed(href)} />}
      <Data
        of={{
          '@context': 'https://schema.org',
          '@type': base === '/blog/' ? 'BlogPosting' : 'Article',
          headline: page.name,
          description: page.description,
          image: photoUrl(cover),
          datePublished: page.published,
          dateModified: changed(href),
          author: AUTHOR,
          publisher: PUBLISHER,
          about: about && { '@type': 'Place', name: about, ...located(page.slug) },
          mainEntityOfPage: { '@id': SITE + href },
        }}
      />
      <Data of={pictures([{ photo: cover, alt: page.alt }, ...page.parts])} />
      <Data of={crumbs([name, base], [page.name, href])} />
    </article>
  );
}
