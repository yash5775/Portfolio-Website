import { projects } from '@portfolio/shared/projects';
import { SITE_URL, projectPath } from '@/lib/site';

// Every page of this site. The Apple-style version under /2 isn't indexed, so it isn't listed.
// Bump CONTENT_UPDATED when the content of the pages changes.
const CONTENT_UPDATED = new Date('2026-12-18');

const pages = [
  { path: '/', priority: 1 },
  { path: '/work', priority: 0.9 },
  { path: '/about', priority: 0.8 },
  ...projects.map((project) => ({ path: projectPath(project), priority: project.featured ? 0.8 : 0.6 })),
  { path: '/stack', priority: 0.5 },
  { path: '/contact', priority: 0.5 },
];

export default function sitemap() {
  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly',
    priority,
  }));
}
