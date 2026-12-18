import Image from 'next/image';
import Arrive from '@/components/apple/Arrive';
import Reveal from '@/components/apple/Reveal';
import { ExternalLink } from '@/components/apple/links';
import { EMAIL, GITHUB, LINKEDIN, RESUME_URL, education, interests, skillGroups } from '@/components/apple/content';
import { projects } from '@/data/projects';

export const metadata = {
    title: 'About | Yash Chaniyara',
    alternates: { canonical: '/about' },
};

const fewToneProjects = projects.filter((project) => project.type === 'FewTone' && project.highlights);

const roles = [
    { role: 'Developer', period: 'Jun 2026 – Present' },
    { role: 'Developer Intern', period: 'Jan 2026 – Jun 2026' },
];

const SECTION = 'py-[100px] md:py-[140px]';

// Apple's tech-specs layout: a label on the left, the details on the right, hairlines between.
function Specs({ rows }) {
    return (
        <dl className="border-t border-(--a-sep)">
            {rows.map((row) => (
                <div key={row.label} className="grid gap-1 border-b border-(--a-sep) py-5 md:grid-cols-[240px_1fr] md:gap-10">
                    <dt className="a-body font-semibold">{row.label}</dt>
                    <dd className="a-body text-(--a-text-2)">{row.detail}</dd>
                </div>
            ))}
        </dl>
    );
}

function ProjectExperience({ project, index }) {
    const hasLink = project.link && !project.hideLink;
    return (
        <Reveal as="li" step={index % 2} className="a-tile corner-continuous flex flex-col bg-(--a-tile-alt) p-8 md:p-10">
            <p className="a-caption font-semibold text-(--a-text-2)">
                {project.category}{project.client ? ' · Client project' : ''}
            </p>
            <h3 className="a-card-title mt-1">{project.title}</h3>
            <p className="a-body mt-3 text-(--a-text-2)">{project.description}</p>
            <ul className="a-body mt-5 flex list-disc flex-col gap-2 pl-5 marker:text-(--a-text-2)">
                {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                ))}
            </ul>
            <p className="a-caption mt-5 text-(--a-text-2)">{project.techStack.join(' · ')}</p>
            {hasLink && (
                <div className="mt-auto pt-6">
                    <ExternalLink href={project.link} className="a-body">
                        Visit {project.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                    </ExternalLink>
                </div>
            )}
        </Reveal>
    );
}

export default function AppleAbout() {
    return (
        <>
            {/* Profile */}
            <section className="pb-[100px] pt-[104px] md:pb-[140px] md:pt-[128px]">
                <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-[22px] lg:grid-cols-2 lg:gap-16">
                    <Arrive>
                        <p className="a-eyebrow text-(--a-text-2)">About</p>
                        <h1 className="a-hero mt-3">Yashkumar Chaniyara.</h1>
                        <p className="a-subhead mt-6 text-(--a-text-2)">
                            Full-stack developer with a year of production experience at FewTone, and the primary developer of three marketplace and directory products. Strongest on the backend: PostgreSQL, payments and Cloudflare Workers.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-4">
                            <a href={`mailto:${EMAIL}`} className="a-btn">Email me</a>
                            <a href={RESUME_URL} download="Yash_Chaniyara_Resume.pdf" className="a-btn-secondary">Download resume</a>
                        </div>
                        <p className="a-body mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                            <ExternalLink href={LINKEDIN}>LinkedIn</ExternalLink>
                            <ExternalLink href={GITHUB}>GitHub</ExternalLink>
                            <span className="text-(--a-text-2)">Ahmedabad, India</span>
                        </p>
                    </Arrive>
                    <Reveal step={1} className="a-tile corner-continuous relative aspect-[4/5] overflow-hidden bg-(--a-tile) lg:aspect-[4/5]">
                        <Image
                            src="/images/profile-yash-v4.jpg"
                            alt="Yash Chaniyara sitting on a white chair, black and white portrait"
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 600px"
                            className="object-cover object-[53%_50%]"
                        />
                    </Reveal>
                </div>
            </section>

            {/* Experience */}
            <section aria-labelledby="experience-heading" className={`bg-(--a-bg-alt) ${SECTION}`}>
                <div className="mx-auto max-w-[1200px] px-3 md:px-[22px]">
                    <Reveal className="mb-10 px-[10px] md:mb-12 md:px-0">
                        <h2 id="experience-heading" className="a-headline">Experience.</h2>
                        <p className="a-title mt-6">
                            FewTone <span className="text-(--a-text-2)">· Ahmedabad, India</span>
                        </p>
                        <ul className="a-body mt-3 text-(--a-text-2)">
                            {roles.map((item) => (
                                <li key={item.role}>
                                    <span className="text-(--a-text)">{item.role}</span> · {item.period}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                    <ul className="grid gap-3 lg:grid-cols-2">
                        {fewToneProjects.map((project, index) => (
                            <ProjectExperience key={project.id} project={project} index={index} />
                        ))}
                    </ul>
                </div>
            </section>

            {/* Skills, education, interests */}
            <section aria-labelledby="skills-heading" className={SECTION}>
                <div className="mx-auto max-w-[980px] px-[22px]">
                    <Reveal>
                        <h2 id="skills-heading" className="a-headline">Skills.</h2>
                        <p className="a-subhead mt-4 text-(--a-text-2)">What I use day to day, from the database to the app stores.</p>
                        <div className="mt-10">
                            <Specs rows={skillGroups.map((group) => ({ label: group.label, detail: group.items.join(', ') }))} />
                        </div>
                    </Reveal>
                    <Reveal className="mt-20">
                        <h2 className="a-title">Education</h2>
                        <div className="mt-6">
                            <Specs rows={education} />
                        </div>
                    </Reveal>
                    <Reveal className="mt-20">
                        <h2 className="a-title">Interests</h2>
                        <div className="mt-6">
                            <Specs rows={interests} />
                        </div>
                    </Reveal>
                </div>
            </section>
        </>
    );
}
