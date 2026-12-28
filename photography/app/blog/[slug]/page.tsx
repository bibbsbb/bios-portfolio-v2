import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Article from '@/components/Article';
import Byline from '@/components/Byline';
import Data from '@/components/Data';
import Deck from '@/components/Deck';
import Kern from '@/components/Kern';
import Linked from '@/components/Linked';
import MoreStories from '@/components/MoreStories';
import Questions from '@/components/Questions';
import Wall from '@/components/Wall';
import type { Para } from '@/lib/places';
import { coverOf, photosOf, stories, venueStories, type Block } from '@/lib/content';
import { decks } from '@/lib/decks';
import { articleMeta } from '@/lib/guides';
import { posts } from '@/lib/posts';
import { changed } from '@/lib/changed';
import { located } from '@/lib/geo';
import { MOOD_NOTE } from '@/lib/mood';
import { clipsFor } from '@/lib/press';
import { AUTHOR, crumbs, pictures, published, PUBLISHER } from '@/lib/schema';
import { share, shareCrop } from '@/lib/share';
import { pageTitle, photoUrl, SITE } from '@/lib/site';
import { storyExtra } from '@/lib/story-extra';
import { venueFacts } from '@/lib/venue-facts';

export const dynamicParams = false;

/** News that came after a story was written. */
const notes: Record<string, Para> = {
  'wayfarers-chapel-wedding': [
    'Update, December 2026: the chapel closed in February 2024 because of land movement and was taken apart that year. It is not taking weddings. See Palos Verdes for more.',
    [
      ['It is not taking weddings', 'https://wayfarerschapel.org/?p=30'],
      ['Palos Verdes', '/palos-verdes-photographer/'],
    ],
  ],
};

type Props = { params: Promise<{ slug: string }> };

/** Lets Google show the photos large. */
const LARGE: Metadata['robots'] = { index: true, follow: true, 'max-image-preview': 'large' };

export function generateStaticParams() {
  return [...posts, ...stories].map((s) => ({ slug: s.slug }));
}

