'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import Kern from '@/components/Kern';
import { photoUrl, type Photo } from '@/lib/site';

type Venue = { slug: string; name: string; place: string; cover: Photo; alt?: string; href?: string };

/** A page's own words for its cover, or the ones kept with the photo. */
const altOf = (v: Venue) => v.alt ?? v.cover.alt ?? v.name;

/** A list of places, or of guides. The photo beside it follows whichever name you are on. */
export default function Venues({ venues }: { venues: Venue[] }) {
  const [at, setAt] = useState(0);
  return (
    <div className="venues">
      <ul>
        {venues.map((v, i) => (
          <li key={v.slug}>
            <Link href={v.href ?? `/blog/${v.slug}/`} onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)} data-on={i === at || undefined}>
              <span className="venues-thumb">
                <Image src={photoUrl(v.cover)} alt={altOf(v)} width={v.cover.w} height={v.cover.h} sizes="94vw" />
              </span>
              <span className="venues-name">
                <Kern>{v.name}</Kern>
              </span>{' '}
              <span className="venues-place">{v.place}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="venues-photo" aria-hidden="true">
        {venues.map((v, i) => (
          <Image key={v.slug} src={photoUrl(v.cover)} alt={altOf(v)} fill sizes="46vw" data-on={i === at || undefined} />
        ))}
      </div>
    </div>
  );
}
