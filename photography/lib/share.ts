import { OG, photoUrl, type Photo } from '@/lib/site';

// The picture people see when a link is texted or posted. Apps crop it to a wide shape from the middle and skip
// very large files, so it goes out 1200 wide, and tall photos that would lose a head have their own crop.
const CROPS: Record<string, string> = {
  'lashawn-mcfadden-c3ad7877fb': '/images/share/los-angeles-editorial-portrait-black-suit.jpg',
  '1a796965206732d0a353ebef4a2d6c76': '/images/share/los-angeles-family-photographer-couple-laughing.jpg',
  '75ba941187c01f6ba6e93da33745def2': '/images/share/el-segundo-maternity-photographer-beach.jpg',
  'el-segundo-run': '/images/share/el-segundo-photographer-runner-beach.jpg',
  'los-angeles-portrait-photographer083': '/images/share/los-angeles-fashion-photographer-sunset-sky.jpg',
};

/** Share settings for a page whose picture is a ready-made crop in public/images/share. */
export const shareCrop = (name: string, alt: string) => ({ ...OG, images: [{ url: `/images/share/${name}.jpg`, width: 1200, height: 630, alt }] });

/** Share settings for a page with its own picture. The title and description come from the page. */
export function share(p: Photo, alt: string) {
  const crop = Object.keys(CROPS).find((name) => p.src.includes(name));
  const width = Math.min(1200, p.w);
  const image = crop
    ? { url: CROPS[crop], width: 1200, height: 630, alt }
    : { url: `/_next/image/?url=${encodeURIComponent(photoUrl(p))}&w=1200&q=75`, width, height: Math.round((width * p.h) / p.w), alt };
  return { ...OG, images: [image] };
}
