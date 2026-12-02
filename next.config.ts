import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  eslint: { ignoreDuringBuilds: true },
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pub-f77a58020956498393c23affb507504d.r2.dev',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.sorelle.tech',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
