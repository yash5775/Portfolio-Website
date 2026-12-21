'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import MaskedText from '@/components/bits/MaskedText';
import { displayLink, featuredProjects, figuresAsOf, getProject, liveLink, projects, stackLayers } from '@/data/projects';
import { projectPath } from '@/lib/site';

// The Compare page: pick a project for each column and read them side by side. Every value comes
// from src/data/projects.js.
//
// Layout: two projects below 1024px (the third column is hidden), three from 1024px, where the
// row labels move into a column of their own. The table (header, rows, the bar at the bottom)
// shares one grid, so everything lines up. A row that none of the projects on screen has
// anything for is left out, and tech that more than one of them uses is highlighted.

const PAGE = 'px-4 md:px-12 lg:px-20 max-w-[1600px] mx-auto';
const LABEL = 'font-mono text-xs uppercase tracking-widest';
const GRID = 'grid grid-cols-2 lg:grid-cols-[minmax(0,180px)_repeat(3,minmax(0,1fr))] gap-x-4 md:gap-x-8';
const EASE = [0.16, 1, 0.3, 1];
const FIGURES_SHOWN = 3;

const cx = (...classes) => classes.filter(Boolean).join(' ');

// The third column shows from 1024px only.
const columnClass = (column) => (column === 2 ? 'hidden lg:block' : '');

// Below 1024px only the first two projects are on screen; from 1024px, all three.
const onScreen = (flags) => ({ narrow: flags[0] && flags[1], wide: flags.filter(Boolean).length >= 2 });

// "Supabase (PostgreSQL, Auth)" and "Supabase (PostgreSQL, RLS)" are the same tool.
const normalise = (name) => name.replace(/\s*\(.*\)\s*/, '').trim().toLowerCase();
const techOf = (project) => new Set(stackLayers.flatMap((layer) => project.stack[layer.key] ?? []).map(normalise));

function sharedTech(chosen) {
    const sets = chosen.map(techOf);
    const all = new Set(sets.flatMap((set) => [...set]));
    const shared = { narrow: new Set(), wide: new Set() };
    for (const name of all) {
        const flags = sets.map((set) => set.has(name));
        const { narrow, wide } = onScreen(flags);
        if (narrow) shared.narrow.add(name);
        if (wide) shared.wide.add(name);
    }
    return shared;
}

// Shows `narrow` content below 1024px and `wide` content from 1024px.
function ByWidth({ narrow, wide }) {
    if (narrow === wide) return narrow;
    return (
        <>
            <span className="lg:hidden">{narrow}</span>
            <span className="max-lg:hidden">{wide}</span>
        </>
    );
}

function Empty() {
    return (
        <>
            <span aria-hidden="true" className="text-ink/40">—</span>
            <span className="sr-only">None</span>
        </>
    );
}

// A tech chip. Lime, with a dot, where another project on screen uses the same tool.
function Chip({ children, shared = { narrow: false, wide: false } }) {
    const any = shared.narrow || shared.wide;
    const sharedClasses = cx(
        shared.narrow && 'max-lg:border-accent/50 max-lg:bg-accent/15 max-lg:text-ink',
        shared.wide && 'lg:border-accent/50 lg:bg-accent/15 lg:text-ink'
    );
    // The dot and the screen-reader note, only at the widths where the tool is shared.
    const onlyWhereShared = cx(!shared.narrow && 'max-lg:hidden', !shared.wide && 'lg:hidden');
    return (
        <span className={cx('inline-flex max-w-full items-center gap-1.5 rounded-full border border-ink/10 bg-ink/5 px-3 py-1 text-sm text-ink/80 transition-colors duration-300', sharedClasses)}>
            {any && <span aria-hidden="true" className={cx('h-1.5 w-1.5 flex-none rounded-full bg-accent', onlyWhereShared)} />}
            {children}
            {any && <span className={cx('sr-only', onlyWhereShared)}> (shared)</span>}
        </span>
    );
}

