/** The last day something changed on every page at once. The studio address went into the footer and the business details on this day. */
const EVERY_PAGE = '2026-12-25';

/**
 * Pages whose own words or photos changed after that, as '/blog/millwick-wedding-venue/': '2027-01-15'.
 * Add a page here when it really changes. Search engines stop trusting dates that move on their own.
 */
const CHANGED: Record<string, string> = {
  '/': '2026-12-27',
  '/about/': '2026-12-27',
  '/boudoir/': '2026-12-28',
  '/boudoir/bridal/': '2026-12-28',
  '/blog/what-is-boudoir-photography/': '2026-12-28',
  '/engagements/': '2026-12-28',
  '/los-angeles-photographer/': '2026-12-28',
  '/manhattan-beach-photographer/': '2026-12-28',
  '/south-bay-photographer/': '2026-12-28',
  '/guides/': '2026-12-28',
  '/guides/boudoir-photography-cost-los-angeles/': '2026-12-28',
  '/guides/what-to-wear-for-boudoir-photos/': '2026-12-28',
  '/blog/angeles-forest-engagement/': '2026-12-26',
  '/blog/the-adamson-house-wedding/': '2026-12-26',
  '/portrait-branding/': '2026-12-28',
  '/portrait-branding/mac/': '2026-12-26',
  '/privacy/': '2026-12-27',
  '/weddings/': '2026-12-28',
  '/weddings/photos/': '2026-12-27',
};

/** The day a page last changed, for its data, its byline and the sitemap. */
export const changed = (path: string) => (CHANGED[path] > EVERY_PAGE ? CHANGED[path] : EVERY_PAGE);
