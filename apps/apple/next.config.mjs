// The Apple-style version of the site, an app of its own. It lives under /2 (basePath), so on the
// main domain the classic site (apps/web) can pass /2 on to it without the two sharing anything.
/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/2',
  transpilePackages: ['@portfolio/shared'],
  async redirects() {
    // Opening this app's own address (its deployment or localhost:3001) shows the site.
    return [{ source: '/', destination: '/2', basePath: false, permanent: false }];
  },
};

export default nextConfig;
