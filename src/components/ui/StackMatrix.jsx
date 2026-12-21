'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useInView } from 'framer-motion';

// The Stack page's table: every tool that shipped in a project here (rows) against every project
// (columns). A dot where the project uses the tool, and a line joining a tool's dots, so
// how widely each one is used shows at a glance. Each group draws its lines and dots in, left to
// right, when it scrolls into view. Pointing at a project (or tabbing to its link) highlights its
// column and fades the tools it doesn't use. Styles in app/motion/stack/stack.css.
//
// `glyphs` are the tools' logos, drawn on the server (ToolGlyph), keyed by tool name.

const LABEL = 'font-mono text-[11px] md:text-xs uppercase tracking-widest';

function Group({ group, projects, glyphs, col, setCol }) {
    const ref = useRef(null);
    const drawn = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });

    return (
        <tbody ref={ref} data-drawn={drawn || undefined}>
            <tr>
                <th scope="colgroup" colSpan={projects.length + 2} className="pt-14 md:pt-20 pb-4 text-left font-normal">
                    <span className="text-2xl md:text-4xl font-bold tracking-tight text-ink">{group.label}</span>
                    <span className={`${LABEL} ml-3 text-ink/60`}>{String(group.items.length).padStart(2, '0')}</span>
                </th>
            </tr>
            {group.items.map((item, row) => {
                const used = projects.map((project) => item.projects.includes(project.slug));
                const first = used.indexOf(true);
                const last = used.lastIndexOf(true);
                const count = item.projects.length;
                const dim = col !== null && !used[col];
                return (
                    <tr key={item.name} className="mx-row" data-dim={dim || undefined}>
                        <th scope="row" className="mx-name border-t border-ink/10 py-3 md:py-4 pr-3 text-left font-normal">
                            <span className="mx-fade flex items-center gap-3 md:gap-4">
                                <span className="hidden sm:grid size-10 shrink-0 place-items-center rounded-xl bg-chip text-ink">{glyphs[item.name]}</span>
                                <span className="min-w-0">
                                    <span className="block text-[15px] md:text-xl font-semibold leading-tight text-ink">{item.name}</span>
                                    {item.detail && <span className="hidden md:block mt-1 text-sm text-ink/60">{item.detail}</span>}
                                </span>
                            </span>
                        </th>
                        {used.map((isUsed, j) => (
                            <td
                                key={projects[j].slug}
                                className="mx-cell border-t border-ink/10"
                                data-active={col === j || undefined}
                                data-faded={(col !== null && col !== j) || undefined}
                                onMouseEnter={() => setCol(j)}
                                // Left to right along the row, each row a little after the one above.
                                style={{ '--d': `${Math.min(row, 6) * 50 + j * 45}ms` }}
                            >
                                {/* Fading this layer, not the cell, keeps the row's dividing line. */}
                                <span className="mx-fade mx-mark" aria-hidden="true">
                                    {j > first && j <= last && <span className="mx-trk mx-trk-l" />}
                                    {j >= first && j < last && <span className="mx-trk mx-trk-r" />}
                                    <span className={isUsed ? 'mx-dot' : 'mx-tick'} />
                                </span>
                                <span className="sr-only">{isUsed ? 'Used' : 'Not used'}</span>
                            </td>
                        ))}
                        <td className="hidden md:table-cell border-t border-ink/10 pl-4 text-right font-mono text-sm text-ink/60 tabular-nums">
                            {count}/{projects.length}
                        </td>
                    </tr>
                );
            })}
        </tbody>
    );
}

export default function StackMatrix({ groups, projects, glyphs }) {
    const [col, setCol] = useState(null);

    return (
        <table className="stack-matrix w-full table-fixed border-separate border-spacing-0" onMouseLeave={() => setCol(null)}>
            <caption className="sr-only">
                The tools each project on this site was built with: one row per tool, one column per project.
            </caption>
            <colgroup>
                <col className="w-[38%] md:w-[30%]" />
                {projects.map((project) => (
                    <col key={project.slug} />
                ))}
                <col className="w-0 md:w-20" />
            </colgroup>
            <thead>
                <tr>
                    <th scope="col" className="mx-head pb-4 text-left align-bottom font-normal">
                        <span className={`${LABEL} text-ink/60`}>Tool</span>
                    </th>
                    {projects.map((project, j) => (
                        <th
                            key={project.slug}
                            scope="col"
                            className="mx-head px-0.5 md:px-1.5 pb-4 align-bottom font-normal"
                            data-active={col === j || undefined}
                            onMouseEnter={() => setCol(j)}
                        >
                            <Link
                                href={project.href}
                                onFocus={() => setCol(j)}
                                onBlur={() => setCol(null)}
                                className="group flex flex-col items-center gap-3 text-ink/70 hover:text-ink focus-visible:text-ink transition-colors"
                            >
                                <span className="relative hidden md:block w-full max-w-[112px] aspect-[16/10] overflow-hidden rounded-lg border border-ink/10 bg-raised">
                                    <Image
                                        src={project.image}
                                        alt=""
                                        fill
                                        sizes="112px"
                                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                                    />
                                </span>
                                <span className={`${LABEL} whitespace-nowrap [writing-mode:vertical-rl] rotate-180 md:[writing-mode:horizontal-tb] md:rotate-0`}>
                                    {project.short}
                                </span>
                            </Link>
                        </th>
                    ))}
                    {/* No visible label: the site's menu button sits over this corner, and "5/7" says it. */}
                    <th scope="col" className="mx-head hidden md:table-cell pb-4 pl-4 text-right align-bottom font-normal">
                        <span className="sr-only">Used on</span>
                    </th>
                </tr>
            </thead>
            {groups.map((group) => (
                <Group key={group.id} group={group} projects={projects} glyphs={glyphs} col={col} setCol={setCol} />
            ))}
        </table>
    );
}
