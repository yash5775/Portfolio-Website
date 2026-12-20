import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import LargeFooter from '@/components/ui/LargeFooter';
import MaskedText from '@/components/bits/MaskedText';
import PillLink from '@/components/bits/PillLink';
import JsonLd from '@/components/JsonLd';
import CaseHeroImage from '@/components/case-study/CaseHeroImage';
import FlowDiagram from '@/components/case-study/FlowDiagram';
import { SITE_NAME, SITE_URL, pagePath, projectPath } from '@/lib/site';
import { displayLink, figuresAsOf, getNeighbours, getProject, liveLink, projects, stackLayers } from '@portfolio/shared/projects';

// One case study per project, built at build time from packages/shared/src/projects.js.
// Any other /work/... address is a 404.

export const dynamicParams = false;

export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) return {};

    const title = `${project.title}: ${project.category} | ${SITE_NAME}`;
    const description = `${project.description} Case study by ${SITE_NAME} (${project.role}).`;
    const url = projectPath(project);
    const images = [{ url: project.image, alt: project.alt }];

    return {
        title: { absolute: title },
        description,
        alternates: { canonical: url },
        openGraph: { title, description, url, siteName: SITE_NAME, locale: 'en_US', type: 'article', images },
        twitter: { card: 'summary_large_image', title, description, images },
    };
}

const PAGE = 'px-4 md:px-12 lg:px-20 max-w-[1600px] mx-auto';
const LABEL = 'font-mono text-xs md:text-sm uppercase tracking-widest';

function SectionTitle({ children, special }) {
    return (
        <MaskedText
            as="h2"
            className="text-4xl md:text-6xl font-bold text-ink leading-[1.05] tracking-tight"
            specialWords={[special]}
            specialClass="font-serif italic font-normal text-accent"
        >
            {children}
        </MaskedText>
    );
}

