// One site in two styles: Motion (src/app/motion, under /motion) and Minimal (src/app/minimal,
// under /minimal). yash.plyxs.in itself opens the style the visitor opened last (the site-style
// cookie, set by RememberStyle.jsx), or Motion. Files such as the resume, robots.txt and the
// sitemap stay at the root.

/** @type {import('next').NextConfig} */
const nextConfig = {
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
      { source: '/', has: [{ type: 'cookie', key: 'site-style', value: 'minimal' }], destination: '/minimal', permanent: false },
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
};

export default nextConfig;
