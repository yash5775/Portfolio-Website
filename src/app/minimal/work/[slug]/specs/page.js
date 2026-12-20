import { notFound } from 'next/navigation';
import Arrive from '@/components/minimal/Arrive';
import Reveal from '@/components/minimal/Reveal';
import LocalNav from '@/components/minimal/LocalNav';
import { Breadcrumb, SpecList, Specs } from '@/components/minimal/bits';
import { ExternalLink, MoreLink } from '@/components/minimal/links';
import { minimalPath, motionPathFor, projectHref, specsHref } from '@/components/minimal/content';
import { displayLink, figuresAsOf, getProject, liveLink, projects, stackLayers } from '@/data/projects';

// apple.com's Tech Specs page, one per project.
export const dynamicParams = false;

export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) return {};
    const title = `${project.title}: Tech Specs | Yash Chaniyara`;
    const description = `What ${project.title} is built with, layer by layer: ${project.techStack.join(', ')}.`;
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

export default async function ProjectSpecs({ params }) {
    const { slug } = await params;
    const project = getProject(slug);
    if (!project) notFound();

    const live = liveLink(project);
    // Like apple.com's specs, a row that doesn't apply to this project is left out, not shown
    // empty. (The compare page keeps its dashes, so its columns stay lined up.)
    const rows = [
        { label: 'Role', detail: project.role },
        { label: 'Built for', detail: project.org },
        project.period && { label: 'Year', detail: project.period },
        { label: 'Platforms', detail: <SpecList items={project.platforms} /> },
        ...stackLayers
            .filter((layer) => project.stack[layer.key]?.length > 0)
            .map((layer) => ({ label: layer.label, detail: <SpecList items={project.stack[layer.key]} /> })),
        project.metrics.length > 0 && {
            label: 'Key figures',
            detail: <SpecList items={project.metrics.map((metric) => `${metric.value} ${metric.label}`)} />,
        },
        live && { label: 'Live site', detail: <ExternalLink href={live}>{displayLink(live)}</ExternalLink> },
    ].filter(Boolean);

    return (
        <>
            <LocalNav project={project} current="specs" />

            <section className="pb-[100px] pt-14 md:pb-[140px] md:pt-20">
                <div className="mx-auto max-w-[980px] px-[22px]">
                    <Arrive>
                        <p className="a-eyebrow text-(--a-text-2)">{project.title}</p>
                        <h1 className="a-hero mt-3">Tech Specs</h1>
                    </Arrive>
                    <Arrive step={1} className="mt-12 md:mt-16">
                        <Specs rows={rows} large />
                        {project.metrics.length > 0 && (
                            <p className="a-small mt-6 text-(--a-text-2)">Figures as of {figuresAsOf}.</p>
                        )}
                    </Arrive>
                    <Reveal className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
                        <MoreLink href={projectHref(project)} className="a-body">{project.title} overview</MoreLink>
                        <MoreLink href={minimalPath('/compare')} className="a-body">Compare with other projects</MoreLink>
                    </Reveal>
                </div>
            </section>

            <Breadcrumb
                trail={[
                    { title: 'Home', href: minimalPath() },
                    { title: 'Work', href: minimalPath('/work') },
                    { title: project.title, href: projectHref(project) },
                    { title: 'Tech Specs', href: specsHref(project) },
                ]}
            />
        </>
    );
}
