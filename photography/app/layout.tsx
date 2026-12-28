import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Hanken_Grotesk } from 'next/font/google';
import Chat from '@/components/Chat';
import Data from '@/components/Data';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Open from '@/components/Open';
import Track from '@/components/Track';
import { INTRO_SCRIPT } from '@/lib/intro';
import { site } from '@/lib/schema';
import { OG, SITE } from '@/lib/site';
import './site.css';

const display = Bodoni_Moda({ subsets: ['latin'], axes: ['opsz'], variable: '--font-display' });
const text = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-text' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'Brandon Bibbins | Los Angeles Wedding & Fashion Photographer', template: '%s | Brandon Bibbins' },
  description:
    'Brandon Bibbins photographs weddings, families, portraits and fashion in Los Angeles and the South Bay, on film and digital. Now booking 2027.',
  openGraph: { ...OG, images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Brandon Bibbins in large letters behind a fashion model in a black top' }] },
  // No picture here, so X uses the one each page sets in `openGraph`.
  twitter: { card: 'summary_large_image' },
  // Proves to Google Search Console that this site is ours. Removing it ends the access.
  verification: { google: 'PQUrzYidpRfQB569IR0dNISIFx2T_WsvEpQNGFbYiWI' },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The script below marks this element before React starts.
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        <noscript>
          <style>{`.walk{height:100svh!important}.print,.line{visibility:hidden}.chat{display:none}body:has(.deck) .bar{background:#fff!important}`}</style>
        </noscript>
        <a className="skip" href="#main">
          Skip to the page
        </a>
        <Open>
          <Header />
        </Open>
        <main id="main">{children}</main>
        <Open>
          <Footer />
          <Chat />
          <Track />
        </Open>
        <Data of={site} />
      </body>
    </html>
  );
}
