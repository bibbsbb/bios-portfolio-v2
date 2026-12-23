'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Kern from '@/components/Kern';
import Mark from '@/components/Mark';
import { nav } from '@/lib/site';

/** What a phone shows when Menu is pressed. */
const menu: { href: string; label: string; small?: boolean }[] = [
  ...nav,
  { href: '/contact/', label: 'Bookings' },
  { href: '/guides/', label: 'Guides', small: true },
  { href: '/wedding-venues/', label: 'Wedding venues', small: true },
  { href: '/photoshoot-locations/', label: 'Photoshoot locations', small: true },
  { href: '/clients/', label: 'Client galleries', small: true },
];

/**
 * Steps out of the way on the way down and comes back on the way up. During the
 * home page opening it stays put. On full-screen slides it also takes the color that reads on the photo.
 */
export default function Header() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpenOn(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const el = bar.current;
      if (!el || (Math.abs(y - last) <= 6 && y >= 80)) return;
      const { deck, walk } = document.documentElement.dataset;
      el.dataset.away = String(!deck && (!walk || walk === 'off') && y > last && y > 160);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpenOn(null);
      toggle.current?.focus();
    };
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const here = (href: string) => (path.startsWith(href) ? 'page' : undefined);

  return (
    <header className="bar" ref={bar} data-open={open}>
      <Link className="bar-name" href="/" aria-label="Brandon Bibbins, home" onClick={close}>
        <Mark />
      </Link>
      <nav className="bar-links" aria-label="Main">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} aria-current={here(n.href)}>
            {n.label}
          </Link>
        ))}
      </nav>
      <Link className="bar-book" href="/contact/" aria-current={here('/contact/')} onClick={close}>
        Bookings
      </Link>
      <button ref={toggle} className="bar-toggle" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpenOn(open ? null : path)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav className="menu" id="menu" aria-label="Menu" inert={!open}>
        {menu.map(({ href, label, small }, i) => (
          <Link
            key={href}
            className={small ? 'menu-small' : undefined}
            href={href}
            aria-current={here(href)}
            onClick={close}
            style={{ '--n': i } as React.CSSProperties}
          >
            {small ? label : <Kern>{label}</Kern>}
          </Link>
        ))}
      </nav>
    </header>
  );
}
