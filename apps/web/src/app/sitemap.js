import { projects } from '@portfolio/shared/projects';
import { SITE_URL, pagePath, projectPath } from '@/lib/site';

// Every page of the Motion style. The Minimal style (/minimal) isn't indexed, so it isn't listed.
// Bump CONTENT_UPDATED when the content of the pages changes.
const CONTENT_UPDATED = new Date('2026-12-18');

const pages = [
  { path: pagePath(), priority: 1 },
  { path: pagePath('/work'), priority: 0.9 },
  { path: pagePath('/about'), priority: 0.8 },
  ...projects.map((project) => ({ path: projectPath(project), priority: project.featured ? 0.8 : 0.6 })),
  { path: pagePath('/stack'), priority: 0.5 },
  { path: pagePath('/contact'), priority: 0.5 },
];

export default function sitemap() {
  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly',
    priority,
  }));
}
