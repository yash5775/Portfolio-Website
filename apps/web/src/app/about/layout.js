// The page itself is a client component, so its metadata lives here.
// Setting openGraph here replaces the root one, so the share image is listed again.
const title = "About | Yash Chaniyara";
const description = "Experience, skills and education of Yash Chaniyara, a full-stack developer at FewTone in Ahmedabad: Anokhi Reet, Zoset, Explore AI Tools and Bricks.";

export const metadata = {
  title,
  description,
  alternates: { canonical: '/about' },
  openGraph: { title, description, url: '/about', siteName: 'Yash Chaniyara', locale: 'en_US', images: ['/opengraph-image.png'], type: 'profile' },
  twitter: { card: 'summary_large_image', title, description, images: ['/opengraph-image.png'] },
};

export default function AboutLayout({ children }) {
  return children;
}
