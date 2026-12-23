'use client';

import { Analytics } from '@vercel/analytics/next';
import { useEffect } from 'react';
import { track } from '@/lib/track';

/** Page views without the part after ? or #, and clicks on links that matter. */
export default function Track() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a');
      if (!link) return;
      const from = window.location.pathname;
      if (link.pathname === '/contact/' && link.host === window.location.host) track('inquiry_click', { from });
      else if (from === '/press/' && link.host !== window.location.host) track('press_click', { to: link.host });
      else if (link.host.endsWith('pixieset.com')) track('gallery_click');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return <Analytics beforeSend={(e) => ({ ...e, url: e.url.split(/[?#]/)[0] })} />;
}
