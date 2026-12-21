'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { EMAIL, GITHUB, LINKEDIN, PHONE_DISPLAY, PHONE_LINK, pagePath, projectPath } from '@/lib/site';
import Navbar from '@/components/ui/Navbar';
import LargeFooter from '@/components/ui/LargeFooter';
import MaskedText from '@/components/bits/MaskedText';
import { ArrowUpRight, ChevronDown, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { displayLink, liveLink, projects } from '@/data/projects';

// Content mirrors the resume (Dec 2026). The full resume bullets are one tap away under each
// product ("What I built") and on the Resume page.

const fewToneProjects = projects.filter((project) => project.type === "FewTone" && project.highlights);

// Oldest first, so the timeline reads as a promotion.
const roles = [
    { title: "Developer Intern", period: "Jan 2026 – Jun 2026" },
    { title: "Developer", period: "Jun 2026 – Present", current: true },
];

const skillGroups = [
    { label: "Languages", items: ["TypeScript", "JavaScript", "SQL", "Swift", "HTML", "CSS"] },
    { label: "Frontend & Mobile", items: ["Next.js (App Router, ISR)", "React", "Astro", "Tailwind CSS", "Framer Motion", "Capacitor", "React Native"] },
    { label: "Backend & Data", items: ["PostgreSQL", "Supabase (RLS, Edge Functions, Realtime)", "pgvector", "Node.js", "Deno", "Drizzle ORM"] },
    { label: "Platforms & APIs", items: ["Cloudflare (Workers, R2, D1, Durable Objects)", "Vercel", "Firebase", "Razorpay", "WhatsApp API"] },
    { label: "Dev & AI Tools", items: ["Git", "GitHub", "Turborepo", "Playwright", "Claude Code", "MCP", "Google ADK", "n8n", "Ollama"] },
];

// Each row repeats its list three times and slides by one third, so the loop is seamless.
const marqueeRows = [
    {
        items: ["TypeScript", "Next.js", "React", "Astro", "Tailwind CSS", "Framer Motion", "Capacitor", "React Native", "Swift"],
        x: ["0%", "-33.333%"],
        duration: 40,
    },
    {
        items: ["PostgreSQL", "Supabase", "pgvector", "Cloudflare Workers", "D1", "R2", "Razorpay", "Deno", "Drizzle ORM", "Turborepo", "Claude Code"],
        x: ["-33.333%", "0%"],
        duration: 45,
    },
];

const interests = [
    { title: "System design", detail: "Caching, queues, scaling" },
    { title: "Networking", detail: "TCP/IP, DNS, HTTP" },
    { title: "Servers", detail: "Linux, self-hosting" },
];

const LABEL = "font-mono text-xs md:text-sm uppercase tracking-widest";
const CHIP = "px-3 py-1 rounded-full border border-ink/10 bg-ink/5 text-sm text-ink/80";
const EASE = [0.16, 1, 0.3, 1];

// --- Components for this page ---

const SectionHeader = ({ title, subtitle, specialWords = [], specialClass = "" }) => (
    <div className="mb-16">
        <MaskedText
            as="h2"
            className="text-4xl md:text-6xl font-bold text-ink mb-6"
            specialWords={specialWords}
            specialClass={specialClass}
        >
            {title}
        </MaskedText>
        {subtitle && <p className="text-ink/60 text-lg max-w-2xl">{subtitle}</p>}
        <div className="w-full h-px bg-ink/10 mt-8" />
    </div>
);

// Intern, then developer: two stops on a lime line, the current role filled.
const RoleTimeline = () => (
    <ol aria-label="Roles at FewTone" className="grid grid-cols-2 w-full max-w-xl">
        {roles.map((role, index) => (
            <li key={role.title} className="relative pt-7 pr-6">
                {index < roles.length - 1 && (
                    <span aria-hidden="true" className="absolute left-3 right-0 top-[5px] h-0.5 bg-accent/40" />
                )}
                <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-3 w-3 rounded-full ${role.current ? "bg-accent" : "border-2 border-accent bg-page"}`}
                />
                <p className="text-lg md:text-xl font-bold text-ink">{role.title}</p>
                <p className={`${LABEL} mt-1 ${role.current ? "text-accent" : "text-ink/60"}`}>
                    {role.period}
                    {role.current && <span className="sr-only"> (current role)</span>}
                </p>
            </li>
        ))}
    </ol>
);

// One product: its picture, what it is, three key figures, the stack, and the resume bullets
// behind a "What I built" toggle.
const ProductRow = ({ project }) => {
    const [open, setOpen] = useState(false);
    const detailsId = useId();
    const live = liveLink(project);

    return (
        <li className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-14 border-t border-ink/10 py-12 md:py-16">
            <Link
                href={projectPath(project)}
                tabIndex={-1}
                aria-hidden="true"
                className="group relative block aspect-[16/10] self-start overflow-hidden rounded-2xl md:rounded-3xl border border-ink/10"
                style={{ backgroundColor: project.color }}
            >
                <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </Link>

            <div className="min-w-0">
                <p className={`${LABEL} text-accent`}>
                    {project.category}{project.client ? " · Client project" : ""}
                </p>
                <h4 className="mt-2 text-3xl md:text-5xl font-bold leading-tight tracking-tight text-ink">
                    <Link href={projectPath(project)} className="hover:text-accent transition-colors duration-300">{project.title}</Link>
                </h4>
                <p className="mt-4 max-w-2xl text-lg md:text-xl leading-relaxed text-ink/60">{project.description}</p>

                <ul className="mt-8 grid grid-cols-3 gap-4 md:gap-8 border-t border-ink/10 pt-6">
                    {project.metrics.slice(0, 3).map((metric) => (
                        <li key={metric.label} className="min-w-0">
                            <span className="block text-3xl md:text-4xl font-bold leading-none tracking-tight text-accent">{metric.value}</span>
                            <span className="mt-2 block text-sm leading-snug text-ink/60">{metric.label}</span>
                        </li>
                    ))}
                </ul>

                <h5 className="sr-only">Stack</h5>
                <ul className="mt-8 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                        <li key={tech} className={CHIP}>{tech}</li>
                    ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                    <Link
                        href={projectPath(project)}
                        className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 font-medium text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-page"
                    >
                        Case study<span className="sr-only">: {project.title}</span>
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    {live && (
                        <a href={live} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-base text-ink/70 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink hover:decoration-accent">
                            {displayLink(live)}
                            <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    )}
                </div>

                {/* The resume bullets */}
                <div className="mt-8 border-t border-ink/10">
                    <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={detailsId}
                        onClick={() => setOpen((value) => !value)}
                        className="group flex w-full items-center justify-between gap-4 py-4 text-left text-base md:text-lg font-medium text-ink/80 hover:text-ink transition-colors"
                    >
                        <span>
                            What I built <span className="text-ink/60">· {project.highlights.length} {project.highlights.length === 1 ? "point" : "points"}</span>
                        </span>
                        <ChevronDown aria-hidden="true" className={`h-5 w-5 flex-none text-ink/60 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                    </button>
                    <div id={detailsId}>
                        <AnimatePresence initial={false}>
                            {open && (
                                <motion.div
                                    key="details"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.35, ease: EASE }}
                                    className="overflow-hidden"
                                >
                                    <ul className="flex flex-col gap-3 pb-2 text-base md:text-lg leading-relaxed text-ink/70">
                                        {project.highlights.map((point) => (
                                            <li key={point} className="flex gap-3">
                                                <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </li>
    );
};

// A text link with the site's arrow.
const ArrowLink = ({ href, children }) => (
    <Link href={href} className="group inline-flex items-center gap-2 text-lg font-medium text-ink/70 hover:text-ink transition-colors">
        {children}
        <ArrowUpRight size={20} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
    </Link>
);

// --- Main Page Component ---

export default function AboutPage() {
    return (
        <main className="relative w-full min-h-screen bg-page text-ink overflow-hidden">
            <Navbar />

            {/* 1. Hero / Profile Section */}
            <section className="relative pt-40 pb-20 px-6 md:px-20 bg-page">
                <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Left: Text Info */}
                    <div>
                        <MaskedText className="text-lg md:text-xl text-accent font-mono tracking-widest uppercase mb-6">
                            Full-Stack Developer
                        </MaskedText>

                        {/* From lg the name shares the row with the portrait. Each line is about 5.4x the font size wide
                            (Chaniyara in Georgia italic, the widest), so below about 1184px wide 8xl is scaled down to keep
                            it 24px clear of the portrait: half the window, less the padding and gap, plus the gap, less 24px. */}
                        <h1 className="text-5xl md:text-7xl lg:text-[length:min(6rem,calc((50vw-64px)/5.5))] font-bold leading-[1.1] tracking-tight text-ink mb-8">
                            Yashkumar <br />
                            <span className="text-subtle italic font-serif">Chaniyara</span>
                        </h1>

                        <p className="text-xl text-ink/70 leading-relaxed max-w-xl mb-12">
                            Full-stack developer with a year of production experience at FewTone, and the primary developer of three marketplace and directory products. Strongest on the backend: PostgreSQL, payments and Cloudflare Workers.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a href={`mailto:${EMAIL}`} className="group flex items-center gap-3 px-6 py-3 rounded-full bg-ink text-page font-medium hover:bg-[#cced00] hover:text-black transition-colors">
                                <Mail size={18} aria-hidden="true" />
                                <span>{EMAIL}</span>
                            </a>
                            <a href={PHONE_LINK} className="group flex items-center gap-3 px-6 py-3 rounded-full border border-ink/20 hover:border-accent hover:text-accent transition-colors">
                                <Phone size={18} aria-hidden="true" />
                                <span>{PHONE_DISPLAY}</span>
                            </a>
                            <Link href={pagePath('/resume')} className="group flex items-center gap-2 px-6 py-3 rounded-full border border-ink/20 hover:border-accent hover:text-accent transition-colors">
                                <span>Resume</span>
                                <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </Link>
                        </div>

                        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-8 text-ink/60">
                            <li>
                                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                                    <Linkedin size={20} aria-hidden="true" />
                                    LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            </li>
                            <li>
                                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-accent transition-colors">
                                    <Github size={20} aria-hidden="true" />
                                    GitHub<span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            </li>
                            <li className="flex items-center gap-2">
                                <MapPin size={20} aria-hidden="true" />
                                Ahmedabad, Gujarat, India
                            </li>
                        </ul>
                    </div>

                    {/* Right: Portrait */}
                    <div className="relative h-[400px] lg:h-[600px] w-full rounded-3xl overflow-hidden bg-ink/5 border border-ink/10 flex items-center justify-center group">
                        <Image
                            src="/images/profile-yash-v4.jpg"
                            alt="Yash Chaniyara sitting on a white chair, black and white portrait"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-page via-transparent to-transparent opacity-20"></div>
                    </div>
                </div>
            </section>

            {/* 2. Experience Section */}
            <section className="py-20 px-6 md:px-20 bg-page">
                <div className="max-w-[1400px] mx-auto">
                    <SectionHeader
                        title="Experience"
                        specialWords={["Experience"]}
                        specialClass="font-serif italic text-accent"
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,36rem)] gap-10 items-end mb-12 md:mb-16">
                        <div>
                            <h3 className="text-5xl md:text-7xl font-bold tracking-tight text-ink">FewTone</h3>
                            <p className={`${LABEL} mt-4 text-ink/60`}>Ahmedabad, India · Jan 2026 – Present</p>
                        </div>
                        <RoleTimeline />
                    </div>

                    <ul>
                        {fewToneProjects.map((project) => (
                            <ProductRow key={project.id} project={project} />
                        ))}
                    </ul>
                </div>
            </section>

            {/* 3. Skills Section */}
            <section className="py-20 px-6 md:px-20 bg-page-alt">
                <div className="max-w-[1400px] mx-auto">
                    <SectionHeader
                        title="The toolkit."
                        subtitle="What I use day to day, from the database to the app stores."
                        specialWords={["toolkit."]}
                        specialClass="font-serif italic text-accent"
                    />

                    <div className="flex flex-col gap-8 overflow-hidden mb-20" aria-hidden="true">
                        {marqueeRows.map((row, rowIndex) => (
                            <div key={rowIndex} className="flex relative items-center">
                                <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-page-alt to-transparent pointer-events-none" />
                                <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-page-alt to-transparent pointer-events-none" />

                                <motion.div
                                    className="flex gap-4 pr-4"
                                    animate={{ x: row.x }}
                                    transition={{ repeat: Infinity, duration: row.duration, ease: "linear" }}
                                >
                                    {[...row.items, ...row.items, ...row.items].map((tech, i) => (
                                        <div
                                            key={i}
                                            className="whitespace-nowrap px-8 py-4 rounded-full border border-ink/5 bg-chip text-ink/80 text-lg font-medium"
                                        >
                                            {tech}
                                        </div>
                                    ))}
                                </motion.div>
                            </div>
                        ))}
                    </div>

                    <dl className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-x-12 border-t border-ink/10">
                        {skillGroups.map((group) => (
                            <div key={group.label} className="contents">
                                <dt className="pt-6 md:py-6 text-accent font-mono text-sm tracking-widest uppercase md:border-b md:border-ink/10">
                                    {group.label}
                                </dt>
                                <dd className="pt-2 pb-6 md:py-6 text-ink/70 text-lg border-b border-ink/10">
                                    {group.items.join(", ")}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-10">
                        <ArrowLink href={pagePath('/stack')}>The whole stack, and where I used it</ArrowLink>
                    </div>
                </div>
            </section>

            {/* 4. Education & Interests */}
            <section className="py-20 md:py-32 px-6 md:px-20 bg-page">
                <div className="max-w-[1400px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                        <article aria-labelledby="education-heading" className="flex flex-col rounded-3xl border border-ink/10 bg-card p-8 md:p-12">
                            <h2 id="education-heading" className={`${LABEL} text-accent`}>Education</h2>
                            <p className="mt-8 text-3xl md:text-4xl font-bold leading-tight tracking-tight text-ink">B.E. Computer Engineering</p>
                            <p className="mt-3 text-lg text-ink/60">LDRP Institute of Technology & Research, Gandhinagar</p>
                            <ul className="mt-auto flex flex-wrap gap-2 pt-10">
                                <li className={CHIP}>Jun 2022 – Apr 2026</li>
                                <li className={CHIP}>CGPA 7.17/10</li>
                            </ul>
                        </article>

                        <article aria-labelledby="interests-heading" className="rounded-3xl border border-ink/10 bg-card p-8 md:p-12">
                            <h2 id="interests-heading" className={`${LABEL} text-accent`}>Interests</h2>
                            <ul className="mt-4 divide-y divide-ink/10">
                                {interests.map((interest) => (
                                    <li key={interest.title} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 last:pb-0">
                                        <span className="text-2xl font-bold text-ink">{interest.title}</span>
                                        <span className="text-lg text-ink/60">{interest.detail}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    </div>

                    <div className="mt-16 md:mt-20 flex flex-wrap gap-x-10 gap-y-4">
                        <ArrowLink href={pagePath('/resume')}>Read the resume</ArrowLink>
                        <ArrowLink href={pagePath('/work')}>See all the work</ArrowLink>
                    </div>
                </div>
            </section>

            <LargeFooter />
        </main>
    );
}
