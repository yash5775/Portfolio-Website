// Text for the site's Minimal style (/minimal). Projects, and every fact on the project pages, come
// from the shared package (packages/shared/src/projects.js); the rest is copied from the Motion
// style (apps/web) so its files stay untouched. If a fact changes, update it in both places.

// This app is served under /minimal (basePath in next.config.mjs). next/link adds the /minimal to
// its hrefs by itself, so links to pages here are written without it. Plain <a> links and image
// paths aren't rewritten, so they go through asset().
export const BASE_PATH = '/minimal';
export const asset = (path) => `${BASE_PATH}${path}`;

// The site's other style, Motion (apps/web, under /motion). Links to it are plain <a> links, which
// load it as a new page.
export const MOTION_PATH = '/motion';

// The Motion page that matches a page here (a path without /minimal, as usePathname gives it).
// Used by the style switch in the footer, and as each page's canonical address: search engines
// index the Motion pages only. Motion has no Tech Specs or Compare page, so those go to the
// project's case study and to Work.
export function motionPathFor(pathname) {
    const project = pathname.match(/^\/work\/([\w-]+)(\/specs)?$/);
    if (project) return `${MOTION_PATH}/work/${project[1]}`;
    if (pathname === '/work' || pathname === '/compare') return `${MOTION_PATH}/work`;
    if (pathname === '/about') return `${MOTION_PATH}/about`;
    return MOTION_PATH;
}
export const EMAIL = 'yash.chaniyara@icloud.com';
export const PHONE_DISPLAY = '+91 82006 47176';
export const PHONE_LINK = 'tel:+918200647176';
export const WHATSAPP = 'https://wa.me/918200647176';
export const RESUME_URL = asset('/Yash_Chaniyara_Resume.pdf');
export const LINKEDIN = 'https://www.linkedin.com/in/yashkumar-chaniyara-80252b253/';
export const GITHUB = 'https://github.com/yash5775';
export const INSTAGRAM = 'https://www.instagram.com/yash_chaniyara__/';

export const navItems = [
    { title: 'Work', href: '/work' },
    { title: 'Compare', href: '/compare' },
    { title: 'About', href: '/about' },
    { title: 'Resume', href: RESUME_URL, external: true },
    { title: 'Contact', href: '#contact' },
];

// Every project has a product page here, with its tech specs on a second page.
export const projectHref = (project) => `/work/${project.slug}`;
export const specsHref = (project) => `/work/${project.slug}/specs`;

export const skillGroups = [
    { label: 'Languages', items: ['TypeScript', 'JavaScript', 'SQL', 'Swift', 'HTML', 'CSS'] },
    { label: 'Frontend and mobile', items: ['Next.js (App Router, ISR)', 'React', 'Astro', 'Tailwind CSS', 'Framer Motion', 'Capacitor', 'React Native'] },
    { label: 'Backend and data', items: ['PostgreSQL', 'Supabase (RLS, Edge Functions, Realtime)', 'pgvector', 'Node.js', 'Deno', 'Drizzle ORM'] },
    { label: 'Platforms and APIs', items: ['Cloudflare (Workers, R2, D1, Durable Objects)', 'Vercel', 'Firebase', 'Razorpay', 'WhatsApp API'] },
    { label: 'Dev and AI tools', items: ['Git', 'GitHub', 'Turborepo', 'Playwright', 'Claude Code', 'MCP', 'Google ADK', 'n8n', 'Ollama'] },
];

export const education = [
    { label: 'B.E. Computer Engineering', detail: 'LDRP Institute of Technology & Research, Gandhinagar · Jun 2022 – Apr 2026 · CGPA 7.17/10' },
];

export const interests = [
    { label: 'System design', detail: 'Caching, queues, scaling' },
    { label: 'Networking', detail: 'TCP/IP, DNS, HTTP' },
    { label: 'Servers', detail: 'Linux, self-hosting' },
];