export default async function CaseStudyPage({ params }) {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) notFound();

    const live = liveLink(project);
    const { next } = getNeighbours(project.slug);
    const layers = stackLayers.filter((layer) => project.stack[layer.key]?.length);

    const facts = [
        { label: 'Role', value: project.role },
        { label: 'Company', value: project.org },
        { label: 'Platforms', value: project.platforms.join(', ') },
        project.period && { label: 'Year', value: project.period },
        live && { label: 'Live site', value: displayLink(live), href: live },
    ].filter(Boolean);

    const jsonLd = [
        {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            '@id': `${SITE_URL}${projectPath(project)}#project`,
            name: project.title,
            headline: `${project.title}: ${project.tagline}`,
            description: project.description,
            url: `${SITE_URL}${projectPath(project)}`,
            image: `${SITE_URL}${project.image}`,
            genre: project.category,
            keywords: project.techStack.join(', '),
            ...(project.period && { dateCreated: project.period }),
            ...(live && { sameAs: live }),
            creator: { '@id': `${SITE_URL}/#person` },
            ...(project.org.includes('FewTone') && { sourceOrganization: { '@type': 'Organization', name: 'FewTone' } }),
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}${pagePath()}` },
                { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}${pagePath('/work')}` },
                { '@type': 'ListItem', position: 3, name: project.title, item: `${SITE_URL}${projectPath(project)}` },
            ],
        },
    ];

    return (
        <main className="relative w-full min-h-screen bg-page text-ink">
            <JsonLd data={jsonLd} />
            <Navbar />

            <article>
                {/* Header */}
                <header className={`${PAGE} pt-32 md:pt-40`}>
                    <nav aria-label="Breadcrumb">
                        <ol className={`${LABEL} flex flex-wrap items-center gap-2 text-ink/60`}>
                            <li><Link href={pagePath('/work')} className="hover:text-ink transition-colors">Work</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-ink">{project.title}</li>
                        </ol>
                    </nav>

                    <p className={`${LABEL} mt-12 md:mt-16 text-accent`}>
                        {project.id} — {project.category}
                    </p>
                    <MaskedText as="h1" className="mt-4 text-[clamp(2.75rem,9vw,8rem)] font-bold leading-[0.95] tracking-tight text-ink">
                        {project.title}
                    </MaskedText>
                    <p className="mt-6 md:mt-8 max-w-4xl font-serif italic text-2xl md:text-4xl leading-snug text-ink/60">
                        {project.tagline}
                    </p>

                    <div className="mt-10 md:mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
                        {live && (
                            <PillLink href={live} external>Visit site</PillLink>
                        )}
                        <a href="#overview" className="group text-lg font-medium text-ink/70 hover:text-ink transition-colors">
                            Read the case study
                            <span aria-hidden="true" className="inline-block ml-2 transition-transform duration-300 group-hover:translate-y-1">↓</span>
                        </a>
                    </div>
                </header>

                {/* Picture */}
                <div className={`${PAGE} mt-14 md:mt-20`}>
                    <CaseHeroImage project={project} />
                </div>

                {/* At a glance */}
                <section aria-label="At a glance" className={`${PAGE} mt-16 md:mt-24`}>
                    <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-8 gap-y-10">
                        {facts.map((fact) => (
                            <div key={fact.label} className="border-t border-ink/20 pt-5">
                                <dt className={`${LABEL} text-ink/60`}>{fact.label}</dt>
                                <dd className="mt-3 text-lg md:text-xl text-ink leading-snug">
                                    {fact.href ? (
                                        <a href={fact.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 underline decoration-ink/20 underline-offset-4 hover:decoration-ink transition-colors">
                                            {fact.value}
                                            <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                            <span className="sr-only"> (opens in a new tab)</span>
                                        </a>
                                    ) : fact.value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </section>

                {/* The brief */}
                <section id="overview" aria-labelledby="overview-heading" className={`${PAGE} scroll-mt-24 py-24 md:py-40`}>
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-24">
                        <div id="overview-heading">
                            <SectionTitle special="brief.">The brief.</SectionTitle>
                        </div>
                        <div className="flex flex-col gap-6">
                            {project.overview.map((paragraph) => (
                                <p key={paragraph} className="text-xl md:text-2xl leading-relaxed text-ink/70">{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </section>

                {/* By the numbers */}
                {project.metrics.length > 0 && (
                    <section aria-labelledby="numbers-heading" className={`${PAGE} pb-24 md:pb-40`}>
                        <h2 id="numbers-heading" className={`${LABEL} text-ink/60 mb-10 md:mb-14`}>By the numbers</h2>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 md:gap-y-16">
                            {project.metrics.map((metric) => (
                                <div key={metric.label} className="flex flex-col-reverse justify-end border-t border-ink/20 pt-6">
                                    <dt className="mt-4 text-base md:text-lg text-ink/60 leading-snug max-w-[18rem]">{metric.label}</dt>
                                    <dd className="text-5xl sm:text-6xl md:text-7xl font-bold text-ink tracking-tight">{metric.value}</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-10 text-sm text-ink/60">Figures as of {figuresAsOf}.</p>
                    </section>
                )}

                {/* What I built */}
                <section aria-labelledby="built-heading" className="bg-page-alt py-24 md:py-40">
                    <div className={PAGE}>
                        <div id="built-heading" className="mb-12 md:mb-20">
                            <SectionTitle special="built.">What I built.</SectionTitle>
                        </div>
                        <ol className="border-t border-ink/10">
                            {project.features.map((feature, index) => (
                                <li key={feature.title} className="grid grid-cols-1 md:grid-cols-[80px_1fr_1.2fr] gap-3 md:gap-10 py-10 md:py-14 border-b border-ink/10">
                                    <span aria-hidden="true" className="font-mono text-lg text-accent">{String(index + 1).padStart(2, '0')}</span>
                                    <h3 className="text-2xl md:text-4xl font-bold text-ink leading-tight">{feature.title}</h3>
                                    <p className="text-lg md:text-xl text-ink/60 leading-relaxed">{feature.body}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Problems and how they were solved */}
                {project.challenges.length > 0 && (
                    <section aria-labelledby="problems-heading" className={`${PAGE} py-24 md:py-40`}>
                        <div id="problems-heading" className="mb-12 md:mb-20">
                            <SectionTitle special="solving.">Problems worth solving.</SectionTitle>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {project.challenges.map((challenge) => (
                                <article key={challenge.title} className="flex flex-col rounded-3xl border border-ink/10 bg-card p-8 md:p-12">
                                    {challenge.stat && (
                                        <p className="mb-8 flex items-baseline gap-3">
                                            <span className="text-6xl md:text-7xl font-bold tracking-tight text-accent">{challenge.stat.value}</span>
                                            <span className={`${LABEL} text-ink/60`}>{challenge.stat.label}</span>
                                        </p>
                                    )}
                                    <h3 className="text-2xl md:text-3xl font-bold text-ink leading-tight">{challenge.title}</h3>
                                    <dl className="mt-8 flex flex-col gap-6">
                                        {[
                                            ['The problem', challenge.problem],
                                            ['What I did', challenge.solution],
                                            ['The result', challenge.result],
                                        ].map(([label, text]) => (
                                            <div key={label}>
                                                <dt className={`${LABEL} flex items-center gap-2 text-ink/60`}>
                                                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#cced00]" />
                                                    {label}
                                                </dt>
                                                <dd className="mt-2 text-lg leading-relaxed text-ink/80">{text}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                {/* How it works */}
                {project.flows.length > 0 && (
                    <section aria-labelledby="flows-heading" className={`${PAGE} ${project.challenges.length ? 'pb-24 md:pb-40' : 'py-24 md:py-40'}`}>
                        <div id="flows-heading" className="mb-12 md:mb-20">
                            <SectionTitle special="works.">How it works.</SectionTitle>
                        </div>
                        <div className="flex flex-col gap-6">
                            {project.flows.map((flow) => (
                                <FlowDiagram key={flow.title} flow={flow} />
                            ))}
                        </div>
                    </section>
                )}

                {/* The stack */}
                <section aria-labelledby="stack-heading" className="bg-page-alt py-24 md:py-40">
                    <div className={PAGE}>
                        <div id="stack-heading" className="mb-12 md:mb-16">
                            <SectionTitle special="stack.">The stack.</SectionTitle>
                        </div>
                        <dl className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-x-12 border-t border-ink/10">
                            {layers.map((layer) => (
                                <div key={layer.key} className="contents">
                                    <dt className={`${LABEL} pt-6 md:py-6 text-accent md:border-b md:border-ink/10`}>{layer.label}</dt>
                                    <dd className="pt-2 pb-6 md:py-6 text-lg md:text-xl text-ink/80 border-b border-ink/10">
                                        {project.stack[layer.key].join(', ')}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                        <div className="mt-10 flex flex-wrap gap-2">
                            {project.techStack.map((tech) => (
                                <span key={tech} className="px-3 py-1 text-xs font-medium uppercase tracking-wider text-ink/60 border border-ink/10 rounded-full bg-ink/5">
                                    {tech}
                                </span>
                            ))}
                        </div>
                        <Link href={pagePath('/stack')} className="group mt-10 inline-flex items-center gap-2 text-lg font-medium text-ink/70 hover:text-ink transition-colors">
                            Everything I work with
                            <ArrowUpRight size={20} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </Link>
                    </div>
                </section>
            </article>

            {/* Next project */}
            <nav aria-label="More projects" className="border-t border-ink/10">
                <Link href={projectPath(next)} className="group block py-20 md:py-32">
                    <div className={`${PAGE} grid grid-cols-1 md:grid-cols-[1fr_auto] items-end gap-10`}>
                        <div>
                            <p className={`${LABEL} text-ink/60`}>Next project</p>
                            <p className="mt-4 text-[clamp(2.5rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight text-ink">
                                <span className="transition-colors duration-300 group-hover:text-accent">{next.title}</span>
                                <ArrowUpRight aria-hidden="true" className="inline-block ml-[0.2em] align-[-0.05em] h-[0.6em] w-[0.6em] text-faint transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
                            </p>
                            <p className="mt-4 text-lg md:text-xl text-ink/60">{next.category}</p>
                        </div>
                        <div
                            aria-hidden="true"
                            className="relative hidden md:block w-[320px] lg:w-[420px] aspect-[16/10] overflow-hidden rounded-2xl"
                            style={{ backgroundColor: next.color }}
                        >
                            <Image src={next.image} alt="" fill sizes="420px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                        </div>
                    </div>
                </Link>
                <div className={`${PAGE} pb-20 md:pb-28`}>
                    <Link href={pagePath('/work')} className="group inline-flex items-center gap-2 text-lg font-medium text-ink/70 hover:text-ink transition-colors">
                        <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
                        All projects
                    </Link>
                </div>
            </nav>

            <LargeFooter />
        </main>
    );
}
