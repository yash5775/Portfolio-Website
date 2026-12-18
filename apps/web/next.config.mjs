// The Apple-style version is its own app (apps/apple), served under /2. When APPLE_ORIGIN is set
// (the Apple app's deployment, e.g. https://your-apple-project.vercel.app), this site passes every
// /2 request on to it, so yash.plyxs.in/2 keeps working while the two apps share no code or CSS.
// In `next dev` it defaults to the Apple app's dev server on port 3001.
const appleOrigin = (
  process.env.APPLE_ORIGIN ||
  (process.env.NODE_ENV === 'development' ? 'http://localhost:3001' : '')
).replace(/\/$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@portfolio/shared'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async rewrites() {
    if (!appleOrigin) return [];
    return [
      { source: '/2', destination: `${appleOrigin}/2` },
      { source: '/2/:path*', destination: `${appleOrigin}/2/:path*` },
    ];
  },
};

export default nextConfig;
