import Image from 'next/image';
import Link from 'next/link';
import { asset } from './content';

// Small pieces shared by the project, specs, compare, work and about pages.

// An empty spec: a dash on screen, and "None" for screen readers, which skip a lone dash.
export function Empty() {
    return (
        <>
            <span aria-hidden="true">—</span>
            <span className="sr-only">None</span>
        </>
    );
}

// A project's picture on its own background colour (projects.js `color`), so its edges vanish
// into the tile. `decorative` drops the alt text where the project's name is already next to it,
// as in a link, so screen readers don't hear the project twice.
export function ProjectPicture({ project, sizes, priority = false, decorative = false, className = '' }) {
    return (
        <div data-on={project.onColor} style={{ '--t-bg': project.color }} className={`relative aspect-[16/10] w-full ${className}`}>
            <Image
                src={asset(project.image)}
                alt={decorative ? '' : project.alt}
                fill
                sizes={sizes}
                priority={priority}
                className="object-cover"
            />
        </div>
    );
}

// A list inside a spec, one entry per line; a dash when there is nothing.
export function SpecList({ items }) {
    if (!items || items.length === 0) return <Empty />;
    return (
        <ul className="flex flex-col gap-1">
            {items.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    );
}

// Apple's tech-specs layout: a label on the left, the details on the right, hairlines between.
// `large` gives the labels the size of apple.com's Tech Specs page.
export function Specs({ rows, large = false }) {
    return (
        <dl className="border-t border-(--a-sep)">
            {rows.map((row) => (
                <div
                    key={row.label}
                    className={`grid border-b border-(--a-sep) md:grid-cols-[240px_1fr] md:gap-10 ${large ? 'gap-3 py-8 md:py-10' : 'gap-1 py-5'}`}
                >
                    <dt className={large ? 'a-card-title' : 'a-body font-semibold'}>{row.label}</dt>
                    <dd className={large ? 'a-body' : 'a-body text-(--a-text-2)'}>{row.detail}</dd>
                </div>
            ))}
        </dl>
    );
}

function Chevron() {
    return (
        <svg width="6" height="10" viewBox="0 0 6 10" fill="none" aria-hidden="true" className="mx-2 inline-block">
            <path d="M1 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// apple.com's breadcrumb, at the foot of a page: where this page sits in the site.
export function Breadcrumb({ trail }) {
    return (
        <nav aria-label="Breadcrumb" className="a-small mx-auto max-w-[980px] px-[22px] py-5 text-(--a-text-2)">
            <ol className="flex flex-wrap items-center">
                {trail.map((item, index) => {
                    const last = index === trail.length - 1;
                    return (
                        <li key={item.title} className="flex items-center">
                            {index > 0 && <Chevron />}
                            {last ? (
                                <span aria-current="page" className="text-(--a-text)">{item.title}</span>
                            ) : (
                                <Link href={item.href} className="hover:text-(--a-text) hover:underline">{item.title}</Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
