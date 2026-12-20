'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { displayLink, featuredProjects, getProject, liveLink, projects, stackLayers } from '@/data/projects';
import { projectPath } from '@/lib/site';

// The Compare page: pick a project for each column and read them side by side. Every value comes
// from src/data/projects.js. Two columns on phones and tablets, three from 1024px.
// Each column is a subgrid spanning every row, so a row lines up across the columns whatever
// the length of its values.

const LABEL = 'font-mono text-xs uppercase tracking-widest';
const CHIP = 'px-3 py-1 rounded-full border border-ink/10 bg-ink/5 text-sm text-ink/80';

function Empty() {
    return (
        <>
            <span aria-hidden="true" className="text-ink/40">—</span>
            <span className="sr-only">None</span>
        </>
    );
}

function Chips({ items }) {
    if (!items || items.length === 0) return <Empty />;
    return (
        <ul className="flex flex-wrap gap-1.5">
            {items.map((item) => (
                <li key={item} className={CHIP}>{item}</li>
            ))}
        </ul>
    );
}

const rows = [
    { label: 'Platforms', render: (project) => <Chips items={project.platforms} /> },
    { label: 'Role', render: (project) => <p className="text-lg text-ink">{project.role}</p> },
    { label: 'Built for', render: (project) => <p className="text-lg text-ink">{project.org}</p> },
    ...stackLayers.map((layer) => ({ label: layer.label, render: (project) => <Chips items={project.stack[layer.key]} /> })),
    {
        label: 'Key figure',
        render: (project) => {
            const metric = project.metrics[0];
            if (!metric) return <Empty />;
            return (
                <p>
                    <span className="block text-4xl md:text-5xl font-bold tracking-tight text-accent">{metric.value}</span>
                    <span className="mt-1 block text-base text-ink/60">{metric.label}</span>
                </p>
            );
        },
    },
    {
        label: 'Live site',
        render: (project) => {
            const live = liveLink(project);
            if (!live) return <Empty />;
            return (
                <a href={live} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 break-all text-lg text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-accent transition-colors">
                    {displayLink(live)}
                    <ArrowUpRight aria-hidden="true" className="w-4 h-4 flex-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span className="sr-only"> (opens in a new tab)</span>
                </a>
            );
        },
    },
];

// Picker, picture, name and tagline sit above the rows.
const HEAD_ROWS = 3;

export default function CompareProjects() {
    const [chosen, setChosen] = useState(() => featuredProjects.slice(0, 3).map((project) => project.slug));

    const choose = (column, slug) => {
        setChosen((current) => current.map((value, index) => (index === column ? slug : value)));
    };

    return (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 md:gap-x-8">
            {chosen.map((slug, column) => {
                const project = getProject(slug);
                const selectId = `compare-${column + 1}`;
                return (
                    <section
                        key={column}
                        aria-label={`Column ${column + 1}: ${project.title}`}
                        className={`${column === 2 ? 'hidden lg:grid' : 'grid'} grid-rows-subgrid min-w-0`}
                        style={{ gridRow: `span ${HEAD_ROWS + rows.length}` }}
                    >
                        {/* Picker */}
                        <div className="pb-6">
                            <label htmlFor={selectId} className={`${LABEL} block text-ink/60 mb-3`}>
                                Project {column + 1}
                            </label>
                            <div className="relative">
                                <select
                                    id={selectId}
                                    value={slug}
                                    onChange={(event) => choose(column, event.target.value)}
                                    className="w-full appearance-none truncate rounded-full border border-ink/15 bg-ink/5 py-3 pl-5 pr-11 text-base md:text-lg font-medium text-ink hover:border-ink/30 transition-colors cursor-pointer"
                                >
                                    {projects.map((option) => (
                                        <option key={option.slug} value={option.slug}>{option.title}</option>
                                    ))}
                                </select>
                                <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 w-5 h-5 -translate-y-1/2 text-ink/60" />
                            </div>
                        </div>

                        {/* Picture, which fades in when the project changes */}
                        <Link
                            href={projectPath(project)}
                            tabIndex={-1}
                            aria-hidden="true"
                            className="group relative block aspect-[16/10] overflow-hidden rounded-2xl md:rounded-3xl border border-ink/10"
                            style={{ backgroundColor: project.color }}
                        >
                            <motion.div
                                key={project.slug}
                                className="absolute inset-0"
                                initial={{ opacity: 0, scale: 1.04 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <Image
                                    src={project.image}
                                    alt=""
                                    fill
                                    sizes="(max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </motion.div>
                        </Link>

                        {/* Name */}
                        <div className="pt-6 pb-10 md:pb-14">
                            <p className={`${LABEL} text-accent`}>{project.category}</p>
                            <h2 className="mt-2 text-2xl md:text-4xl font-bold leading-tight tracking-tight text-ink">
                                <Link href={projectPath(project)} className="hover:text-accent transition-colors duration-300">{project.title}</Link>
                            </h2>
                            <p className="mt-3 text-base md:text-lg text-ink/60 leading-relaxed">{project.tagline}</p>
                        </div>

                        {rows.map((row) => (
                            <div key={row.label} className="border-t border-ink/10 py-6 min-w-0">
                                <p className={`${LABEL} text-ink/60 mb-3`}>{row.label}</p>
                                {row.render(project)}
                            </div>
                        ))}
                    </section>
                );
            })}
        </div>
    );
}
