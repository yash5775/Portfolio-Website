import './stack.css';
import Image from 'next/image';
import Arrive from '@/components/minimal/Arrive';
import Reveal from '@/components/minimal/Reveal';
import StackExplorer from '@/components/minimal/StackExplorer';
import StackLayers from '@/components/minimal/StackLayers';
import ToolGlyph from '@/components/ToolGlyph';
import { Breadcrumb } from '@/components/minimal/bits';
import { MOTION_PATH, minimalPath, motionPathFor, projectHref, specsHref } from '@/components/minimal/content';
import { projects } from '@/data/projects';
import { shortName, siteStack, stackGroups, stackTools } from '@/lib/stack';

const title = 'Stack | Yash Chaniyara';
const description = 'The languages, frameworks, databases and platforms Yash Chaniyara builds with, and the projects each was used on.';
// A page's own openGraph replaces the site's share image, so name it again.
const images = [{ url: '/opengraph-image.png', alt: 'Yash Chaniyara, full-stack developer' }];

export const metadata = {
    title,
    description,
    alternates: { canonical: motionPathFor('/stack') },
    openGraph: { title, description, images, siteName: 'Yash Chaniyara', locale: 'en_US', type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images },
};

const SECTION = 'py-[100px] md:py-[140px]';
const PROJECTS = projects.length;

// The tools used on the most projects, most first; ties keep the resume's order.
const mostUsed = stackTools
    .filter((tool) => tool.projects.length >= 3)
    .sort((a, b) => b.projects.length - a.projects.length);

const version = (pkg) => siteStack.find((item) => item.pkg === pkg)?.version;

// What the explorer needs, as plain data, and each tool's logo drawn here on the server.
const explorerGroups = stackGroups.map((group) => ({
    label: group.label,
    id: group.id,
    items: group.items.map((tool) => ({
        name: tool.name,
        detail: tool.detail ?? null,
        projects: tool.projects.map((project) => project.slug),
    })),
}));
const explorerProjects = projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    short: shortName(project),
    href: projectHref(project),
    specs: specsHref(project),
}));
const glyphs = Object.fromEntries(stackTools.map((tool) => [tool.name, <ToolGlyph key={tool.name} tool={tool} className="stx-glyph" />]));

// "And this site", as the About This Mac window.
const aboutRows = [
    { label: 'Framework', value: `Next.js ${version('next')}, App Router` },
    { label: 'Interface', value: `React ${version('react')}` },
    { label: 'Styling', value: `Tailwind CSS ${version('tailwindcss')}` },
    { label: 'Animation', value: `CSS, and Framer Motion ${version('framer-motion')}` },
    { label: 'Type', value: 'SF Pro on Apple devices, Geist elsewhere' },
    { label: 'Hosting', value: 'Vercel' },
];

export default function StackPage() {
    return (
        <>
            {/* Heading, and the stack drawn as layers */}
            <section className="overflow-hidden pb-[72px] pt-[104px] md:pb-[100px] md:pt-[128px]">
                <div className="mx-auto max-w-[980px] px-[22px] text-center">
                    <Arrive>
                        <h1 className="a-hero">The stack.</h1>
                        <p className="a-subhead mx-auto mt-4 max-w-[640px] text-(--a-text-2)">
                            Everything I build with, from the database to the app stores, and the projects I used it on.
                        </p>
                    </Arrive>
                </div>
                <nav aria-label="Layers" className="mx-auto mt-10 max-w-[600px] px-[22px] md:mt-14">
                    <StackLayers groups={stackGroups} />
                </nav>
            </section>

            {/* The tools on the most projects */}
            <section aria-labelledby="most-heading" className={`bg-(--a-bg-alt) ${SECTION}`}>
                <div className="mx-auto max-w-[980px] px-[22px]">
                    <Reveal className="text-center">
                        <h2 id="most-heading" className="a-headline">The ones I reach for most.</h2>
                        <p className="a-subhead mx-auto mt-4 max-w-[640px] text-(--a-text-2)">
                            How many of the {PROJECTS} projects on this site each one shipped in.
                        </p>
                    </Reveal>
                    <Reveal as="ol" className="stm a-tile corner-continuous mt-12 md:mt-16">
                        {mostUsed.map((tool, index) => (
                            <li
                                key={tool.name}
                                className="stm-row"
                                style={{
                                    '--stm-share': `${(tool.projects.length / PROJECTS) * 100}%`,
                                    '--stm-delay': `${250 + index * 70}ms`,
                                }}
                            >
                                <ToolGlyph tool={tool} className="stm-glyph" />
                                <span className="stm-name">{tool.name}</span>
                                <span className="stm-track" aria-hidden="true">
                                    <span className="stm-fill" />
                                </span>
                                <span className="stm-figure">
                                    {tool.projects.length} of {PROJECTS}
                                </span>
                            </li>
                        ))}
                    </Reveal>
                </div>
            </section>

            {/* Every tool, and the projects it was used on */}
            <section aria-labelledby="explore-heading" className={SECTION}>
                <Reveal className="mx-auto max-w-[980px] px-[22px] text-center">
                    <h2 id="explore-heading" className="a-headline">
                        Pick a project.
                        <br />
                        See what it runs on.
                    </h2>
                </Reveal>
                <Reveal className="mt-10 md:mt-12">
                    <StackExplorer groups={explorerGroups} projects={explorerProjects} glyphs={glyphs} />
                </Reveal>
            </section>

            {/* This site */}
            <section aria-labelledby="site-heading" className={`bg-(--a-bg-alt) ${SECTION}`}>
                <Reveal className="mx-auto max-w-[760px] px-[22px] text-center">
                    <h2 id="site-heading" className="a-headline">And this site.</h2>
                    <p className="a-subhead mt-4 text-(--a-text-2)">
                        One Next.js app in two styles: Minimal, the one you’re on, and Motion.
                    </p>
                </Reveal>
                <div className="px-[22px]">
                    <Reveal className="sta-frame mx-auto mt-12 max-w-[480px] md:mt-16">
                        <div className="sta corner-continuous">
                            <div className="sta-bar" aria-hidden="true">
                                <span />
                                <span />
                                <span />
                            </div>
                            <div className="flex flex-col items-center px-6 pb-10 pt-2 text-center md:px-10 md:pb-12">
                                <Image src="/apple-icon-v3.png" alt="" width={112} height={112} className="sta-icon corner-continuous" />
                                <p className="a-title mt-6">yash.plyxs.in</p>
                                <p className="a-caption mt-1 text-(--a-text-2)">Minimal style</p>
                                <dl className="sta-specs">
                                    {aboutRows.map((row) => (
                                        <div key={row.label} className="contents">
                                            <dt>{row.label}</dt>
                                            <dd>{row.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                                <a href={`${MOTION_PATH}/stack`} className="a-btn-secondary a-btn-sm mt-8">
                                    See it in Motion
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            <Breadcrumb
                trail={[
                    { title: 'Home', href: minimalPath() },
                    { title: 'Stack' },
                ]}
            />
        </>
    );
}
