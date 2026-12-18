import Image from 'next/image';
import Link from 'next/link';
import Arrive from '@/components/apple/Arrive';
import Reveal from '@/components/apple/Reveal';
import HeroPortrait from '@/components/apple/HeroPortrait';
import { MoreLink } from '@/components/apple/links';
import { BASE, RESUME_URL, facts, services, slugify, timeline } from '@/components/apple/content';
import { featuredProjects } from '@/data/projects';

export const metadata = {
    title: 'Yash Chaniyara | Full-Stack Developer',
    alternates: { canonical: '/' },
};

const SECTION = 'py-[100px] md:py-[140px]';

function ProjectTile({ project, index }) {
    const hasLink = project.link && !project.hideLink;
    return (
        <Reveal as="li" step={index % 2} className="a-tile corner-continuous flex flex-col overflow-hidden bg-(--a-tile) text-center">
            <div className="px-7 pt-12 md:px-10 md:pt-14">
                <p className="a-caption font-semibold text-(--a-text-2)">{project.category}</p>
                <h3 className="a-title mt-1">{project.title}</h3>
                <p className="a-body mx-auto mt-3 max-w-[440px] text-(--a-text-2)">{project.description}</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                    {hasLink && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="a-btn a-btn-sm">
                            Visit site
                            <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                        </a>
                    )}
                    <MoreLink href={`${BASE}/work#${slugify(project.title)}`} className="a-body">
                        Learn more<span className="sr-only"> about {project.title}</span>
                    </MoreLink>
                </div>
            </div>
            {/* mt-auto keeps the picture at the bottom when a tile has less text than its neighbour. */}
            <div className="mt-auto w-full pt-10">
                <div className="relative aspect-[16/10] w-full">
                    <Image src={project.image} alt={project.alt} fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
                </div>
            </div>
        </Reveal>
    );
}

export default function AppleHome() {
    return (
        <>
            {/* Hero. overflow-clip, not overflow-hidden: hidden makes the section a scroll container,
                and the portrait's scroll animation would then follow this section, which never scrolls. */}
            <section className="overflow-clip pb-[100px] pt-[104px] text-center md:pb-[140px] md:pt-[128px]">
                <div className="mx-auto max-w-[980px] px-[22px]">
                    <Arrive>
                        <h1>
                            <span className="a-eyebrow block">Yash Chaniyara</span>
                            <span className="a-hero mt-3 block">
                                Full-stack developer <span className="whitespace-nowrap">& AI builder.</span>
                            </span>
                        </h1>
                    </Arrive>
                    <Arrive step={1}>
                        <p className="a-subhead mx-auto mt-6 max-w-[640px] text-(--a-text-2)">
                            I build marketplace products end to end at FewTone in Ahmedabad, from the database to the App Store.
                        </p>
                    </Arrive>
                    <Arrive step={2} className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Link href={`${BASE}/work`} className="a-btn">See my work</Link>
                        <a href={RESUME_URL} download="Yash_Chaniyara_Resume.pdf" className="a-btn-secondary">Download resume</a>
                    </Arrive>
                </div>
                <HeroPortrait />
            </section>

            {/* Intro and facts */}
            <section aria-label="Introduction" className={`bg-(--a-bg-alt) ${SECTION}`}>
                <div className="mx-auto max-w-[980px] px-[22px]">
                    <Reveal>
                        <p className="a-statement text-(--a-text-2)">
                            A year in production as the{' '}
                            <span className="text-(--a-text)">primary developer of three marketplace and directory products</span>,
                            across web, iOS and Android. Strongest on the backend:{' '}
                            <span className="text-(--a-text)">PostgreSQL, payments and Cloudflare Workers.</span>
                        </p>
                    </Reveal>
                    <dl className="mt-16 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
                        {facts.map((fact, index) => (
                            <Reveal key={fact.label} step={index} className="flex flex-col-reverse justify-end">
                                <dt className="a-body mt-1 max-w-[240px] text-(--a-text-2)">{fact.label}</dt>
                                <dd className="a-stat">{fact.value}</dd>
                            </Reveal>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Selected work */}
            <section aria-labelledby="work-heading" className={SECTION}>
                <div className="mx-auto max-w-[1200px] px-3 md:px-[22px]">
                    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 px-[10px] md:mb-12 md:px-0">
                        <h2 id="work-heading" className="a-headline">Selected work.</h2>
                        <MoreLink href={`${BASE}/work`} className="a-body pb-2">See all projects</MoreLink>
                    </Reveal>
                    <ul className="grid gap-3 md:grid-cols-2">
                        {featuredProjects.map((project, index) => (
                            <ProjectTile key={project.id} project={project} index={index} />
                        ))}
                    </ul>
                </div>
            </section>

            {/* What I do */}
            <section aria-labelledby="services-heading" className={`bg-(--a-bg-alt) ${SECTION}`}>
                <div className="mx-auto max-w-[1200px] px-3 md:px-[22px]">
                    <Reveal className="mb-10 max-w-[760px] px-[10px] md:mb-12 md:px-0">
                        <h2 id="services-heading" className="a-headline">What I do.</h2>
                        <p className="a-subhead mt-4 text-(--a-text-2)">
                            I care most about the parts users never see: row-level security, caching, queues, and deploys that can roll back.
                        </p>
                    </Reveal>
                    <ul className="grid gap-3 md:grid-cols-2">
                        {services.map(({ title, description, Icon }, index) => (
                            <Reveal as="li" key={title} step={index % 2} className="a-tile corner-continuous bg-(--a-tile-alt) p-8 md:p-12">
                                <Icon size={32} strokeWidth={1.6} aria-hidden="true" />
                                <h3 className="a-card-title mt-6">{title}</h3>
                                <p className="a-body mt-3 max-w-[460px] text-(--a-text-2)">{description}</p>
                            </Reveal>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Experience */}
            <section aria-labelledby="experience-heading" className={SECTION}>
                <div className="mx-auto max-w-[980px] px-[22px]">
                    <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-12">
                        <h2 id="experience-heading" className="a-headline">Experience.</h2>
                        <MoreLink href={`${BASE}/about`} className="a-body pb-2">More about me</MoreLink>
                    </Reveal>
                    <ol className="border-t border-(--a-sep)">
                        {timeline.map((item) => (
                            <Reveal as="li" key={item.role} className="grid gap-2 border-b border-(--a-sep) py-8 md:grid-cols-[220px_1fr] md:gap-10 md:py-10">
                                <p className="a-body text-(--a-text-2)">{item.period}</p>
                                <div>
                                    <h3 className="a-card-title">
                                        {item.role}
                                        <span className="text-(--a-text-2)"> · {item.place}</span>
                                    </h3>
                                    <p className="a-body mt-3 text-(--a-text-2)">{item.description}</p>
                                    {item.skills.length > 0 && (
                                        <p className="a-caption mt-4 text-(--a-text-2)">{item.skills.join(' · ')}</p>
                                    )}
                                </div>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>
        </>
    );
}
