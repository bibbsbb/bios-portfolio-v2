import { cutouts, makeCutout } from '@/lib/cutouts';

export const dynamic = 'force-static';
export const dynamicParams = false;

const SMALL = 800;

export function generateStaticParams() {
  return Object.keys(cutouts).flatMap((name) => [{ name: `${name}.webp` }, { name: `${name}-small.webp` }]);
}

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const [, key, small] = name.match(/^([a-z]+)(-small)?\.webp$/) ?? [];
  const spec = key ? cutouts[key] : undefined;
  if (!spec) return new Response('Not found', { status: 404 });
  const image = await makeCutout(small ? { ...spec, width: Math.min(SMALL, spec.width) } : spec);
  return new Response(new Uint8Array(image), {
    headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
