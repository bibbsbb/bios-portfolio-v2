import type { NextConfig } from 'next';
import { oldAddresses } from './lib/old-addresses';

/** Sent with every page: browsers must trust the stated file type, keep page addresses to this site, and never show the site inside another one. */
const safety = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // The old site used addresses that end in a slash. Keeping them saves the search rankings.
  trailingSlash: true,
  turbopack: { root: import.meta.dirname },
  images: {
    remotePatterns: [{ protocol: 'https', hostname: '8zs6ejuohswzs6ld.public.blob.vercel-storage.com', pathname: '/**' }],
    formats: ['image/webp'],
    qualities: [75, 82],
    deviceSizes: [480, 828, 1200, 1600, 2200],
    imageSizes: [240, 360],
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [{ source: '/:path*', headers: safety }];
  },
  async redirects() {
    return oldAddresses;
  },
};

export default nextConfig;
