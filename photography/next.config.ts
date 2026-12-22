import type { NextConfig } from 'next';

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
  async redirects() {
    return [{ source: '/portfolio/', destination: '/portrait-branding/', permanent: true }];
  },
};

export default nextConfig;