// "Supabase (PostgreSQL, RLS)" becomes a "Supabase" chip with "PostgreSQL, RLS" beside it, on a
// line of its own, so a chip stays on one line. Only a chip longer than its whole column (as
// "Deno Edge Functions" is on a 320px phone) wraps, inside its pill, instead of running past the
// column and the edge of the screen.
function Chips({ items, shared }) {
    return (
        <ul className="flex flex-wrap gap-1.5">
            {items.map((item) => {
                const [, tool = item, detail] = item.match(/^(.*?)\s*\((.*)\)\s*$/) ?? [];
                const name = normalise(item);
                return (
                    <li key={item} className={detail ? 'flex w-full flex-wrap items-center gap-x-2 gap-y-1' : 'flex max-w-full'}>
                        <Chip shared={shared && { narrow: shared.narrow.has(name), wide: shared.wide.has(name) }}>{tool}</Chip>
                        {detail && <span className="text-sm leading-snug text-ink/60">{detail}</span>}
                    </li>
                );
            })}
        </ul>
    );
}

// A column's content fades up when its project changes (not on the first load).
function Swap({ id, animate, delay = 0, className, children }) {
    return (
        <motion.div
            key={id}
            className={className}
            initial={animate ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE, delay }}
        >
            {children}
        </motion.div>
    );
}

// The rows, in groups. `has` says whether a project has anything for the row.
const figuresRow = {
    label: 'Key figures',
    note: `As of ${figuresAsOf}`,
    has: (project) => project.metrics.length > 0,
    render: (project) => (
        <ul className="flex flex-col gap-5">
            {project.metrics.slice(0, FIGURES_SHOWN).map((metric) => (
                <li key={metric.label}>
                    <span className="block text-4xl md:text-5xl font-bold leading-none tracking-tight text-accent">{metric.value}</span>
                    <span className="mt-2 block text-sm md:text-base leading-snug text-ink/60">{metric.label}</span>
                </li>
            ))}
        </ul>
    ),
};

const glanceRows = [
    { label: 'Platforms', has: (project) => project.platforms.length > 0, render: (project) => <Chips items={project.platforms} /> },
    { label: 'Role', has: (project) => Boolean(project.role), render: (project) => <p className="text-lg leading-snug text-ink">{project.role}</p> },
    { label: 'Built for', has: (project) => Boolean(project.org), render: (project) => <p className="text-lg leading-snug text-ink">{project.org}</p> },
];

const stackRows = stackLayers.map((layer) => ({
    label: layer.label,
    has: (project) => (project.stack[layer.key] ?? []).length > 0,
    render: (project, shared) => <Chips items={project.stack[layer.key]} shared={shared} />,
}));

const linksRow = {
    label: 'Read more',
    has: () => true,
    render: (project) => {
        const live = liveLink(project);
        return (
            <div className="flex flex-col items-start gap-4">
                <Link
                    href={projectPath(project)}
                    className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 md:px-6 md:py-3 font-medium text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-page"
                >
                    Case study<span className="sr-only">: {project.title}</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                {live && (
                    <a href={live} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 break-all text-base text-ink/70 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink hover:decoration-accent">
                        {displayLink(live)}
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4 flex-none transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                )}
            </div>
        );
    },
};

