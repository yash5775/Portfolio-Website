import Image from 'next/image';
import Link from 'next/link';
import Arrive from '@/components/apple/Arrive';
import Reveal from '@/components/apple/Reveal';
import { ProjectPicture, Specs } from '@/components/apple/bits';
import { ExternalLink, MoreLink } from '@/components/apple/links';
import { EMAIL, GITHUB, LINKEDIN, RESUME_URL, asset, education, interests, motionPathFor, projectHref, skillGroups } from '@/components/apple/content';
import { projects } from '@portfolio/shared/projects';

export const metadata = {
    title: 'About | Yash Chaniyara',
    description: 'Yash Chaniyara, full-stack developer at FewTone in Ahmedabad: roles, products, skills and education.',
    alternates: { canonical: motionPathFor('/about') },
};

const fewToneProjects = projects.filter((project) => project.type === 'FewTone');

const roles = [
    { role: 'Developer', period: 'Jun 2026 – Present' },
    { role: 'Developer Intern', period: 'Jan 2026 – Jun 2026' },
];

const SECTION = 'py-[100px] md:py-[140px]';

// apple.com's lineup row: each product small, with its name, my role and a link to its page.
function Product({ project }) {
    return (
        <Reveal as="li" className="flex flex-col">
            <Link href={projectHref(project)} tabIndex={-1} aria-hidden="true" className="a-tile-sm corner-continuous block overflow-hidden">
                <ProjectPicture project={project} decorative sizes="(max-width: 768px) 50vw, 280px" />
            </Link>
            <h3 className="a-card-title mt-5">{project.title}</h3>
            <p className="a-body mt-1 text-(--a-text-2)">{project.role}</p>
            <div className="mt-3">
                <MoreLink href={projectHref(project)} className="a-body">
                    Learn more<span className="sr-only"> about {project.title}</span>
                </MoreLink>
            </div>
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
                            src={asset('/images/profile-yash-v4.jpg')}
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
                    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 px-[10px] md:gap-x-6 md:px-0 lg:grid-cols-4">
                        {fewToneProjects.map((project) => (
                            <Product key={project.slug} project={project} />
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
