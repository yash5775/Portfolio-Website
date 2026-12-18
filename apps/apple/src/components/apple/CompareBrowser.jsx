'use client';

import { useState } from 'react';
import { featuredProjects, getProject, projects } from '@portfolio/shared/projects';
import { ProjectPicture } from './bits';
import { MoreLink } from './links';
import { projectHref } from './content';
import { compareRows } from './compare';

// The rows above the specs: picker, picture, name, tagline, link.
const HEAD_ROWS = 5;

function SelectChevron() {
    return (
        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true" className="a-select-chevron">
            <path d="M1 1.5 6 6.5l5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// apple.com's compare page: a picker above each column, then the same specs in the same rows.
// Three columns from 1024px, two below (the third column and its picker are hidden there).
export default function CompareBrowser() {
    const [chosen, setChosen] = useState(() => featuredProjects.slice(0, 3).map((project) => project.slug));

    const choose = (column, slug) => {
        setChosen((current) => current.map((value, index) => (index === column ? slug : value)));
    };

    return (
        <div className="a-compare a-compare-fixed" style={{ '--rows': HEAD_ROWS + compareRows.length }}>
            {chosen.map((slug, column) => {
                const project = getProject(slug);
                const selectId = `compare-project-${column + 1}`;
                return (
                    <section
                        key={column}
                        aria-label={`Column ${column + 1}: ${project.title}`}
                        data-wide-only={column === 2 ? '' : undefined}
                        className="a-compare-col"
                    >
                        <div className="pb-8">
                            <label htmlFor={selectId} className="sr-only">
                                Project in column {column + 1}
                            </label>
                            <div className="relative">
                                <select id={selectId} value={slug} onChange={(event) => choose(column, event.target.value)} className="a-select">
                                    {projects.map((option) => (
                                        <option key={option.slug} value={option.slug}>
                                            {option.title}
                                        </option>
                                    ))}
                                </select>
                                <SelectChevron />
                            </div>
                        </div>
                        <div className="a-tile-sm corner-continuous overflow-hidden">
                            <ProjectPicture project={project} decorative sizes="(max-width: 1024px) 50vw, 360px" />
                        </div>
                        <div className="pt-6">
                            <p className="a-caption text-(--a-text-2)">{project.category}</p>
                            <h2 className="a-card-title mt-1">{project.title}</h2>
                        </div>
                        <p className="a-body pt-2 text-(--a-text-2)">{project.tagline}</p>
                        <div className="pb-8 pt-4">
                            <MoreLink href={projectHref(project)} className="a-body">
                                Learn more<span className="sr-only"> about {project.title}</span>
                            </MoreLink>
                        </div>
                        {compareRows.map((row) => (
                            <div key={row.label} className="a-compare-cell">
                                <p className="a-caption text-(--a-text-2)">{row.label}</p>
                                <div className="a-body mt-1 break-words">{row.render(project)}</div>
                            </div>
                        ))}
                    </section>
                );
            })}
        </div>
    );
}
