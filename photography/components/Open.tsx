'use client';

import { usePathname } from 'next/navigation';

/** What every public page has around it. A couple's private guide has none of it, and Google never hears of one. */
export default function Open({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith('/for/') ? null : children;
}
