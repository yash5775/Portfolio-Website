import Link from 'next/link';
import Arrive from '@/components/minimal/Arrive';
import Reveal from '@/components/minimal/Reveal';
import { Breadcrumb } from '@/components/minimal/bits';
import { minimalPath, motionPathFor, projectHref } from '@/components/minimal/content';
import { siteStack, stackGroups } from '@/lib/stack';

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

const slugOf = (label) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// One technology: its name, what I use it for, and the projects it was used on.
function Tool({ item, onAlt }) {
    const count = item.projects.length;
    return (
        <Reveal as="li" className={`a-tile-sm corner-continuous flex flex-col p-6 md:p-7 ${onAlt ? 'bg-(--a-tile-alt)' : 'bg-(--a-tile)'}`}>
            <h3 className="a-card-title">{item.name}</h3>
            {item.detail && <p className="a-body mt-1 text-(--a-text-2)">{item.detail}</p>}
            <div className="mt-auto pt-8">
                {count > 0 ? (
                    <>
                        <p className="a-caption text-(--a-text-2)">
                            Used on {count} {count === 1 ? 'project' : 'projects'}
                        </p>
                        <ul className="a-caption mt-1 flex flex-wrap gap-x-3 gap-y-1">
                            {item.projects.map((project) => (
                                <li key={project.slug}>
                                    <Link href={projectHref(project)} className="a-link">{project.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </>
                ) : (
                    <p className="a-caption text-(--a-text-2)">In my toolkit</p>
                )}
            </div>
        </Reveal>
    );
}

export default function StackPage() {
    // The last section takes the next background in the alternation.
    const siteOnAlt = stackGroups.length % 2 === 0;
    return (
        <>
            {/* Heading */}
            <section className="pb-[80px] pt-[104px] md:pb-[100px] md:pt-[128px]">
                <div className="mx-auto max-w-[980px] px-[22px] text-center">
                    <Arrive>
                        <h1 className="a-hero">The stack.</h1>
                        <p className="a-subhead mx-auto mt-4 max-w-[640px] text-(--a-text-2)">
                            Everything I build with, from the database to the app stores, and the projects I used it on.
                        </p>
                    </Arrive>
                    <Arrive as="nav" step={1} aria-label="Groups" className="mt-10">
                        <ul className="a-body flex flex-wrap justify-center gap-x-8 gap-y-3">
                            {stackGroups.map((group) => (
                                <li key={group.label}>
                                    <a href={`#${slugOf(group.label)}`} className="a-link">{group.label}</a>
                                </li>
                            ))}
                        </ul>
                    </Arrive>
                </div>
            </section>

            {/* Groups, on alternating backgrounds */}
            {stackGroups.map((group, index) => {
                const id = slugOf(group.label);
                const onAlt = index % 2 === 0;
                return (
                    <section key={group.label} id={id} aria-labelledby={`${id}-heading`} className={`${onAlt ? 'bg-(--a-bg-alt)' : ''} ${SECTION}`}>
                        <div className="mx-auto max-w-[1200px] px-[22px]">
                            <Reveal className="mb-10 md:mb-12">
                                <h2 id={`${id}-heading`} className="a-headline">{group.label}.</h2>
                            </Reveal>
                            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
                                {group.items.map((item) => (
                                    <Tool key={item.name} item={item} onAlt={onAlt} />
                                ))}
                            </ul>
                        </div>
                    </section>
                );
            })}

            {/* This site */}
            <section aria-labelledby="site-heading" className={`${siteOnAlt ? 'bg-(--a-bg-alt)' : ''} ${SECTION}`}>
                <Reveal className="mx-auto max-w-[760px] px-[22px] text-center">
                    <h2 id="site-heading" className="a-headline">And this site.</h2>
                    <p className="a-subhead mt-4 text-(--a-text-2)">
                        One Next.js app in two styles: Minimal, the one you’re on, and Motion.
                    </p>
                    <ul className="mt-8 flex flex-wrap justify-center gap-2">
                        {siteStack.map((tech) => (
                            <li key={tech} className={`a-body rounded-full px-[18px] py-2 ${siteOnAlt ? 'bg-(--a-tile-alt)' : 'bg-(--a-tile)'}`}>{tech}</li>
                        ))}
                    </ul>
                </Reveal>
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
