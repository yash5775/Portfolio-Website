import { projects } from '@portfolio/shared/projects';

// The Stack page: everything I use, grouped as on the resume, and the projects each one was
// used on. A technology lists the projects whose tech (techStack and stack in
// packages/shared/src/projects.js) names one of its `match` entries, compared without case and
// without anything in brackets: "Firebase (Firestore, Storage)" counts as "firebase".

const normalise = (name) => name.replace(/\s*\(.*\)\s*/, '').trim().toLowerCase();

function projectTech(project) {
    return new Set([...project.techStack, ...Object.values(project.stack).flat()].map(normalise));
}

const techByProject = projects.map((project) => ({ project, tech: projectTech(project) }));

const usedOn = (match) =>
    techByProject.filter(({ tech }) => match.some((name) => tech.has(name))).map(({ project }) => project);

const groups = [
    {
        label: 'Languages',
        items: [
            { name: 'TypeScript', match: ['typescript'] },
            { name: 'JavaScript', match: ['javascript'] },
            { name: 'SQL', detail: 'Schemas, row-level security, cron jobs', match: ['supabase'] },
            { name: 'Swift' },
            { name: 'HTML and CSS' },
        ],
    },
    {
        label: 'Frontend & Mobile',
        items: [
            { name: 'Next.js', detail: 'App Router, ISR', match: ['next.js'] },
            { name: 'React', match: ['react'] },
            { name: 'Astro', match: ['astro'] },
            { name: 'Tailwind CSS', match: ['tailwind css'] },
            { name: 'Framer Motion', match: ['framer motion'] },
            { name: 'Vite', match: ['vite'] },
            { name: 'Capacitor', detail: 'Web apps on iOS and Android', match: ['capacitor'] },
            { name: 'React Native', detail: 'With Expo', match: ['react native', 'expo'] },
        ],
    },
    {
        label: 'Backend & Data',
        items: [
            { name: 'PostgreSQL', match: ['supabase'] },
            { name: 'Supabase', detail: 'RLS, Edge Functions, Realtime', match: ['supabase'] },
            { name: 'pgvector', match: ['pgvector'] },
            { name: 'pg_cron', match: ['pg_cron'] },
            { name: 'Deno', detail: 'Edge Functions', match: ['deno edge functions'] },
            { name: 'Drizzle ORM', match: ['drizzle orm'] },
            { name: 'Node.js' },
            { name: 'Firebase', match: ['firebase', 'firebase auth'] },
        ],
    },
    {
        label: 'Platforms & APIs',
        items: [
            { name: 'Cloudflare Workers', match: ['cloudflare workers'] },
            { name: 'Cloudflare D1', match: ['d1', 'cloudflare d1'] },
            { name: 'Cloudflare R2', match: ['r2', 'cloudflare r2'] },
            { name: 'Durable Objects' },
            { name: 'Vercel', match: ['vercel'] },
            { name: 'Razorpay', match: ['razorpay'] },
            { name: 'WhatsApp API', match: ['whatsapp api'] },
            { name: 'Google Maps', match: ['google maps'] },
        ],
    },
    {
        label: 'Dev & AI Tools',
        items: [
            { name: 'Git and GitHub' },
            { name: 'Turborepo', match: ['turborepo'] },
            { name: 'Playwright' },
            { name: 'Claude Code' },
            { name: 'MCP' },
            { name: 'Google ADK' },
            { name: 'n8n' },
            { name: 'Ollama' },
        ],
    },
];

export const stackGroups = groups.map((group) => ({
    ...group,
    items: group.items.map(({ match = [], ...item }) => ({ ...item, projects: usedOn(match) })),
}));

// What this site itself is built with (apps/web/package.json and the repository root).
export const siteStack = ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion', 'Lenis', 'Turborepo'];
