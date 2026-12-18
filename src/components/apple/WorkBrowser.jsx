'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { ExternalLink } from './links';
import { slugify } from './content';
import { projects, projectTabs } from '@/data/projects';

function projectNote(project) {
    if (project.type === 'Freelance') return 'Freelance';
    if (project.client) return 'Client project';
    return 'FewTone';
}

function ProjectCard({ project, index }) {
    const hasLink = project.link && !project.hideLink;
    return (
        <Reveal
            as="li"
            id={slugify(project.title)}
            delay={(index % 2) * 60}
            className="a-tile corner-continuous flex scroll-mt-[72px] flex-col overflow-hidden bg-(--a-tile)"
        >
            <div className="relative aspect-[16/10] w-full">
                <Image src={project.image} alt={project.alt} fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col p-7 md:p-10">
                <p className="a-caption font-semibold text-(--a-text-2)">
                    {project.category} · {projectNote(project)}
                </p>
                <h2 className="a-card-title mt-1">{project.title}</h2>
                <p className="a-body mt-3 text-(--a-text-2)">{project.description}</p>
                <p className="a-caption mt-4 text-(--a-text-2)">{project.techStack.join(' · ')}</p>
                {hasLink && (
                    <div className="mt-auto pt-6">
                        <ExternalLink href={project.link} className="a-body">
                            Visit {project.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                        </ExternalLink>
                    </div>
                )}
            </div>
        </Reveal>
    );
}

// The filter is an Apple segmented control; its white thumb slides to the chosen segment.
export default function WorkBrowser() {
    const [active, setActive] = useState('All');
    const shown = active === 'All' ? projects : projects.filter((project) => project.type === active);

    return (
        <>
            <div className="a-segmented ml-[10px] md:ml-0" role="group" aria-label="Filter projects">
                {projectTabs.map((tab) => (
                    <button key={tab} type="button" className="a-segment" aria-pressed={active === tab} onClick={() => setActive(tab)}>
                        {active === tab && (
                            <motion.span layoutId="apple-segment-thumb" className="a-segment-thumb" transition={{ type: 'spring', bounce: 0, duration: 0.35 }} />
                        )}
                        <span className="relative">{tab}</span>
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
