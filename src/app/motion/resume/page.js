import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import LargeFooter from '@/components/ui/LargeFooter';
import MaskedText from '@/components/bits/MaskedText';
import JsonLd from '@/components/JsonLd';
import { EMAIL, GITHUB, LINKEDIN, PHONE_DISPLAY, PHONE_LINK, RESUME_URL, SITE_NAME, SITE_URL, pagePath, projectPath } from '@/lib/site';
import { displayLink, getProject, liveLink } from '@/data/projects';
import { emphasis, resume } from '@/data/resume';

// The resume as a page: the PDF word for word (src/data/resume.js), readable on a phone, with
// the PDF itself one tap away.

const title = 'Resume';
const description = 'The resume of Yash Chaniyara, full-stack developer at FewTone in Ahmedabad: Anokhi Reet, Zoset, Explore AI Tools and Bricks, skills and education. Read it here or download the PDF.';

export const metadata = {
    title,
    description,
    alternates: { canonical: pagePath('/resume') },
    openGraph: { title: `${title} | ${SITE_NAME}`, description, url: pagePath('/resume'), siteName: SITE_NAME, locale: 'en_US', images: ['/opengraph-image.png'], type: 'profile' },
    twitter: { card: 'summary_large_image', title: `${title} | ${SITE_NAME}`, description, images: ['/opengraph-image.png'] },
};

const PAGE = 'px-4 md:px-12 lg:px-20 max-w-[1600px] mx-auto';
const LABEL = 'font-mono text-xs md:text-sm uppercase tracking-widest';
const CHIP = 'px-3 py-1 rounded-full border border-ink/10 bg-ink/5 text-sm text-ink/80';

