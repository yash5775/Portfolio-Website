// The page itself is a client component, so its metadata lives here.
// Setting openGraph here replaces the root one, so the share image is listed again.
const title = "Projects | Yash Chaniyara";
const description = "Marketplace and directory products built at FewTone (Anokhi Reet, Zoset, Explore AI Tools, Bricks), plus earlier freelance websites.";

export const metadata = {
  title,
  description,
  alternates: { canonical: '/work' },
  openGraph: { title, description, url: '/work', siteName: 'Yash Chaniyara', locale: 'en_US', images: ['/opengraph-image.png'], type: 'website' },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.png'] },
};

export default function WorkLayout({ children }) {
  return children;
}
