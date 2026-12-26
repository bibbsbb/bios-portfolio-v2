'use client';

import { Analytics } from '@vercel/analytics/next';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { cleanUrl, placeOf, startGoogle, track, tracking, viewGoogle } from '@/lib/track';

/** Page views, and clicks on links that matter. */
export default function Track() {
  const path = usePathname();

  useEffect(() => {
    startGoogle();
    // The new page's title arrives a moment after its address.
    const wait = setTimeout(viewGoogle, 150);
    return () => clearTimeout(wait);
  }, [path]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a');
      if (!link) return;
      const from = placeOf(window.location.pathname);
      if (link.pathname === '/contact/' && link.host === window.location.host) track('inquiry_click', { from });
      else if (from === '/press/' && link.host !== window.location.host) track('press_click', { to: link.host });
      else if (link.host.endsWith('pixieset.com')) track('gallery_click');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return tracking ? <Analytics beforeSend={(e) => ({ ...e, url: cleanUrl(e.url) })} /> : null;
}
