'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';
import { ExternalLink, MoreLink } from './links';
import { asset, projectHref } from './content';
import { displayLink, liveLink, projects, projectTabs } from '@portfolio/shared/projects';

function projectNote(project) {
    if (project.type === 'Freelance') return 'Freelance';
    if (project.client) return 'Client project';
    return 'FewTone';
}

function ProjectCard({ project, index }) {
    const live = liveLink(project);
    return (
        <Reveal
            as="li"
            id={project.slug}
            delay={(index % 2) * 60}
            className="a-tile corner-continuous flex scroll-mt-[72px] flex-col overflow-hidden bg-(--a-tile)"
        >
            {/* The picture leads to the project's page too; the title link below names it. */}
            <Link href={projectHref(project)} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/10] w-full">
                <Image src={asset(project.image)} alt="" fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
            </Link>
            <div className="flex flex-1 flex-col p-7 md:p-10">
                <p className="a-caption font-semibold text-(--a-text-2)">
                    {project.category} · {projectNote(project)}
                </p>
                <h2 className="a-card-title mt-1">{project.title}</h2>
                <p className="a-body mt-3 text-(--a-text-2)">{project.description}</p>
                <p className="a-caption mt-4 text-(--a-text-2)">{project.techStack.join(' · ')}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-6">
                    <MoreLink href={projectHref(project)} className="a-body">
                        Learn more<span className="sr-only"> about {project.title}</span>
                    </MoreLink>
                    {live && (
                        <ExternalLink href={live} className="a-body">
                            Visit {displayLink(live)}
                        </ExternalLink>
                    )}
                </div>
            </div>
        </Reveal>
    );
}

// The filter is an Apple segmented control; its thumb slides to the chosen segment (apple.css).
export default function WorkBrowser() {
    const [active, setActive] = useState('All');
    const shown = active === 'All' ? projects : projects.filter((project) => project.type === active);

    return (
        <>
            <div className="a-segmented ml-[10px] md:ml-0" role="group" aria-label="Filter projects">
                <span
                    aria-hidden="true"
                    className="a-segment-thumb"
                    style={{ transform: `translateX(${projectTabs.indexOf(active) * 100}%)` }}
                />
                {projectTabs.map((tab) => (
                    <button key={tab} type="button" className="a-segment" aria-pressed={active === tab} onClick={() => setActive(tab)}>
                        {tab}
                    </button>
                ))}
            </div>
            <p className="sr-only" aria-live="polite">
                {shown.length} projects shown
            </p>
            <ul className="mt-10 grid gap-3 md:mt-12 md:grid-cols-2">
                {shown.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </ul>
        </>
    );
}
