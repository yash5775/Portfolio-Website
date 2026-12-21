import './stack.css';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import LargeFooter from '@/components/ui/LargeFooter';
import MaskedText from '@/components/bits/MaskedText';
import BenchOptions from '@/components/ui/BenchOptions';
import StackMatrix from '@/components/ui/StackMatrix';
import JsonLd from '@/components/JsonLd';
import ToolGlyph from '@/components/ToolGlyph';
import { projects } from '@/data/projects';
import { SITE_NAME, SITE_URL, minimalPathFor, pagePath, projectPath } from '@/lib/site';
import { packageName, shortName, siteStack, stackGroups, stackTools } from '@/lib/stack';

const title = 'Stack';
const description = 'The languages, frameworks, databases and platforms Yash Chaniyara builds with, from Next.js and Supabase to Cloudflare Workers, and the projects each was used on.';

export const metadata = {
    title,
    description,
    alternates: { canonical: pagePath('/stack') },
    openGraph: { title: `${title} | ${SITE_NAME}`, description, url: pagePath('/stack'), siteName: SITE_NAME, locale: 'en_US', images: ['/opengraph-image.png'], type: 'website' },
    twitter: { card: 'summary_large_image', title: `${title} | ${SITE_NAME}`, description, images: ['/opengraph-image.png'] },
};

const PAGE = 'px-4 md:px-12 lg:px-20 max-w-[1600px] mx-auto';
const LABEL = 'font-mono text-xs md:text-sm uppercase tracking-widest';

