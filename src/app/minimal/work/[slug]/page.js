import Link from 'next/link';
import { notFound } from 'next/navigation';
import Arrive from '@/components/minimal/Arrive';
import Reveal from '@/components/minimal/Reveal';
import LocalNav from '@/components/minimal/LocalNav';
import Highlights from '@/components/minimal/Highlights';
import { Breadcrumb, ProjectPicture } from '@/components/minimal/bits';
import { MoreLink } from '@/components/minimal/links';
import { minimalPath, motionPathFor, projectHref, specsHref } from '@/components/minimal/content';
import { displayLink, getProject, liveLink, projects } from '@/data/projects';

// A product page for each project, built at build time. Any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) return {};
    const title = `${project.title}: ${project.category} | Yash Chaniyara`;
    const description = project.description;
    const images = [{ url: project.image, alt: project.alt }];
    return {
        title,
        description,
        // The Motion style's page for the same project; this style isn't indexed (layout.js).
        alternates: { canonical: motionPathFor(projectHref(project)) },
        openGraph: { title, description, images, siteName: 'Yash Chaniyara', locale: 'en_US', type: 'article' },
        twitter: { card: 'summary_large_image', title, description, images },
    };
}

const SECTION = 'py-[100px] md:py-[140px]';

// "Anokhi Reet is a marketplace... It runs on..." -> ["Anokhi Reet is a marketplace...", "It runs on..."]
function splitFirstSentence(text) {
    const end = text.indexOf('. ');
    return end === -1 ? [text, ''] : [text.slice(0, end + 1), text.slice(end + 2)];
}

