// Text for the Apple-style version (/2). Projects, and every fact on the project pages, come from
// the shared package (packages/shared/src/projects.js); the rest is copied from the classic site
// (apps/web) so its files stay untouched. If a fact changes, update it in both places.

// This app is served under /2 (basePath in next.config.mjs). next/link adds the /2 to its
// hrefs by itself, so links to pages here are written without it. Plain <a> links and image
// paths aren't rewritten, so they go through asset().
export const BASE_PATH = '/2';
export const asset = (path) => `${BASE_PATH}${path}`;
// The classic site, outside this app: a plain link, which loads it as a new page.
export const CLASSIC_URL = '/';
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
