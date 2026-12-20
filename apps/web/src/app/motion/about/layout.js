import JsonLd from '@/components/JsonLd';
import { SITE_NAME, SITE_URL, pagePath } from '@/lib/site';

// The page itself is a client component, so its metadata lives here.
// Setting openGraph here replaces the root one, so the share image is listed again.
const title = "About";
const description = "Experience, skills and education of Yash Chaniyara, a full-stack developer at FewTone in Ahmedabad: Anokhi Reet, Zoset, Explore AI Tools and Bricks.";

export const metadata = {
  title,
  description,
  alternates: { canonical: pagePath('/about') },
  openGraph: { title: `${title} | ${SITE_NAME}`, description, url: pagePath('/about'), siteName: SITE_NAME, locale: 'en_US', images: ['/opengraph-image.png'], type: 'profile' },
  twitter: { card: 'summary_large_image', title: `${title} | ${SITE_NAME}`, description, images: ['/opengraph-image.png'] },
};

// A profile page about the person described in the root layout.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${SITE_URL}${pagePath('/about')}#page`,
  url: `${SITE_URL}${pagePath('/about')}`,
  name: `${title} | ${SITE_NAME}`,
  description,
  mainEntity: { '@id': `${SITE_URL}/#person` },
  isPartOf: { '@id': `${SITE_URL}/#website` },
};

export default function AboutLayout({ children }) {
  return (
    <>
      <JsonLd data={jsonLd} />
      {children}
    </>
  );
}
