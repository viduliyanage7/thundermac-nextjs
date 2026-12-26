import type { NextConfig } from 'next';
import { siteOrigin } from './lib/seo';

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  async rewrites() {
    return ['Accessories', 'AirPods', 'iPad', 'iPhone', 'Mac', 'Services', 'TV-Home', 'Watch'].map((route) => ({
      source: `/${route.toLowerCase()}/:path*`,
      destination: `/${route}/:path*`,
    }));
  },
  async redirects() {
    return [
      { source: '/accessories/watch-accesories', destination: '/accessories/watch-accessories', permanent: true },
      { source: '/iphone/accessories', destination: '/iphone/iphone-accessories', permanent: true },
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www\\.thundermac\\.com' }],
        destination: `${siteOrigin}/:path*`,
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'web.thundermac.com' },
      { protocol: 'https', hostname: 'thundermac.b-cdn.net' },
      { protocol: 'https', hostname: 'thundermac-images.b-cdn.net' },
    ],
  },
};

export default nextConfig;
