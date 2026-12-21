import { projects } from '@/data/projects';
import pkg from '../../package.json';

// The Stack page: everything I use, grouped as on the resume, and the projects each one was
// used on. A technology lists the projects whose tech (techStack and stack in
// src/data/projects.js) names one of its `match` entries, compared without case and
// without anything in brackets: "Firebase (Firestore, Storage)" counts as "firebase".
//
// `icon` names the tool's logo in src/lib/toolIcons.js. A tool without one there, or whose logo
// would only repeat another's (Cloudflare's cloud for D1 and R2), has a `mono` instead: a short
// monogram set in the page's own type.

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
            { name: 'TypeScript', icon: 'typescript', match: ['typescript'] },
            { name: 'JavaScript', icon: 'javascript', match: ['javascript'] },
            { name: 'SQL', mono: 'SQL', detail: 'Schemas, row-level security, cron jobs', match: ['supabase'] },
            { name: 'Swift', icon: 'swift' },
            { name: 'HTML and CSS', icon: 'html5' },
        ],
    },
    {
        label: 'Frontend & Mobile',
        items: [
            { name: 'Next.js', icon: 'nextdotjs', detail: 'App Router, ISR', match: ['next.js'] },
            { name: 'React', icon: 'react', match: ['react'] },
            { name: 'Astro', icon: 'astro', match: ['astro'] },
            { name: 'Tailwind CSS', icon: 'tailwindcss', match: ['tailwind css'] },
            { name: 'Framer Motion', icon: 'framer', match: ['framer motion'] },
            { name: 'Vite', icon: 'vite', match: ['vite'] },
            { name: 'Capacitor', icon: 'capacitor', detail: 'Web apps on iOS and Android', match: ['capacitor'] },
            { name: 'React Native', icon: 'expo', detail: 'With Expo', match: ['react native', 'expo'] },
        ],
    },
    {
        label: 'Backend & Data',
        items: [
            { name: 'PostgreSQL', icon: 'postgresql', match: ['supabase'] },
            { name: 'Supabase', icon: 'supabase', detail: 'RLS, Edge Functions, Realtime', match: ['supabase'] },
            { name: 'pgvector', mono: 'vec', match: ['pgvector'] },
            { name: 'pg_cron', mono: 'cron', match: ['pg_cron'] },
            { name: 'Deno', icon: 'deno', detail: 'Edge Functions', match: ['deno edge functions'] },
            { name: 'Drizzle ORM', icon: 'drizzle', match: ['drizzle orm'] },
            { name: 'Node.js', icon: 'nodedotjs' },
            { name: 'Firebase', icon: 'firebase', match: ['firebase', 'firebase auth'] },
        ],
    },
    {
        label: 'Platforms & APIs',
        items: [
            { name: 'Cloudflare Workers', icon: 'cloudflareworkers', match: ['cloudflare workers'] },
            { name: 'Cloudflare D1', mono: 'D1', match: ['d1', 'cloudflare d1'] },
            { name: 'Cloudflare R2', mono: 'R2', match: ['r2', 'cloudflare r2'] },
            { name: 'Durable Objects', mono: 'DO' },
            { name: 'Vercel', icon: 'vercel', match: ['vercel'] },
            { name: 'Razorpay', icon: 'razorpay', match: ['razorpay'] },
            { name: 'WhatsApp API', icon: 'whatsapp', match: ['whatsapp api'] },
            { name: 'Google Maps', icon: 'googlemaps', match: ['google maps'] },
        ],
    },
    {
        label: 'Dev & AI Tools',
        items: [
            { name: 'Git and GitHub', icon: 'github' },
            { name: 'Turborepo', icon: 'turborepo', match: ['turborepo'] },
            { name: 'Playwright', mono: 'PW' },
            { name: 'Claude Code', icon: 'claude' },
            { name: 'MCP', icon: 'modelcontextprotocol' },
            { name: 'Google ADK', icon: 'google' },
            { name: 'n8n', icon: 'n8n' },
            { name: 'Ollama', icon: 'ollama' },
        ],
    },
];

const slugOf = (label) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// Each group has an `id` for in-page links ("frontend-mobile"); each tool lists its projects.
export const stackGroups = groups.map((group) => ({
    ...group,
    id: slugOf(group.label),
    items: group.items.map(({ match = [], ...item }) => ({ ...item, projects: usedOn(match) })),
}));

export const stackTools = stackGroups.flatMap((group) => group.items);

// Short names for where a project's full title doesn't fit: chips, table columns.
const SHORT_NAMES = {
    'explore-ai-tools': 'Explore AI',
    'pvm-bca-college': 'PVM BCA',
    'vrundavan-computer-class': 'Vrundavan',
    'karam-pet-strap-industries': 'KARAM PET',
};

export const shortName = (project) => SHORT_NAMES[project.slug] ?? project.title;

// What this site itself is built with, and the package each comes from, with the version range
// in package.json ("^16.5.3") and a short form of it for prose ("16.5").
const dependencies = { ...pkg.dependencies, ...pkg.devDependencies };
export const packageName = pkg.name;

function shortVersion(range = '') {
    const version = range.replace(/^[^\d]*/, '');
    const [major, minor] = version.split('.');
    if (major === '0') return version;
    return minor && minor !== '0' ? `${major}.${minor}` : major;
}

export const siteStack = [
    { name: 'Next.js', pkg: 'next' },
    { name: 'React', pkg: 'react' },
    { name: 'Tailwind CSS', pkg: 'tailwindcss' },
    { name: 'Framer Motion', pkg: 'framer-motion' },
    { name: 'Lenis', pkg: '@studio-freight/react-lenis' },
].map((item) => ({
    ...item,
    range: dependencies[item.pkg],
    version: shortVersion(dependencies[item.pkg]),
    dev: item.pkg in (pkg.devDependencies ?? {}),
}));
