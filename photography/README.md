# brandonbibbins.com

The photography site. It lives in the same repo as brandonbibbins.io but is its own app and its own
Vercel project, with Root Directory set to `photography`.

```bash
npm install
npm run dev     # http://localhost:3100
npm run lint
npm run build
```

## Changing things

- Photos and their order: `content/galleries.json`. The first shoot in each list leads its page.
  Portrait shoots also have a `kind` (`editorial`, `portraits`, `branding` or `athletes`) for the filter.
- Posts and wedding stories: `content/stories.json`. Cover photos are picked in `lib/content.ts`. Every photo needs an `alt` that says what is in it. `published` is the first day a story was online, `updated` the last real change to its words. Other pages pick story photos by number, so check them after moving photos around.
- Menu, social links, press and client quotes: `lib/site.ts`.
- The opening on the home page, and the weddings and editorial photos that come at you as you
  scroll: `components/Walk.tsx`. The cover model is cut out of the photo at build
  time by `lib/cutouts.ts`, which also makes the shape that turns the letters white.
- Where each photo was taken: `lib/photo-places.ts`, for search engines. Add a line for a new place. Leave a photo out if nobody
  knows where it was, or if it is a home. Every page's photos also carry their description and credit (`pictures` in `lib/schema.ts`).
- A story told in full-screen slides: `lib/decks.ts`, by its address. Photos are picked by their number in the story,
  and the words come from `content/stories.json`. The movement is in `components/Deck.tsx`.
  One view can be taken out of a photo that joins several, with `part`. Every sentence of the story should land on a slide
  or below the slides.
- The openings on Weddings and Families: `components/Aisle.tsx` and `components/Round.tsx`.
  Families is one page: the opening, then every family shoot. The order is `order` in its `page.tsx`.
- The booking tab in the corner says `BOOKING` in `lib/site.ts`. Change the year there. The panel is `components/Chat.tsx` and sends through the same form as Bookings.
- Place pages (Los Angeles, Manhattan Beach, Redondo Beach, Torrance, Palos Verdes) are in `lib/places.ts`. Each must say things that are only true of that place. Do not copy one and swap the town. Venue, permit and opening-hours facts were checked in December 2026, so check them again each year.
- Photoshoot locations: `lib/spots.ts`, with their photos in `content/spots.json`. Only places Brandon has photographed, with photos taken there. Check permits, fees and closures each year; Leo Carrillo was closed in December 2026.
- Blog posts that are not a wedding or engagement: `lib/posts.ts`.
- Wedding venues: `lib/venues.ts`, with their photos in `content/venues.json`. Only venues Brandon has photographed. Guest numbers, times and rules come from each venue's own site; check them each year.
- Guides: `lib/guides.ts`. Permit and airspace facts link to the official pages; check them each year. Sunset times are worked out in `lib/sun.ts`.
- What people see and get after booking, by kind of shoot: `lib/shoots.ts`. The screen is `components/Finish.tsx`.
- The opening: `components/Intro.tsx`, timed in `app/site.css` and started in `lib/intro.ts`. Its wall of photos is made by `node scripts/intro-wall.mjs`; run that again when the galleries change.
- How the emails look: `lib/email-design.ts`, with pictures in `public/email`. `scripts/reply-email.mjs` writes the letterhead the inquiry assistant uses for reply drafts.
- Business facts for search engines are in `lib/schema.ts`. Keep them the same as the words on the pages.
- Links to `/contact/#wedding`, `#engagement`, `#family`, `#portrait`, `#fashion`, `#aerial`, `#event`, `#product`, `#real`, `#school` or `#video` open the form with that shoot picked.
- The BB icon and name in the bar: `components/Mark.tsx`. Fonts: `app/layout.tsx` (Bodoni Moda and
  Hanken Grotesk). Everything else you see: `app/site.css`.
- The picture shown when a link is shared: `public/og.jpg` (1200 x 630).

## Settings in Vercel

| Name | What it is |
| --- | --- |
| `RESEND_API_KEY` | Sends the contact form. Without it no message goes out. |
| `CONTACT_TO` | Where form messages go. Several addresses can be listed, with commas between them. |
| `CONTACT_FROM` | Optional sender, once the domain is verified in Resend. |

## Photos

Photos live in the Vercel Blob store `bibbins-photos`, copied from Pixieset in December 2026 with the
same file paths. Photos added since then are under `places/`. The address is `CDN` in `lib/site.ts` and the host is in `next.config.ts`. Client
galleries are still on Pixieset (`app/clients/page.tsx`).
