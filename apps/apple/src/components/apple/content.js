// Text for the Apple-style version (/2). Projects come from the shared package
// (packages/shared/src/projects.js); everything else is copied from the classic site
// (apps/web) so its files stay untouched. If a fact changes, update it in both places.

import { Cloud, CreditCard, Database, Layers } from 'lucide-react';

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
    { title: 'About', href: '/about' },
    { title: 'Resume', href: RESUME_URL, external: true },
    { title: 'Contact', href: '#contact' },
];

// "Anokhi Reet" -> "anokhi-reet", for links to a project on the Work page.
export const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const facts = [
    { value: '4', label: 'Products built at FewTone' },
    { value: '25', label: 'App Store and Google Play releases' },
    { value: '13K+', label: 'Devices tracked across web, iOS and Android' },
];

export const services = [
    {
        title: 'Full-stack product development',
        description: 'Web apps in Next.js, React and Astro, shipped to iOS and Android with Capacitor and React Native, from the first schema to the store release.',
        Icon: Layers,
    },
    {
        title: 'PostgreSQL and Supabase backends',
        description: 'Schemas, row-level security, Edge Functions, Realtime chat, pgvector search and pg_cron jobs, written to stay fast as the tables grow.',
        Icon: Database,
    },
    {
        title: 'Payments and marketplace flows',
        description: 'Razorpay checkout, escrow-style orders with seller payouts, in-chat rental booking and WhatsApp OTP login.',
        Icon: CreditCard,
    },
    {
        title: 'Cloudflare and the edge',
        description: 'Workers, D1 and R2, edge page caching that clears only what changed, canary rollouts, and scripted deploys with rollback.',
        Icon: Cloud,
    },
];

// Newest first.
export const timeline = [
    {
        period: 'Jun 2026 – Present',
        role: 'Developer',
        place: 'FewTone',
        description: 'Moved Anokhi Reet to Cloudflare Workers with zero 5xx errors and built device tracking across 13K+ devices. Wrote 875 of 930 commits on Zoset, a resale marketplace, and built Explore AI Tools on my own, from first commit to production in one week.',
        skills: ['Cloudflare Workers', 'Turborepo', 'Razorpay', 'pgvector', 'Astro', 'D1'],
    },
    {
        period: 'Jan 2026 – Jun 2026',
        role: 'Developer Intern',
        place: 'FewTone',
        description: 'Joined FewTone in Ahmedabad and started Anokhi Reet, a clothing rental marketplace, from its first commit, building its in-chat rental booking flow. Also built the AI tools feature and the Next.js website for Bricks, an AI news app.',
        skills: ['Next.js', 'Supabase', 'Capacitor', 'Expo', 'Vite'],
    },
    {
        period: 'Jun 2022 – Apr 2026',
        role: 'B.E. Computer Engineering',
        place: 'LDRP Institute of Technology & Research',
        description: 'Studied computer engineering in Gandhinagar, graduating in April 2026 with a CGPA of 7.17/10.',
        skills: [],
    },
];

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
