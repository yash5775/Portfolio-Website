import Arrive from '@/components/minimal/Arrive';
import Reveal from '@/components/minimal/Reveal';
import { Breadcrumb, Specs } from '@/components/minimal/bits';
import { ExternalLink, MoreLink } from '@/components/minimal/links';
import { EMAIL, GITHUB, LINKEDIN, PHONE_DISPLAY, PHONE_LINK, RESUME_URL, minimalPath, motionPathFor, projectHref } from '@/components/minimal/content';
import { displayLink, getProject, liveLink } from '@/data/projects';
import { emphasis, resume } from '@/data/resume';

// The resume as a page: the PDF word for word (src/data/resume.js), laid out like apple.com's
// Tech Specs, with the PDF itself one tap away.

const title = 'Resume | Yash Chaniyara';
const description = 'The resume of Yash Chaniyara, full-stack developer at FewTone in Ahmedabad: experience, skills and education, with the PDF to download.';
// A page's own openGraph replaces the site's share image, so name it again.
const images = [{ url: '/opengraph-image.png', alt: 'Yash Chaniyara, full-stack developer' }];

export const metadata = {
    title,
    description,
    alternates: { canonical: motionPathFor('/resume') },
    openGraph: { title, description, images, siteName: 'Yash Chaniyara', locale: 'en_US', type: 'profile' },
    twitter: { card: 'summary_large_image', title, description, images },
};

const SECTION = 'py-[100px] md:py-[140px]';

// apple.com's copy style: grey text, with the words that matter (bold in the PDF) in full colour.
function Rich({ text }) {
    return emphasis(text).map((part, index) =>
        part.strong ? (
            <strong key={index} className="font-semibold text-(--a-text)">{part.text}</strong>
        ) : (
            <span key={index}>{part.text}</span>
        )
    );
}

// One product: name, kind and links on the left; what it is and what I did on the right.
function Product({ product }) {
    const project = getProject(product.slug);
    const live = project && liveLink(project);
    return (
        <Reveal as="li" className="grid gap-4 border-b border-(--a-sep) py-8 md:grid-cols-[240px_1fr] md:gap-10 md:py-10">
            <div>
                <h3 className="a-card-title">{product.name}</h3>
                <p className="a-body mt-1 text-(--a-text-2)">{product.kind}</p>
                <div className="a-body mt-3 flex flex-col items-start gap-1">
                    {project && (
                        <MoreLink href={projectHref(project)}>
                            Learn more<span className="sr-only"> about {product.name}</span>
                        </MoreLink>
                    )}
                    {live && <ExternalLink href={live}>{displayLink(live)}</ExternalLink>}
                </div>
            </div>
            <div>
                <p className="a-body">{product.summary}</p>
                <p className="a-caption mt-3 text-(--a-text-2)">
                    <span className="font-semibold text-(--a-text)">Stack:</span> {product.stack.join(', ')}
                </p>
                <ul className="a-body mt-5 flex list-disc flex-col gap-3 pl-5 text-(--a-text-2) marker:text-(--a-text-2)">
                    {product.points.map((point) => (
                        <li key={point}>
                            <Rich text={point} />
                        </li>
                    ))}
                </ul>
            </div>
        </Reveal>
    );
}

export default function ResumePage() {
    return (
        <>
            {/* Heading */}
            <section className="pb-[100px] pt-[104px] md:pb-[140px] md:pt-[128px]">
                <div className="mx-auto max-w-[980px] px-[22px]">
                    <Arrive>
                        <p className="a-eyebrow text-(--a-text-2)">Resume</p>
                        <h1 className="a-hero mt-3">{resume.name}</h1>
                        <p className="a-title mt-2 text-(--a-text-2)">{resume.headline}</p>
                    </Arrive>
                    <Arrive step={1}>
                        <p className="a-subhead mt-6 max-w-[760px]">{resume.summary}</p>
                    </Arrive>
                    <Arrive step={2} className="mt-8 flex flex-wrap items-center gap-4">
                        <a href={RESUME_URL} download="Yash_Chaniyara_Resume.pdf" className="a-btn">Download PDF</a>
                        <a href={`mailto:${EMAIL}`} className="a-btn-secondary">Email me</a>
                    </Arrive>
                    <Arrive step={3}>
                        <p className="a-body mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                            <span className="text-(--a-text-2)">{resume.location}</span>
                            <a href={PHONE_LINK} className="a-link">{PHONE_DISPLAY}</a>
                            <a href={`mailto:${EMAIL}`} className="a-link break-all">{EMAIL}</a>
                            <ExternalLink href={GITHUB}>GitHub</ExternalLink>
                            <ExternalLink href={LINKEDIN}>LinkedIn</ExternalLink>
                        </p>
                    </Arrive>
                </div>
            </section>

            {/* Experience */}
            <section aria-labelledby="experience-heading" className={`bg-(--a-bg-alt) ${SECTION}`}>
                <div className="mx-auto max-w-[980px] px-[22px]">
                    <Reveal>
                        <h2 id="experience-heading" className="a-headline">Experience.</h2>
                    </Reveal>
                    {resume.experience.map((job) => (
                        <div key={job.company} className="mt-10 md:mt-12">
                            <Reveal>
                                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                                    <p className="a-title">
                                        {job.company} <span className="text-(--a-text-2)">· {job.place}</span>
                                    </p>
                                    <p className="a-body text-(--a-text-2)">{job.period}</p>
                                </div>
                                <ul className="a-body mt-3 text-(--a-text-2)">
                                    {job.roles.map((role) => (
                                        <li key={role.title}>
                                            <span className="text-(--a-text)">{role.title}</span> · {role.period}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                            <ul className="mt-10 border-t border-(--a-sep)">
                                {job.products.map((product) => (
                                    <Product key={product.slug} product={product} />
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* Skills and education */}
            <section aria-labelledby="skills-heading" className={SECTION}>
                <div className="mx-auto max-w-[980px] px-[22px]">
                    <Reveal>
                        <h2 id="skills-heading" className="a-headline">Skills.</h2>
                        <div className="mt-10">
                            <Specs rows={resume.skills} />
                        </div>
                    </Reveal>
                    <Reveal className="mt-20">
                        <h2 className="a-title">Education</h2>
                        <div className="mt-6">
                            <Specs
                                rows={resume.education.map((item) => ({
                                    label: item.degree,
                                    detail: `${item.school} · ${item.period} · ${item.grade}`,
                                }))}
                            />
                        </div>
                    </Reveal>
                    <Reveal className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
                        <MoreLink href={minimalPath('/work')} className="a-body">See the work</MoreLink>
                        <MoreLink href={minimalPath('/about')} className="a-body">About me</MoreLink>
                    </Reveal>
                </div>
            </section>

            <Breadcrumb
                trail={[
                    { title: 'Home', href: minimalPath() },
                    { title: 'Resume' },
                ]}
            />
        </>
    );
}