export default async function ProjectPage({ params }) {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) notFound();

    const live = liveLink(project);
    const [lead, rest] = splitFirstSentence(project.overview[0]);
    const others = projects.filter((other) => other.slug !== project.slug);
    // With an odd number of features, the first tile runs the full width of the grid.
    const wideFirst = project.features.length % 2 === 1;
    const facts = [
        { label: 'Role', value: project.role },
        { label: 'Built for', value: project.org },
        project.period && { label: 'Year', value: project.period },
        { label: 'Platforms', value: project.platforms.join(', ') },
    ].filter(Boolean);

    return (
        <>
            <LocalNav project={project} current="overview" />

            {/* Hero */}
            <section className="overflow-hidden pb-3 pt-14 text-center md:pt-20">
                <div className="mx-auto max-w-[980px] px-[22px]">
                    <Arrive>
                        <p className="a-eyebrow text-(--a-text-2)">{project.category}</p>
                        <h1 className="a-hero mt-3">{project.title}</h1>
                        <p className="a-subhead mx-auto mt-4 max-w-[640px] text-(--a-text-2)">{project.tagline}</p>
                    </Arrive>
                    <Arrive step={1} className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        {live && (
                            <a href={live} target="_blank" rel="noopener noreferrer" className="a-btn">
                                Visit {displayLink(live)}
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        )}
                        <Link href={specsHref(project)} className="a-btn-secondary">Tech specs</Link>
                    </Arrive>
                </div>
                <Arrive step={2} className="mx-auto mt-12 max-w-[1200px] px-3 md:mt-16 md:px-[22px]">
                    <div className="a-tile corner-continuous overflow-hidden">
                        <ProjectPicture project={project} priority sizes="(max-width: 1200px) 100vw, 1200px" />
                    </div>
                </Arrive>
            </section>

            {/* Overview */}
            <section aria-labelledby="overview-heading" className={SECTION}>
                <div className="mx-auto max-w-[980px] px-[22px]">
                    <h2 id="overview-heading" className="sr-only">Overview</h2>
                    <Reveal>
                        <p className="a-statement">
                            {lead} <span className="text-(--a-text-2)">{rest}</span>
                        </p>
                    </Reveal>
                    {project.overview.slice(1).map((paragraph) => (
                        <Reveal key={paragraph}>
                            <p className="a-subhead mt-8 max-w-[760px] text-(--a-text-2)">{paragraph}</p>
                        </Reveal>
                    ))}
                    <Reveal>
                        <dl className="mt-14 grid gap-x-8 gap-y-6 border-t border-(--a-sep) pt-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
                            {facts.map((fact) => (
                                <div key={fact.label}>
                                    <dt className="a-caption text-(--a-text-2)">{fact.label}</dt>
                                    <dd className="a-body mt-1 font-semibold">{fact.value}</dd>
                                </div>
                            ))}
                        </dl>
                    </Reveal>
                </div>
            </section>

            {/* Get the highlights */}
            {project.metrics.length > 0 && (
                <section aria-labelledby="highlights-heading" className={`bg-(--a-bg-alt) ${SECTION}`}>
                    <Reveal className="mx-auto mb-10 max-w-[1200px] px-[22px] md:mb-12">
                        <h2 id="highlights-heading" className="a-headline">Get the highlights.</h2>
                    </Reveal>
                    <Reveal>
                        <Highlights
                            id="project-highlights"
                            label={`${project.title} highlights`}
                            items={project.metrics}
                            cardClassName="bg-(--a-tile-alt)"
                        />
                    </Reveal>
                </section>
            )}

            {/* What I built */}
            <section aria-labelledby="features-heading" className={SECTION}>
                <div className="mx-auto max-w-[1200px] px-3 md:px-[22px]">
                    <Reveal className="mb-10 px-[10px] md:mb-12 md:px-0">
                        <h2 id="features-heading" className="a-headline">What I built.</h2>
                    </Reveal>
                    <ul className="grid gap-3 md:grid-cols-2">
                        {project.features.map((feature, index) => {
                            const wide = wideFirst && index === 0;
                            return (
                                <Reveal
                                    as="li"
                                    key={feature.title}
                                    className={`a-tile corner-continuous bg-(--a-tile) p-8 md:p-12 ${wide ? 'md:col-span-2' : ''}`}
                                >
                                    <h3 className={wide ? 'a-title' : 'a-card-title'}>{feature.title}</h3>
                                    <p className={`a-body mt-3 text-(--a-text-2) ${wide ? 'max-w-[640px]' : ''}`}>{feature.body}</p>
                                </Reveal>
                            );
                        })}
                    </ul>
                </div>
            </section>

            {/* How it works */}
            {project.flows.length > 0 && (
                <section aria-labelledby="flows-heading" className={`bg-(--a-bg-alt) ${SECTION}`}>
                    <div className="mx-auto max-w-[1200px] px-3 md:px-[22px]">
                        <Reveal className="mb-10 px-[10px] md:mb-12 md:px-0">
                            <h2 id="flows-heading" className="a-headline">How it works.</h2>
                        </Reveal>
                        <div className="grid gap-3">
                            {project.flows.map((flow) => (
                                <Reveal key={flow.title} className="a-tile corner-continuous bg-(--a-tile-alt) p-8 md:p-12">
                                    <h3 className="a-title">{flow.title}</h3>
                                    {/* role="list": Safari drops list semantics from a list without bullets. */}
                                    <ol role="list" className="a-flow mt-8 md:mt-12">
                                        {flow.steps.map((step, index) => (
                                            <li key={step} className="a-flow-step a-card-title">
                                                <span className="a-flow-num" aria-hidden="true">{index + 1}</span>
                                                <span>{step}</span>
                                            </li>
                                        ))}
                                    </ol>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Problems solved */}
            {project.challenges.length > 0 && (
                <section aria-labelledby="challenges-heading" className={SECTION}>
                    <div className="mx-auto max-w-[980px] px-[22px]">
                        <Reveal>
                            <h2 id="challenges-heading" className="a-eyebrow text-(--a-text-2)">Problems solved</h2>
                        </Reveal>
                        {project.challenges.map((challenge, index) => (
                            <Reveal
                                as="article"
                                key={challenge.title}
                                className={index === 0 ? 'mt-4' : 'mt-20 border-t border-(--a-sep) pt-20 md:mt-28 md:pt-28'}
                            >
                                <h3 className="a-headline">{challenge.title}</h3>
                                <div className="mt-10 grid gap-10 md:grid-cols-[1fr_260px] md:gap-16">
                                    <dl className="grid gap-6">
                                        <div>
                                            <dt className="a-caption font-semibold text-(--a-text-2)">The problem</dt>
                                            <dd className="a-subhead mt-1">{challenge.problem}</dd>
                                        </div>
                                        <div>
                                            <dt className="a-caption font-semibold text-(--a-text-2)">What I did</dt>
                                            <dd className="a-subhead mt-1">{challenge.solution}</dd>
                                        </div>
                                        <div>
                                            <dt className="a-caption font-semibold text-(--a-text-2)">The result</dt>
                                            <dd className="a-subhead mt-1">{challenge.result}</dd>
                                        </div>
                                    </dl>
                                    {challenge.stat && (
                                        <p className="md:pt-6">
                                            <span className="a-gallery-value block">{challenge.stat.value}</span>
                                            <span className="a-body mt-2 block text-(--a-text-2)">{challenge.stat.label}</span>
                                        </p>
                                    )}
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>
            )}

            {/* Tech specs */}
            <section aria-labelledby="specs-heading" className={`bg-(--a-bg-alt) ${SECTION} text-center`}>
                <Reveal className="mx-auto max-w-[980px] px-[22px]">
                    <h2 id="specs-heading" className="a-headline">Tech specs.</h2>
                    <p className="a-subhead mx-auto mt-4 max-w-[760px] text-(--a-text-2)">{project.techStack.join(' · ')}</p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                        <MoreLink href={specsHref(project)} className="a-subhead">View the tech specs</MoreLink>
                        <MoreLink href={minimalPath('/compare')} className="a-subhead">Compare projects</MoreLink>
                    </div>
                </Reveal>
            </section>

            {/* More work */}
            <section aria-labelledby="more-heading" className={SECTION}>
                <div className="mx-auto max-w-[1200px] px-[22px]">
                    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-12">
                        <h2 id="more-heading" className="a-headline">Explore more work.</h2>
                        <MoreLink href={minimalPath('/work')} className="a-body pb-2">See all projects</MoreLink>
                    </Reveal>
                    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-12">
                        {others.map((other) => (
                            <Reveal as="li" key={other.slug}>
                                <Link href={projectHref(other)} className="group block">
                                    <div className="a-tile-sm corner-continuous overflow-hidden">
                                        <ProjectPicture project={other} decorative sizes="(max-width: 768px) 50vw, 380px" />
                                    </div>
                                    <p className="a-caption mt-4 text-(--a-text-2)">{other.category}</p>
                                    <h3 className="a-body mt-1 font-semibold group-hover:underline">{other.title}</h3>
                                </Link>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>

            <Breadcrumb
                trail={[
                    { title: 'Home', href: minimalPath() },
                    { title: 'Work', href: minimalPath('/work') },
                    { title: project.title },
                ]}
            />
        </>
    );
}