/** Search results show about 155 characters, so keep the whole sentences that fit, unless that leaves very little. */
function brief(text: string) {
  if (text.length <= 160) return text;
  let whole = '';
  for (const sentence of text.match(/[^.!?]+[.!?]+/g) ?? []) {
    if ((whole + sentence).length > 160) break;
    whole += sentence;
  }
  return whole.length > 90 ? whole.trim() : `${text.slice(0, 150).replace(/\s+\S*$/, '')}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (post) return { ...articleMeta(post, '/blog/'), robots: LARGE };
  const story = stories.find((s) => s.slug === slug);
  if (!story) return {};
  const cover = coverOf(story);
  return {
    title: pageTitle(story.title),
    description: brief(story.description),
    alternates: { canonical: `/blog/${slug}/` },
    robots: LARGE,
    // The one post without photos borrows a portrait.
    openGraph: { ...(cover ? share(cover, cover.alt ?? story.title) : shareCrop('los-angeles-portrait-photographer-painter-studio', 'A painter in a dark scarf standing in his studio')), type: 'article' },
  };
}

/** "Hotel: A hotel room can" reads better with the first part in bold. */
function Item({ text }: { text: string }) {
  const [, lead, rest] = text.match(/^([^:.?]{3,60}[:?])\s(.+)$/) ?? [];
  return <li>{lead ? <><strong>{lead}</strong> {rest}</> : text}</li>;
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (post) return <Article page={post} list={['Stories', '/blog/', 'All the stories']} />;
  const story = stories.find((s) => s.slug === slug);
  if (!story) notFound();
  const cover = coverOf(story);
  const facts = venueFacts[slug];
  const extra = storyExtra[slug];
  const press = clipsFor(`/blog/${slug}/`);
  const isGuide = story.kind === 'guide';
  const ask = isGuide ? slug.startsWith('an-engagement') && 'engagement' : story.kind;
  const at = venueStories.findIndex((s) => s.slug === slug);
  const next = [1, 2].map((n) => venueStories[(at + n + venueStories.length) % venueStories.length]);
  const shownBefore = (i: number) =>
    story.body.slice(0, i).reduce((n, b) => n + (b.t === 'photos' ? b.items.length : 0), 0);

  const plan = decks[slug];
  const shots = photosOf(story).map((p, i) => ({ ...p, alt: p.alt ?? `${story.name}, photo ${i + 1} of ${story.photoCount}` }));
  // A story told in slides: its words by the heading they are under, and the thank you after the last photos.
  const said: Record<string, { text: string; links: [string, string][] }> = {};
  const lastPhotos = story.body.findLastIndex((b) => b.t === 'photos');
  const thanks = plan?.slides.at(-1)?.words === 'closing';
  if (plan) {
    let under = '';
    let nth = 0;
    story.body.forEach((b, i) => {
      if (b.t === 'heading') [under, nth] = [b.text, 0];
      if (b.t !== 'text') return;
      if (i > lastPhotos) said.closing ??= b;
      else said[++nth > 1 ? `${under} ${nth}` : under] = b;
    });
  }

  const words = plan ? story.body.slice(lastPhotos + (thanks ? 2 : 1)) : story.body;

  const show = (block: Block, i: number) => {
    switch (block.t) {
      case 'heading':
        return (
          <h2 key={i}>
            <Kern>{block.text}</Kern>
          </h2>
        );
      case 'text':
        return <Linked key={i}>{[block.text, block.links]}</Linked>;
      case 'list':
        return (
          <ul key={i}>
            {block.items.map((t) => (
              <Item key={t} text={t} />
            ))}
          </ul>
        );
      case 'credits':
        return (
          <dl key={i}>
            {block.items.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        );
      case 'photos':
        return <Wall key={i} photos={block.items} title={story.name ?? story.title} start={shownBefore(i)} total={story.photoCount} />;
    }
  };

  return (
    <article className={isGuide ? 'story story-guide' : 'story'}>
      {plan ? (
        <>
          <Deck plan={plan} shots={shots} words={said} />
          <section className="story-all" id="photos">
            <h2>All the photos</h2>
            <Wall photos={shots} title={story.name ?? story.title} total={story.photoCount} />
          </section>
        </>
      ) : (
        <header className="story-head">
          <h1>
            <Kern>{story.name ?? story.title}</Kern>
            {story.kind === 'engagement' && <span className="hush"> engagement photos</span>}
          </h1>
          {story.place && (
            <p>
              {story.line ?? `${story.kind === 'wedding' ? 'A wedding' : 'An engagement'} in ${story.place}`}
            </p>
          )}
        </header>
      )}
      {cover && !isGuide && !plan && (
        <Image className="story-cover" src={photoUrl(cover)} alt={cover.alt ?? `${story.name}, ${story.place}`} width={cover.w} height={cover.h} sizes="100vw" quality={82} priority />
      )}
      <div className="story-body">
        {notes[slug] && (
          <aside className="story-note">
            <Linked>{notes[slug]}</Linked>
          </aside>
        )}
        {(extra?.last ? words.slice(0, -1) : words).map(show)}
        {extra?.parts.flatMap(({ h, p = [], list }) => [
          <h2 key={h}>{h}</h2>,
          ...p.map((t, i) => <Linked key={`${h}-${i}`}>{t}</Linked>),
          list && (
            <ul key={`${h}-list`}>
              {list.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          ),
        ])}
        {facts && (
          <>
            <h2>Getting married here</h2>
            <dl className="rows">
              {facts.rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <Linked>{facts.source}</Linked>
          </>
        )}
        {extra && (
          <>
            <h2>Questions</h2>
            <Questions of={extra.questions} />
            {extra.last && words.slice(-1).map(show)}
          </>
        )}
        {ask && (
          <p>
            <Link className="button" href={`/contact/#${ask}`}>
              Ask about your date
            </Link>
          </p>
        )}
        {!isGuide && <Byline photos shared={story.shared} published={story.published} />}
      </div>
      <MoreStories of={next} />
      {slug === 'what-is-boudoir-photography' && <p className="mood-note">{MOOD_NOTE}</p>}
      {isGuide && <Byline published={story.published} updated={changed(`/blog/${slug}/`)} />}
      <Data
        of={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: story.title,
          description: story.description || undefined,
          image: cover ? [cover, ...photosOf(story).filter((p) => p !== cover)].slice(0, 3).map(photoUrl) : undefined,
          url: `${SITE}/blog/${slug}/`,
          mainEntityOfPage: { '@id': `${SITE}/blog/${slug}/` },
          datePublished: story.published,
          dateModified: changed(`/blog/${slug}/`),
          ...(press.length && { citation: press.map(published) }),
          // Meadowood's story covers two resorts. The point is Meadowood's.
          about: story.name ? { '@type': 'Place', name: slug === 'meadowood-napa-valley-wedding' ? 'Meadowood Napa Valley' : story.name, ...located(slug) } : undefined,
          author: AUTHOR,
          publisher: PUBLISHER,
        }}
      />
      {photosOf(story).length > 0 && <Data of={pictures(photosOf(story).map((photo) => ({ photo })))} />}
      <Data of={crumbs(['Stories', '/blog/'], [story.name ?? story.title, `/blog/${slug}/`])} />
    </article>
  );
}
