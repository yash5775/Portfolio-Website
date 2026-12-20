// The site's Minimal style, an app of its own. It lives under /minimal (basePath), so on the main
// domain the Motion style (apps/web) can pass /minimal on to it without the two sharing anything.
/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/minimal',
  transpilePackages: ['@portfolio/shared'],
  async redirects() {
    // Opening this app's own address (its deployment or localhost:3001) shows the site.
    return [{ source: '/', destination: '/minimal', basePath: false, permanent: false }];
  },
};

export default nextConfig;