const jsonLd = [
    {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        name: `${title} | ${SITE_NAME}`,
        url: `${SITE_URL}${pagePath('/resume')}`,
        description,
        mainEntity: { '@id': `${SITE_URL}/#person` },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}${pagePath()}` },
            { '@type': 'ListItem', position: 2, name: 'Resume', item: `${SITE_URL}${pagePath('/resume')}` },
        ],
    },
];

const contacts = [
    { label: PHONE_DISPLAY, href: PHONE_LINK },
    { label: EMAIL, href: `mailto:${EMAIL}` },
    { label: 'github.com/yash5775', href: GITHUB, external: true },
    { label: 'LinkedIn', href: LINKEDIN, external: true },
];

// A line of the resume, with the PDF's bold words brought forward.
function Rich({ text }) {
    return emphasis(text).map((part, index) =>
        part.strong ? (
            <strong key={index} className="font-semibold text-ink">{part.text}</strong>
        ) : (
            <span key={index}>{part.text}</span>
        )
    );
}

// One part of the resume: its name on the left (above on phones), the content on the right.
function Part({ id, label, children }) {
    return (
        <section aria-labelledby={`${id}-heading`} className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6 lg:gap-12 border-t border-ink/10 pt-10 md:pt-14">
            <h2 id={`${id}-heading`} className={`${LABEL} text-accent lg:pt-2`}>{label}</h2>
            <div>{children}</div>
        </section>
    );
}

function Product({ product }) {
    const project = getProject(product.slug);
    const live = project && liveLink(project);
    return (
        <li className="rounded-3xl border border-ink/10 bg-card p-6 md:p-10">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                <div>
                    <p className={`${LABEL} text-ink/60`}>{product.kind}</p>
                    <h3 className="mt-2 text-3xl md:text-4xl font-bold text-ink leading-tight tracking-tight">
                        {project ? (
                            <Link href={projectPath(project)} className="hover:text-accent transition-colors duration-300">{product.name}</Link>
                        ) : (
                            product.name
                        )}
                    </h3>
                </div>
                {live && (
                    <a href={live} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 pt-1 text-base md:text-lg font-medium text-ink/80 hover:text-accent transition-colors">
                        {displayLink(live)}
                        <ArrowUpRight aria-hidden="true" className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                )}
            </div>

            <p className="mt-5 text-lg md:text-xl text-ink/70 leading-relaxed max-w-3xl">{product.summary}</p>

            <h4 className="sr-only">Stack</h4>
            <ul className="mt-6 flex flex-wrap gap-2">
                {product.stack.map((tech) => (
                    <li key={tech} className={CHIP}>{tech}</li>
                ))}
            </ul>

            <h4 className="sr-only">What I did</h4>
            <ul className="mt-8 flex flex-col gap-4 border-t border-ink/10 pt-8">
                {product.points.map((point) => (
                    <li key={point} className="relative pl-6 text-base md:text-lg text-ink/70 leading-relaxed">
                        <span aria-hidden="true" className="absolute left-0 top-[0.6em] h-2 w-2 rounded-full bg-accent" />
                        <Rich text={point} />
                    </li>
                ))}
            </ul>

            {project && (
                <Link href={projectPath(project)} className="group mt-8 inline-flex items-center gap-1.5 font-medium text-ink hover:text-accent transition-colors">
                    Read the case study<span className="sr-only">: {product.name}</span>
                    <ArrowUpRight aria-hidden="true" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
            )}
        </li>
    );
}

export default function ResumePage() {
    return (
        <main className="relative w-full min-h-screen bg-page text-ink">
            <JsonLd data={jsonLd} />
            <Navbar />

            {/* Heading */}
            <section className={`${PAGE} pt-32 md:pt-40`}>
                <MaskedText
                    as="h1"
                    className="text-[clamp(3.5rem,13vw,11rem)] font-bold leading-[0.9] tracking-tight text-ink"
                    specialWords={['resume.']}
                    specialClass="font-serif italic font-light text-accent"
                >
                    The resume.
                </MaskedText>
                <p className="mt-8 md:mt-10 text-2xl md:text-3xl font-bold tracking-tight text-ink">
                    {resume.name} <span className="font-normal text-ink/60">· {resume.headline}</span>
                </p>
                <p className="mt-4 max-w-3xl text-xl md:text-2xl leading-relaxed text-ink/60">{resume.summary}</p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                    <a
                        href={RESUME_URL}
                        download="Yash_Chaniyara_Resume.pdf"
                        className="group inline-flex items-center gap-2 rounded-full bg-[#cced00] px-7 py-4 text-lg font-bold text-[#151515] transition-transform duration-300 hover:scale-105"
                    >
                        <Download aria-hidden="true" className="w-5 h-5" />
                        Download PDF
                    </a>
                    <a
                        href={`mailto:${EMAIL}`}
                        className="inline-flex items-center rounded-full border border-ink/20 px-7 py-4 text-lg font-medium text-ink hover:bg-ink/5 hover:border-ink/40 transition-colors"
                    >
                        Email me
                    </a>
                </div>

                <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-base md:text-lg">
                    <li className="text-ink/60">{resume.location}</li>
                    {contacts.map((contact) => (
                        <li key={contact.href}>
                            <a
                                href={contact.href}
                                target={contact.external ? '_blank' : undefined}
                                rel={contact.external ? 'noopener noreferrer' : undefined}
                                className="text-ink/80 underline decoration-ink/20 underline-offset-4 hover:decoration-accent hover:text-ink transition-colors"
                            >
                                {contact.label}
                                {contact.external && <span className="sr-only"> (opens in a new tab)</span>}
                            </a>
                        </li>
                    ))}
                </ul>
            </section>

            {/* The resume */}
            <div className={`${PAGE} flex flex-col gap-16 md:gap-24 py-24 md:py-40`}>
                <Part id="experience" label="Experience">
                    {resume.experience.map((job) => (
                        <div key={job.company}>
                            <p className="text-4xl md:text-6xl font-bold tracking-tight text-ink">{job.company}</p>
                            <p className={`${LABEL} mt-3 text-ink/60`}>
                                {job.place} · {job.period}
                            </p>
                            <ul className="mt-6 flex flex-wrap gap-2">
                                {job.roles.map((role) => (
                                    <li key={role.title} className="rounded-full border border-ink/10 bg-ink/5 px-4 py-2 text-base text-ink/70">
                                        <span className="font-semibold text-ink">{role.title}</span> · {role.period}
                                    </li>
                                ))}
                            </ul>
                            <ul className="mt-10 md:mt-12 flex flex-col gap-4 md:gap-6">
                                {job.products.map((product) => (
                                    <Product key={product.slug} product={product} />
                                ))}
                            </ul>
                        </div>
                    ))}
                </Part>

                <Part id="skills" label="Skills">
                    <dl>
                        {resume.skills.map((group) => (
                            <div key={group.label} className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-1 md:gap-8 border-b border-ink/10 py-5 first:pt-0">
                                <dt className="text-lg md:text-xl font-bold text-ink">{group.label}</dt>
                                <dd className="text-lg md:text-xl text-ink/60 leading-relaxed">{group.detail}</dd>
                            </div>
                        ))}
                    </dl>
                </Part>

                <Part id="education" label="Education">
                    {resume.education.map((item) => (
                        <div key={item.degree} className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                            <div>
                                <p className="text-2xl md:text-4xl font-bold tracking-tight text-ink">
                                    {item.degree} <span className="font-normal text-ink/60">· {item.grade}</span>
                                </p>
                                <p className="mt-2 text-lg md:text-xl text-ink/60">{item.school}</p>
                            </div>
                            <p className={`${LABEL} text-ink/60 pt-2`}>{item.period}</p>
                        </div>
                    ))}
                </Part>
            </div>

            <LargeFooter />
        </main>
    );
}