const jsonLd = [
    {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `${title} | ${SITE_NAME}`,
        url: `${SITE_URL}${pagePath('/stack')}`,
        description,
        about: { '@id': `${SITE_URL}/#person` },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}${pagePath()}` },
            { '@type': 'ListItem', position: 2, name: 'Stack', item: `${SITE_URL}${pagePath('/stack')}` },
        ],
    },
];

const glyph = (tool, className) => <ToolGlyph tool={tool} className={className} />;

// The table: only tools that shipped in a project here. The rest go on the bench.
const shipped = stackGroups
    .map((group) => ({
        label: group.label,
        id: group.id,
        items: group.items
            .filter((tool) => tool.projects.length > 0)
            .map((tool) => ({ name: tool.name, detail: tool.detail ?? null, projects: tool.projects.map((p) => p.slug) })),
    }))
    .filter((group) => group.items.length > 0);
const shippedCount = shipped.reduce((sum, group) => sum + group.items.length, 0);
// What each tool on the bench is, in a line: the bench options show it beside the name.
const BENCH_NOTES = {
    Swift: 'Apple’s language for iPhone, iPad and Mac apps.',
    'HTML and CSS': 'The structure and the styling under every page.',
    'Node.js': 'JavaScript on the server.',
    'Durable Objects': 'Stateful compute on Cloudflare’s network.',
    'Git and GitHub': 'Version control, pull requests and CI.',
    Playwright: 'Browser automation and end-to-end tests.',
    'Claude Code': 'Anthropic’s coding agent, in the terminal.',
    MCP: 'Model Context Protocol: the open standard for giving AI models tools.',
    'Google ADK': 'Google’s Agent Development Kit, for building AI agents.',
    n8n: 'Workflow automation that wires apps and AI together.',
    Ollama: 'Open language models, run locally.',
};
const bench = stackGroups.flatMap((group) =>
    group.items
        .filter((tool) => tool.projects.length === 0)
        .map((tool) => ({ name: tool.name, group: group.label, about: BENCH_NOTES[tool.name] ?? null, glyph: glyph(tool, 'size-full') })),
);

const matrixProjects = projects.map((project) => ({
    slug: project.slug,
    short: shortName(project),
    href: projectPath(project),
    image: project.image,
}));
const matrixGlyphs = Object.fromEntries(stackTools.map((tool) => [tool.name, glyph(tool, 'size-5')]));

// The package.json window: the packages this site is built with, as package.json lists them.
const packageBlocks = [
    { key: 'dependencies', items: siteStack.filter((item) => !item.dev) },
    { key: 'devDependencies', items: siteStack.filter((item) => item.dev) },
].filter((block) => block.items.length > 0);

function PackageJson() {
    const lines = [];
    lines.push(<><P>{'{'}</P></>);
    lines.push(<>  <K>"name"</K><P>: </P><S>"{packageName}"</S><P>,</P></>);
    packageBlocks.forEach((block, b) => {
        lines.push(<>  <K>"{block.key}"</K><P>: {'{'}</P></>);
        block.items.forEach((item, i) => {
            lines.push(
                <>
                    {'    '}<K>"{item.pkg}"</K><P>: </P><S>"{item.range}"</S>
                    {i < block.items.length - 1 && <P>,</P>}
                </>,
            );
        });
        lines.push(<>  <P>{'}'}{b < packageBlocks.length - 1 ? ',' : ''}</P></>);
    });
    lines.push(<><P>{'}'}</P></>);

    return (
        <div className="rounded-3xl border border-ink/10 bg-window shadow-[0_32px_64px_-32px_var(--shadow)] overflow-hidden">
            <div className="flex items-center gap-2 px-5 h-12 border-b border-ink/[0.06]">
                <span className="size-3 rounded-full bg-ink/15" />
                <span className="size-3 rounded-full bg-ink/15" />
                <span className="size-3 rounded-full bg-ink/15" />
                <span className="ml-3 font-mono text-xs text-ink/60">package.json</span>
            </div>
            <pre className="overflow-x-auto px-5 py-6 md:px-8 md:py-8 font-mono text-[13px] md:text-[15px] leading-7">
                <code>
                    {lines.map((line, n) => (
                        <span key={n} className="block whitespace-pre">
                            <span aria-hidden="true" className="inline-block w-8 select-none text-ink/30">{n + 1}</span>
                            {line}
                        </span>
                    ))}
                </code>
            </pre>
        </div>
    );
}

// Code colours: keys in the text colour, strings in the accent, punctuation quieter.
const K = ({ children }) => <span className="text-ink">{children}</span>;
const S = ({ children }) => <span className="text-accent">{children}</span>;
const P = ({ children }) => <span className="text-ink/50">{children}</span>;

export default function StackPage() {
    const sections = [
        { href: '#what-runs-where', label: 'What runs where', note: `${shippedCount} tools × ${projects.length} projects` },
        { href: '#on-the-bench', label: 'On the bench', note: `${bench.length} more` },
        { href: '#this-site', label: 'And this site', note: 'package.json' },
    ];

    return (
        <main className="relative w-full min-h-screen bg-page text-ink">
            <JsonLd data={jsonLd} />
            <Navbar />

            {/* Heading */}
            <section className={`${PAGE} pt-32 md:pt-40`}>
                <MaskedText
                    as="h1"
                    className="text-[clamp(3.5rem,13vw,11rem)] font-bold leading-[0.9] tracking-tight text-ink"
                    specialWords={['stack.']}
                    specialClass="font-serif italic font-light text-accent"
                >
                    The stack.
                </MaskedText>
                <div className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-end">
                    <p className="max-w-2xl text-xl md:text-2xl leading-relaxed text-ink/60">
                        Everything I build with, from the database to the app stores, and the projects I used it on.
                    </p>
                    <nav aria-label="On this page">
                        <ul className="border-t border-ink/10">
                            {sections.map((section) => (
                                <li key={section.href} className="border-b border-ink/10">
                                    <a href={section.href} className="group flex items-baseline justify-between gap-8 py-3 lg:min-w-[380px]">
                                        <span className="text-lg md:text-xl font-medium text-ink transition-transform duration-300 group-hover:translate-x-1">
                                            {section.label}
                                        </span>
                                        <span className={`${LABEL} text-ink/60 group-hover:text-accent transition-colors`}>{section.note}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </section>

            {/* Every tool against every project */}
            <section id="what-runs-where" aria-labelledby="what-runs-where-heading" className={`${PAGE} scroll-mt-8 pt-28 md:pt-44`}>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 lg:gap-16 items-end mb-10 md:mb-14">
                    <div id="what-runs-where-heading">
                        <MaskedText
                            as="h2"
                            className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight text-ink"
                            specialWords={['where.']}
                            specialClass="font-serif italic font-light text-accent"
                        >
                            What runs where.
                        </MaskedText>
                    </div>
                    <p className="text-lg md:text-xl leading-relaxed text-ink/60 max-w-xl">
                        Every tool that shipped, against every project it shipped in. A line joins the projects
                        each one is used on; point at a project to see its whole stack.
                    </p>
                </div>
                <StackMatrix groups={shipped} projects={matrixProjects} glyphs={matrixGlyphs} />
            </section>

            {/* Tools with no project here yet */}
            <section id="on-the-bench" aria-labelledby="on-the-bench-heading" className={`${PAGE} scroll-mt-8 pt-28 md:pt-44`}>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6 lg:gap-16 items-end mb-10 md:mb-12">
                    <div id="on-the-bench-heading">
                        <MaskedText
                            as="h2"
                            className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight text-ink"
                            specialWords={['bench.']}
                            specialClass="font-serif italic font-light text-accent"
                        >
                            On the bench.
                        </MaskedText>
                    </div>
                    <p className="text-lg md:text-xl leading-relaxed text-ink/60 max-w-xl">
                        {bench.length} more from my resume that no project on this site lists yet: the languages, tools
                        and AI kit I work with every day.
                    </p>
                </div>
                <BenchOptions tools={bench} />
            </section>

            {/* This site */}
            <section id="this-site" aria-labelledby="this-site-heading" className={`${PAGE} scroll-mt-8 py-28 md:py-44`}>
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center">
                    <div>
                        <div id="this-site-heading">
                            <MaskedText
                                as="h2"
                                className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight text-ink"
                                specialWords={['site.']}
                                specialClass="font-serif italic font-light text-accent"
                            >
                                And this site.
                            </MaskedText>
                        </div>
                        <p className="mt-6 md:mt-8 text-lg md:text-xl leading-relaxed text-ink/60 max-w-xl">
                            One Next.js app in two styles: Motion, the one you’re on, with Framer Motion and Lenis for
                            the movement and the scrolling, and Minimal, after apple.com.
                        </p>
                        {/* The other style is a full page load, never next/link, so only its own CSS loads. */}
                        <a
                            href={minimalPathFor('/stack')}
                            className="group mt-8 inline-flex items-center gap-2 text-lg font-medium text-ink/70 hover:text-ink transition-colors"
                        >
                            See this page in Minimal
                            <ArrowUpRight size={20} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </a>
                    </div>
                    <PackageJson />
                </div>
            </section>

            <LargeFooter />
        </main>
    );
}
