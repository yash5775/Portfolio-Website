import JsonLd from '@/components/JsonLd';
import { SITE_NAME, SITE_URL, pagePath, projectPath } from '@/lib/site';
import { projects } from '@portfolio/shared/projects';

// The page itself is a client component, so its metadata lives here (the case studies under
// /work/[slug] set their own). Setting openGraph here replaces the root one, so the share image
// is listed again.
const title = "Projects";
const description = "Marketplace and directory products built at FewTone (Anokhi Reet, Zoset, Explore AI Tools, Bricks), plus earlier freelance websites, each with a case study.";

export const metadata = {
  title,
  description,
  alternates: { canonical: pagePath('/work') },
  openGraph: { title: `${title} | ${SITE_NAME}`, description, url: pagePath('/work'), siteName: SITE_NAME, locale: 'en_US', images: ['/opengraph-image.png'], type: 'website' },
  twitter: { card: 'summary_large_image', title: `${title} | ${SITE_NAME}`, description, images: ['/opengraph-image.png'] },
};

// The list of case studies, for search engines.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE_URL}${pagePath('/work')}#page`,
  url: `${SITE_URL}${pagePath('/work')}`,
  name: `${title} | ${SITE_NAME}`,
  description,
  isPartOf: { '@id': `${SITE_URL}/#website` },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE_URL}${projectPath(project)}`,
      name: project.title,
    })),
  },
};

export default function WorkLayout({ children }) {
  return (
    <>
      <JsonLd data={jsonLd} />
      {children}
    </>
  );
}
