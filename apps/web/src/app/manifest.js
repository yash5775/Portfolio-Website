// The web app manifest: the name and icon a phone uses when the site is added to the home screen.
export default function manifest() {
  return {
    name: 'Yash Chaniyara | Full-Stack Developer',
    short_name: 'Yash Chaniyara',
    description: 'Full-stack developer at FewTone in Ahmedabad: marketplace products from the database to the App Store.',
    start_url: '/',
    display: 'browser',
    background_color: '#151515',
    theme_color: '#151515',
    icons: [
      { src: '/icon-v3.png', sizes: '192x192', type: 'image/png' },
      { src: '/apple-icon-v3.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
