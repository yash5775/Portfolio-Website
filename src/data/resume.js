// The resume (public/Yash_Chaniyara_Resume.pdf) as data, for the Resume page in both styles of the
// site: /motion/resume and /minimal/resume. Word for word from the PDF, with the same sections and
// no others. **Double asterisks** mark the words the PDF sets in bold; split them with `emphasis`.
// When the PDF changes, change this file to match.

export const resume = {
    name: 'Yash Chaniyara',
    headline: 'Full-Stack Developer',
    location: 'Ahmedabad, Gujarat, India',
    summary:
        'Full-stack developer with a year of production experience at FewTone, primary developer of three marketplace and directory products. Strongest on the backend: PostgreSQL, payments, and Cloudflare Workers.',

    experience: [
        {
            company: 'FewTone',
            place: 'Ahmedabad, India',
            period: 'Jan 2026 – Present',
            roles: [
                { title: 'Developer', period: 'Jun 2026 – Present' },
                { title: 'Developer Intern', period: 'Jan 2026 – Jun 2026' },
            ],
            // `slug` is the project in src/data/projects.js: its case study and its live link.
            products: [
                {
                    slug: 'anokhi-reet',
                    name: 'Anokhi Reet',
                    kind: 'Clothing rental marketplace',
                    summary: 'Rent traditional outfits from local shops, on web, iOS and Android, with an admin dashboard and a shop-owner app.',
                    stack: ['Next.js', 'TypeScript', 'Capacitor', 'Supabase', 'Cloudflare (Workers, R2)', 'Firebase', 'Razorpay'],
                    points: [
                        'Primary developer (**~2,950 of ~3,550 commits**) across all apps; shipped **25 App Store and Google Play releases**.',
                        'Built **in-chat rental booking**: offer, confirm, pickup, return, deposit, with Google Maps handover points.',
                        'Built the **vendor marketplace** (~180 profiles) with cron jobs syncing Google ratings and Instagram reels.',
                        'Migrated to **Cloudflare Workers** before Vercel’s ISR write cap ran out; 5→50→100% canary, **zero 5xx errors**.',
                        'Built **device and session tracking** across web, iOS and Android (**13K+ devices**), with an admin analytics tab.',
                        'Rewrote **210 RLS policies across 133 tables** to check auth once per query, clearing 118 performance warnings.',
                    ],
                },
                {
                    slug: 'zoset',
                    name: 'Zoset',
                    kind: 'Resale marketplace for traditional outfits',
                    summary: 'Buy and resell pre-owned traditional outfits, with payment released to the seller only after delivery.',
                    stack: ['Next.js', 'TypeScript', 'Turborepo', 'Capacitor', 'Supabase', 'pgvector', 'Firebase', 'Razorpay'],
                    points: [
                        'Wrote **875 of 930 commits** in a Turborepo monorepo (2 Next.js apps, 4 shared packages) for web and mobile.',
                        'Built an **escrow-style order flow**: Razorpay checkout, seller confirm, shipping, delivery proof, payout.',
                        'Built **WhatsApp OTP login** (Auth hook → Deno Edge Function → Meta API), realtime chat, pgvector search.',
                        'Built view analytics: batched client events rolled up every minute by **pg_cron** using FOR UPDATE SKIP LOCKED.',
                    ],
                },
                {
                    slug: 'explore-ai-tools',
                    name: 'Explore AI Tools',
                    kind: 'AI tools directory (client project)',
                    summary: 'A directory to find and compare AI tools by task, category and price.',
                    stack: ['Astro', 'React', 'TypeScript', 'Cloudflare Workers', 'D1', 'Drizzle ORM', 'Firebase Auth'],
                    points: [
                        '**Sole developer** of the site and a 27-page admin, live in **one week** with scripted deploys and rollback.',
                        'Designed an **edge page cache** that purges only what changed, so admin edits go live without a redeploy.',
                    ],
                },
                {
                    slug: 'bricks',
                    name: 'Bricks',
                    kind: 'AI news and tools app',
                    summary: 'An iOS and Android app for daily AI news and a directory of AI tools, with a companion website.',
                    stack: ['React Native (Expo)', 'TypeScript', 'Supabase', 'React (Vite)', 'Next.js', 'Tailwind CSS'],
                    points: [
                        'Built the **AI tools tab** as **server-driven UI**, on a Supabase schema I designed.',
                        'Redesigned the app’s **navigation** into 5 swipeable tabs and built a custom Lottie pull-to-refresh.',
                        'Built the **admin** that drives both the app and web, and the **Next.js website** solo (all 17 commits).',
                    ],
                },
            ],
        },
    ],

    // The PDF's Skills table, Interests included.
    skills: [
        { label: 'Languages', detail: 'TypeScript, JavaScript, SQL, Swift, HTML, CSS' },
        { label: 'Frontend & Mobile', detail: 'Next.js (App Router, ISR), React, Astro, Tailwind CSS, Framer Motion, Capacitor, React Native' },
        { label: 'Backend & Data', detail: 'PostgreSQL, Supabase (RLS, Edge Functions, Realtime), pgvector, Node.js, Deno, Drizzle ORM' },
        { label: 'Platforms & APIs', detail: 'Cloudflare (Workers, R2, D1, Durable Objects), Vercel, Firebase, Razorpay, WhatsApp API' },
        { label: 'Dev & AI Tools', detail: 'Git, GitHub, Turborepo, Playwright, Claude Code, MCP, Google ADK, n8n, Ollama' },
        { label: 'Interests', detail: 'System design (caching, queues, scaling), networking (TCP/IP, DNS, HTTP), Linux, self-hosting' },
    ],

    education: [
        {
            degree: 'B.E. Computer Engineering',
            grade: 'CGPA 7.17/10',
            school: 'LDRP Institute of Technology & Research, Gandhinagar',
            period: 'Jun 2022 – Apr 2026',
        },
    ],
};

// 'Built **this** here' → [{ text: 'Built ', strong: false }, { text: 'this', strong: true }, ...]
export function emphasis(text) {
    return text
        .split(/\*\*(.+?)\*\*/)
        .map((part, index) => ({ text: part, strong: index % 2 === 1 }))
        .filter((part) => part.text);
}
