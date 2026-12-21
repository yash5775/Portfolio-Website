'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { MoreLink } from './links';

// The Stack page's explorer. Every tool sits in its group like an app on a Home Screen.
// Choose a project and the tools it runs on stay lit, each with a check; the rest fade.
// Choose a tool instead and the projects that use it are marked in the row of projects.
// A line under the projects says the same in words, with links, and is read out by screen
// readers. Escape, or "All tools", clears the choice. Styles in app/minimal/stack/stack.css.
//
// The projects and that line stay under the nav while the tools scroll past (a translucent bar,
// like a product page's local nav), so what a choice did is in view wherever the tool was.
//
// `glyphs` are the tools' logos, drawn on the server (ToolGlyph), keyed by tool name.

function listOf(links) {
    return links.flatMap((link, i) => {
        if (i === 0) return [link];
        const joiner = i === links.length - 1 ? ' and ' : ', ';
        return [joiner, link];
    });
}

function Caption({ selection, projects, tools, total }) {
    if (selection?.kind === 'project') {
        const project = projects.find((p) => p.slug === selection.slug);
        const count = tools.filter((tool) => tool.projects.includes(project.slug)).length;
        return (
            <>
                <span className="block font-semibold text-(--a-text)">
                    {project.title} runs on {count} of the {total}.
                </span>
                <MoreLink href={project.specs}>Tech specs for {project.short}</MoreLink>
            </>
        );
    }
    if (selection?.kind === 'tool') {
        const tool = tools.find((t) => t.name === selection.name);
        const usedOn = projects.filter((p) => tool.projects.includes(p.slug));
        return (
            <>
                <span className="block font-semibold text-(--a-text)">
                    {tool.name}
                    {tool.detail && <span className="font-normal text-(--a-text-2)"> · {tool.detail}</span>}
                </span>
                {usedOn.length > 0 ? (
                    <span>
                        Used on{' '}
                        {listOf(usedOn.map((p) => (
                            <Link key={p.slug} href={p.href} className="a-link">{p.short}</Link>
                        )))}
                        .
                    </span>
                ) : (
                    <span>On my resume, not yet in a project on this site.</span>
                )}
            </>
        );
    }
    return (
        <>
            <span className="block font-semibold text-(--a-text)">{total} tools across five layers.</span>
            <span>Choose a project to light up what it runs on, or a tool to see where I used it.</span>
        </>
    );
}

function Check() {
    return (
        <svg viewBox="0 0 20 20" aria-hidden="true" className="stx-check">
            <circle cx="10" cy="10" r="10" className="stx-check-disc" />
            <path d="M5.8 10.4l2.7 2.7 5.7-6" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stx-check-mark" />
        </svg>
    );
}

export default function StackExplorer({ groups, projects, glyphs }) {
    const [selection, setSelection] = useState(null);
    const [stuck, setStuck] = useState(false);
    const sentinel = useRef(null);

    // The bar draws its bottom line only while it is stuck under the nav (48px tall).
    useEffect(() => {
        const el = sentinel.current;
        if (!el || typeof IntersectionObserver === 'undefined') return;
        const io = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.top < 48), {
            rootMargin: '-48px 0px 0px 0px',
        });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    const tools = groups.flatMap((group) => group.items);
    const total = tools.length;

    const project = selection?.kind === 'project' ? projects.find((p) => p.slug === selection.slug) : null;
    const tool = selection?.kind === 'tool' ? tools.find((t) => t.name === selection.name) : null;

    const toggle = (next) =>
        setSelection((current) =>
            current?.kind === next.kind && (current.slug ?? current.name) === (next.slug ?? next.name) ? null : next,
        );

    // How a tool looks: lit (used by the chosen project, or the chosen tool), faded, or plain.
    const toolState = (item) => {
        if (project) return item.projects.includes(project.slug) ? 'on' : 'off';
        if (tool) return item.name === tool.name ? 'chosen' : 'off';
        return undefined;
    };

    return (
        <div
            className="stx"
            onKeyDown={(event) => {
                if (event.key === 'Escape' && selection) setSelection(null);
            }}
        >
            <div ref={sentinel} aria-hidden="true" />
            <div className="stx-bar" data-stuck={stuck || undefined}>
                <div className="stx-bar-inner">
                    <div className="stx-chips" role="group" aria-label="Show the tools a project runs on">
                        <button type="button" className="stx-chip" aria-pressed={!selection} onClick={() => setSelection(null)}>
                            All tools
                        </button>
                        {projects.map((p) => {
                            const uses = tool ? tool.projects.includes(p.slug) : undefined;
                            return (
                                <button
                                    key={p.slug}
                                    type="button"
                                    className="stx-chip"
                                    aria-pressed={project?.slug === p.slug}
                                    data-uses={uses === undefined ? undefined : String(uses)}
                                    onClick={() => toggle({ kind: 'project', slug: p.slug })}
                                >
                                    <span className="stx-chip-dot" aria-hidden="true" />
                                    {p.short}
                                    {uses && <span className="sr-only">, uses {tool.name}</span>}
                                </button>
                            );
                        })}
                    </div>

                    <p className="stx-caption" aria-live="polite">
                        <Caption selection={selection} projects={projects} tools={tools} total={total} />
                    </p>
                </div>
            </div>

            <div className="stx-panel-wrap">
                <div className="stx-panel a-tile corner-continuous">
                    {groups.map((group) => {
                        const lit = project ? group.items.filter((item) => item.projects.includes(project.slug)).length : null;
                        return (
                            <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="stx-group">
                                <div className="stx-group-head">
                                    <h3 id={`${group.id}-heading`} className="a-eyebrow">{group.label}</h3>
                                    <p className="a-caption mt-1 text-(--a-text-2)">
                                        {lit === null ? `${group.items.length} tools` : `${lit} of ${group.items.length} in ${project.short}`}
                                    </p>
                                </div>
                                <ul className="stx-tools">
                                    {group.items.map((item) => {
                                        const state = toolState(item);
                                        const count = item.projects.length;
                                        return (
                                            <li key={item.name}>
                                                <button
                                                    type="button"
                                                    className="stx-tool"
                                                    data-state={state}
                                                    aria-pressed={tool?.name === item.name}
                                                    onClick={() => toggle({ kind: 'tool', name: item.name })}
                                                >
                                                    <span className="stx-icon-wrap">
                                                        <span className="stx-icon corner-continuous">{glyphs[item.name]}</span>
                                                        <Check />
                                                    </span>
                                                    <span className="stx-name">{item.name}</span>
                                                    <span className="stx-count">
                                                        {count > 0 ? `${count} ${count === 1 ? 'project' : 'projects'}` : 'Toolkit'}
                                                    </span>
                                                    {project && (
                                                        <span className="sr-only">
                                                            {state === 'on' ? `, used on ${project.short}` : `, not used on ${project.short}`}
                                                        </span>
                                                    )}
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </section>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