// A group of rows: a table to screen readers, with the projects as its column headers.
function Group({ id, heading, accent, label, aside, rows, chosen, shared, animated, firstRow }) {
    const headingId = `compare-${id}`;
    return (
        <section aria-labelledby={heading ? headingId : undefined} aria-label={heading ? undefined : label}>
            {heading && (
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pt-20 pb-8 md:pt-32 md:pb-10">
                    <MaskedText
                        as="h2"
                        className="text-4xl md:text-6xl font-bold leading-[0.95] tracking-tight text-ink"
                        specialWords={[accent]}
                        specialClass="font-serif italic font-light text-accent"
                    >
                        {heading}
                    </MaskedText>
                    {aside}
                </div>
            )}
            <div role="table" aria-labelledby={heading ? headingId : undefined} aria-label={heading ? undefined : label}>
                <div role="row" className="sr-only">
                    <span role="columnheader">Detail</span>
                    {chosen.map((project, column) => (
                        <span key={column} role="columnheader" className={column === 2 ? 'max-lg:hidden' : undefined}>
                            {project.title}
                        </span>
                    ))}
                </div>
                {rows.map((row, index) => {
                    // Left out where no project on screen has anything for it: neither of the
                    // first two below 1024px, none of the three from 1024px.
                    const has = chosen.map((project) => row.has(project));
                    const hidden = cx(!has[0] && !has[1] && 'max-lg:hidden', !has.some(Boolean) && 'lg:hidden');
                    return (
                        <div key={row.label} role="row" className={cx(GRID, 'border-t border-ink/10 py-6 md:py-8', hidden)}>
                            <div role="rowheader" className="col-span-2 mb-4 lg:col-span-1 lg:mb-0 lg:pt-1">
                                <span className={cx(LABEL, 'block text-ink/60')}>{row.label}</span>
                                {row.note && <span className={cx(LABEL, 'mt-2 block text-[10px] text-ink/60')}>{row.note}</span>}
                            </div>
                            {chosen.map((project, column) => (
                                <div key={column} role="cell" className={cx('min-w-0', columnClass(column))}>
                                    <Swap id={project.slug} animate={animated[column]} delay={(firstRow + index) * 0.03}>
                                        {has[column] ? row.render(project, shared) : <Empty />}
                                    </Swap>
                                </div>
                            ))}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

// The project's picker: a native select, so it works with any input, with the project's colour
// as a dot.
function Picker({ column, project, onChoose }) {
    const id = `compare-project-${column + 1}`;
    return (
        <div className="relative mb-4">
            <label htmlFor={id} className="sr-only">Project in column {column + 1}</label>
            <span
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full ring-1 ring-ink/25 transition-colors duration-300 md:left-4 md:h-3 md:w-3"
                style={{ backgroundColor: project.color }}
            />
            <select
                id={id}
                value={project.slug}
                onChange={(event) => onChoose(column, event.target.value)}
                className="w-full cursor-pointer appearance-none truncate rounded-full border border-ink/15 bg-ink/5 py-3 pl-8 pr-8 text-base font-medium text-ink transition-colors hover:border-ink/30 md:pl-10 md:pr-11 md:text-lg"
            >
                {projects.map((option) => (
                    <option key={option.slug} value={option.slug}>{option.title}</option>
                ))}
            </select>
            <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/60 md:right-4 md:h-5 md:w-5" />
        </div>
    );
}

// Names the columns at the foot of the window once their pictures have scrolled away, until the
// table ends. Decorative: screen readers get the names from each table's column headers.
function Dock({ chosen, show }) {
    return (
        <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-3 z-40 md:bottom-6"
            initial={false}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.4, ease: EASE }}
        >
            <div className={PAGE}>
                <div className={cx(GRID, '-mx-3 rounded-2xl border border-ink/10 bg-page/90 px-3 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-md md:-mx-5 md:rounded-3xl md:px-5')}>
                    <p className={cx(LABEL, 'hidden items-center text-ink/60 lg:flex')}>Comparing</p>
                    {chosen.map((project, column) => (
                        <div key={column} className={cx('min-w-0 items-center gap-3', column === 2 ? 'hidden lg:flex' : 'flex')}>
                            <span className="relative hidden h-9 w-14 flex-none overflow-hidden rounded-lg sm:block" style={{ backgroundColor: project.color }}>
                                <Image src={project.image} alt="" fill sizes="56px" className="object-cover" />
                            </span>
                            <span className="truncate text-sm font-semibold text-ink md:text-base">{project.title}</span>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

export default function CompareProjects() {
    const [slugs, setSlugs] = useState(() => featuredProjects.slice(0, 3).map((project) => project.slug));
    // Columns the visitor has changed; only those animate.
    const [animated, setAnimated] = useState([false, false, false]);
    const [showDock, setShowDock] = useState(false);
    const headRef = useRef(null);
    const rowsRef = useRef(null);

    const chosen = slugs.map(getProject);
    const shared = sharedTech(chosen);

    // Choosing a project that is already in another column swaps the two columns.
    const choose = (column, slug) => {
        const other = slugs.indexOf(slug);
        setSlugs((current) =>
            current.map((value, index) => {
                if (index === column) return slug;
                if (index === other) return current[column];
                return value;
            })
        );
        setAnimated((current) => current.map((value, index) => value || index === column || index === other));
    };

    // The dock shows once the pictures and names have scrolled off the top, and hides again as
    // the table's end passes the middle of the window.
    useEffect(() => {
        let headPassed = false;
        let rowsInView = false;
        const update = () => setShowDock(headPassed && rowsInView);
        const headObserver = new IntersectionObserver(([entry]) => {
            headPassed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
            update();
        });
        const rowsObserver = new IntersectionObserver(
            ([entry]) => {
                rowsInView = entry.isIntersecting;
                update();
            },
            { rootMargin: '-50% 0px 0px 0px' }
        );
        headObserver.observe(headRef.current);
        rowsObserver.observe(rowsRef.current);
        return () => {
            headObserver.disconnect();
            rowsObserver.disconnect();
        };
    }, []);

    const sharedCount = { narrow: shared.narrow.size, wide: shared.wide.size };
    const shareText = (count) => (count === 0 ? 'No tools in common' : `These projects share ${count} ${count === 1 ? 'tool' : 'tools'}`);

    const groups = [
        { id: 'figures', label: 'Key figures', rows: [figuresRow] },
        { id: 'glance', heading: 'At a glance.', accent: 'glance.', rows: glanceRows },
        {
            id: 'stack',
            heading: 'The stack.',
            accent: 'stack.',
            rows: stackRows,
            aside: (
                <p className="flex flex-wrap items-center gap-3 text-base text-ink/60">
                    <span aria-hidden="true" className="inline-flex items-center gap-1.5 rounded-full border border-accent/50 bg-accent/15 px-3 py-1 text-sm text-ink">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        Shared
                    </span>
                    <ByWidth narrow={shareText(sharedCount.narrow)} wide={shareText(sharedCount.wide)} />
                </p>
            ),
        },
        { id: 'links', label: 'Read more', rows: [linksRow] },
    ];

    let firstRow = 0;

    return (
        <>
            {/* Pickers, pictures and names */}
            <div ref={headRef} className={GRID}>
                <p className={cx(LABEL, 'hidden pt-4 text-ink/60 lg:block')}>Projects</p>
                {chosen.map((project, column) => (
                    <div key={column} className={cx('min-w-0', columnClass(column))}>
                        <Picker column={column} project={project} onChoose={choose} />
                        <Link
                            href={projectPath(project)}
                            tabIndex={-1}
                            aria-hidden="true"
                            className="group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-ink/10 transition-colors duration-500 md:rounded-3xl"
                            style={{ backgroundColor: project.color }}
                        >
                            <motion.div
                                key={project.slug}
                                className="absolute inset-0"
                                initial={animated[column] ? { opacity: 0, scale: 1.04 } : false}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, ease: EASE }}
                            >
                                <Image
                                    src={project.image}
                                    alt=""
                                    fill
                                    sizes="(max-width: 1024px) 50vw, 30vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </motion.div>
                        </Link>
                        <Swap id={project.slug} animate={animated[column]} className="pt-6 pb-10 md:pb-14">
                            <p className={cx(LABEL, 'text-accent')}>{project.category}</p>
                            <h2 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-ink md:text-4xl">
                                <Link href={projectPath(project)} className="transition-colors duration-300 hover:text-accent">{project.title}</Link>
                            </h2>
                            <p className="mt-3 text-base leading-relaxed text-ink/60 md:text-lg">{project.tagline}</p>
                        </Swap>
                    </div>
                ))}
            </div>

            {/* The rows */}
            <div ref={rowsRef} className="border-b border-ink/10">
                {groups.map((group) => {
                    const start = firstRow;
                    firstRow += group.rows.length;
                    return <Group key={group.id} {...group} chosen={chosen} shared={shared} animated={animated} firstRow={start} />;
                })}
            </div>

            <Dock chosen={chosen} show={showDock} />
        </>
    );
}
