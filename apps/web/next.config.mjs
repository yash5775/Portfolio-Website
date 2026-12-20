// This app serves yash.plyxs.in. The site comes in two styles, each under its own name:
// - /motion: this app's own pages (src/app/motion)
// - /minimal: the Minimal style, an app of its own (apps/apple). When APPLE_ORIGIN is set (that
//   app's deployment, e.g. https://your-apple-project.vercel.app), every /minimal request is
//   passed on to it, so both styles share the domain but no code or CSS. In `next dev` it
//   defaults to the Minimal app's dev server on port 3001.
// yash.plyxs.in itself opens the style the visitor opened last (the site-style cookie, set by
// RememberStyle.jsx), or Motion. Files such as the resume, robots.txt and the sitemap stay at the root.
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
  async redirects() {
    return [
      // Temporary, so browsers ask again each time and follow the visitor's latest choice.
      ...(appleOrigin
        ? [{ source: '/', has: [{ type: 'cookie', key: 'site-style', value: 'minimal' }], destination: '/minimal', permanent: false }]
        : []),
      { source: '/', destination: '/motion', permanent: false },

      // Addresses from before the styles had names, kept working for old links and search results.
      { source: '/work', destination: '/motion/work', permanent: true },
      { source: '/work/:slug', destination: '/motion/work/:slug', permanent: true },
      { source: '/about', destination: '/motion/about', permanent: true },
      { source: '/stack', destination: '/motion/stack', permanent: true },
      { source: '/contact', destination: '/motion/contact', permanent: true },
      { source: '/2', destination: '/minimal', permanent: true },
      { source: '/2/:path*', destination: '/minimal/:path*', permanent: true },
    ];
  },
  async rewrites() {
    if (!appleOrigin) return [];
    return [
      { source: '/minimal', destination: `${appleOrigin}/minimal` },
      { source: '/minimal/:path*', destination: `${appleOrigin}/minimal/:path*` },
    ];
  },
};

export default nextConfig;
