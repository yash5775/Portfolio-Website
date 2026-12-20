import Link from 'next/link';
import Navbar from '@/components/ui/Navbar';
import LargeFooter from '@/components/ui/LargeFooter';
import MaskedText from '@/components/bits/MaskedText';
import JsonLd from '@/components/JsonLd';
import { SITE_NAME, SITE_URL, pagePath, projectPath } from '@/lib/site';
import { siteStack, stackGroups } from '@/lib/stack';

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

const slugOf = (label) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export default function StackPage() {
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
                <p className="mt-8 md:mt-10 max-w-2xl text-xl md:text-2xl leading-relaxed text-ink/60">
                    Everything I build with, from the database to the app stores, and the projects I used it on.
                </p>

                {/* Jump to a group */}
                <nav aria-label="Groups" className="mt-12 md:mt-16">
                    <ul className="flex flex-wrap gap-2">
                        {stackGroups.map((group) => (
                            <li key={group.label}>
                                <a href={`#${slugOf(group.label)}`} className="block px-5 py-2 rounded-full border border-ink/10 bg-ink/5 text-sm md:text-base text-ink/70 hover:text-ink hover:border-ink/30 transition-colors">
                                    {group.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </section>

            {/* Groups */}
            {stackGroups.map((group, groupIndex) => (
                <section
                    key={group.label}
                    id={slugOf(group.label)}
                    aria-labelledby={`${slugOf(group.label)}-heading`}
                    className={`${PAGE} scroll-mt-24 ${groupIndex === 0 ? 'pt-24 md:pt-40' : 'pt-20 md:pt-32'}`}
                >
                    <div className="flex items-end justify-between gap-6 border-b border-ink/10 pb-6 mb-8">
                        <h2 id={`${slugOf(group.label)}-heading`} className="text-3xl md:text-5xl font-bold text-ink tracking-tight">{group.label}</h2>
                        <span className={`${LABEL} text-ink/60 pb-1`}>{String(group.items.length).padStart(2, '0')}</span>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {group.items.map((item) => (
                            <li key={item.name} className="flex flex-col rounded-3xl border border-ink/10 bg-card p-6 md:p-8">
                                <h3 className="text-2xl font-bold text-ink leading-tight">{item.name}</h3>
                                {item.detail && <p className="mt-2 text-base text-ink/60">{item.detail}</p>}
                                <div className="mt-auto pt-8">
                                    {item.projects.length > 0 ? (
                                        <>
                                            <p className={`${LABEL} text-ink/60`}>
                                                Used on {item.projects.length} {item.projects.length === 1 ? 'project' : 'projects'}
                                            </p>
                                            <ul className="mt-3 flex flex-wrap gap-2">
                                                {item.projects.map((project) => (
                                                    <li key={project.slug}>
                                                        <Link
                                                            href={projectPath(project)}
                                                            className="block px-3 py-1 rounded-full border border-ink/10 bg-ink/5 text-sm text-ink/80 hover:border-accent hover:text-accent transition-colors"
                                                        >
                                                            {project.title}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    ) : (
                                        <p className={`${LABEL} text-ink/60`}>In my toolkit</p>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}

            {/* This site */}
            <section aria-labelledby="site-heading" className={`${PAGE} py-24 md:py-40`}>
                <div className="rounded-3xl border border-ink/10 bg-card p-8 md:p-14 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 items-center">
                    <MaskedText
                        as="h2"
                        className="text-4xl md:text-6xl font-bold text-ink leading-[1.05] tracking-tight"
                        specialWords={['site.']}
                        specialClass="font-serif italic font-normal text-accent"
                    >
                        And this site.
                    </MaskedText>
                    <div>
                        <p className="text-lg md:text-xl text-ink/60 leading-relaxed">
                            A Turborepo of two Next.js apps: this one, and the Apple-style version at /2.
                        </p>
                        <ul className="mt-6 flex flex-wrap gap-2">
                            {siteStack.map((tech) => (
                                <li key={tech} className="px-4 py-2 rounded-full border border-ink/5 bg-chip text-ink/80 font-medium">{tech}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            <LargeFooter />
        </main>
    );
}
