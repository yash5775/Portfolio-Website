'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { pagePath, projectPath } from '@/lib/site';
import Navbar from '@/components/ui/Navbar';
import LargeFooter from '@/components/ui/LargeFooter';
import MaskedText from '@/components/bits/MaskedText';
import { ArrowUpRight, Github, Linkedin, Mail, Phone, Download, MapPin } from 'lucide-react';
import { projects } from '@portfolio/shared/projects';

// Content mirrors the resume (Dec 2026).

const LINKEDIN_URL = "https://www.linkedin.com/in/yashkumar-chaniyara-80252b253/";
const RESUME_URL = "/Yash_Chaniyara_Resume.pdf";

const fewToneProjects = projects.filter((project) => project.type === "FewTone" && project.highlights);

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

const ExperienceCard = ({ project }) => (
    <article className="flex flex-col p-8 md:p-10 border border-ink/10 rounded-2xl bg-ink/5 hover:bg-ink/[0.07] transition-colors duration-300">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
                <span className="text-accent font-mono text-xs tracking-widest uppercase mb-2 block">
                    {project.category}{project.client ? " · Client project" : ""}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-ink">
                    <Link href={projectPath(project)} className="hover:text-accent transition-colors duration-300">{project.title}</Link>
                </h3>
            </div>
            {project.link && !project.hideLink && (
                <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-1 text-sm text-ink/60 hover:text-accent transition-colors"
                >
                    {project.link.replace(/^https?:\/\/(www\.)?/, '')}
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
            )}
        </div>

        <p className="text-ink/60 text-base md:text-lg leading-relaxed mb-5">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.map((tech) => (
                <span
                    key={tech}
                    className="px-3 py-1 text-[10px] md:text-xs font-medium uppercase tracking-wider text-subtle border border-ink/10 rounded-full bg-ink/5"
                >
                    {tech}
                </span>
            ))}
        </div>

        <ul className="space-y-3 text-ink/70 leading-relaxed text-sm md:text-base">
            {project.highlights.map((point) => (
                <li key={point} className="flex gap-3">
                    <span className="mt-[0.6em] h-1.5 w-1.5 flex-none rounded-full bg-[#cced00]" />
                    <span>{point}</span>
                </li>
            ))}
        </ul>
    </article>
);

const EducationItem = ({ degree, school, year, score }) => (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-8 border-b border-ink/5 last:border-0 hover:bg-ink/5 px-4 rounded-xl transition-colors">
        <div>
            <h4 className="text-xl font-bold text-ink">{degree}</h4>
            <p className="text-ink/60 mt-1">{school}</p>
        </div>
        <div className="flex flex-col md:items-end mt-4 md:mt-0">
            <span className="text-accent font-mono font-bold">{year}</span>
            <span className="text-faint text-sm mt-1">{score}</span>
        </div>
    </div>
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
                            <span className="text-ink/20 italic font-serif">Chaniyara</span>
                        </h1>

                        <p className="text-xl text-ink/70 leading-relaxed max-w-xl mb-12">
                            Full-stack developer with a year of production experience at FewTone, and the primary developer of three marketplace and directory products. Strongest on the backend: PostgreSQL, payments and Cloudflare Workers.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a href="mailto:yash.chaniyara@icloud.com" className="group flex items-center gap-3 px-6 py-3 rounded-full bg-ink text-page font-medium hover:bg-[#cced00] hover:text-black transition-colors">
                                <Mail size={18} />
                                <span>yash.chaniyara@icloud.com</span>
                            </a>
                            <a href="tel:+918200647176" className="group flex items-center gap-3 px-6 py-3 rounded-full border border-ink/20 hover:border-accent hover:text-accent transition-colors">
                                <Phone size={18} />
                                <span>+91 82006 47176</span>
                            </a>
                            <a href={RESUME_URL} download="Yash_Chaniyara_Resume.pdf" className="group flex items-center gap-3 px-6 py-3 rounded-full border border-ink/20 hover:border-accent hover:text-accent transition-colors">
                                <Download size={18} />
                                <span>Resume</span>
                            </a>
                        </div>

                        <div className="flex flex-wrap items-center gap-6 mt-8 ml-2">
                            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-ink/60 hover:text-accent transition-colors">
                                <Linkedin size={24} />
                            </a>
                            <a href="https://github.com/yash5775" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-ink/60 hover:text-accent transition-colors">
                                <Github size={24} />
                            </a>
                            <span className="flex items-center gap-2 text-ink/60">
                                <MapPin size={20} aria-hidden="true" />
                                <span>Ahmedabad, Gujarat, India</span>
                            </span>
                        </div>
                    </div>

                    {/* Right: Portrait */}
                    <div className="relative h-[400px] lg:h-[600px] w-full rounded-3xl overflow-hidden bg-ink/5 border border-ink/10 flex items-center justify-center group">
                        <Image
                            src="/images/profile-yash-v4.jpg"
                            alt="Yashkumar Chaniyara"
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

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                        <div>
                            <h3 className="text-3xl md:text-4xl font-bold text-ink">
                                FewTone <span className="text-subtle font-normal text-xl md:text-2xl">· Ahmedabad, India</span>
                            </h3>
                            <p className="text-ink/60 mt-3">
                                Developer <span className="text-subtle">(Jun 2026 – Present)</span>
                                <span className="text-ink/20"> · </span>
                                Developer Intern <span className="text-subtle">(Jan 2026 – Jun 2026)</span>
                            </p>
                        </div>
                        <span className="text-accent font-mono font-bold">Jan 2026 – Present</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {fewToneProjects.map((project) => (
                            <ExperienceCard key={project.id} project={project} />
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. Skills Section */}
            <section className="py-20 px-6 md:px-20 bg-page-alt">
                <div className="max-w-[1400px] mx-auto">
                    <SectionHeader
                        title="Technical Arsenal"
                        subtitle="What I use day to day, from the database to the app stores."
                        specialWords={["Arsenal"]}
                        specialClass="font-serif italic text-accent"
                    />

                    <div className="flex flex-col gap-8 overflow-hidden mb-20">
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

                    <Link href={pagePath('/stack')} className="group mt-10 inline-flex items-center gap-2 text-lg font-medium text-ink/70 hover:text-ink transition-colors">
                        The whole stack, and where I used it
                        <ArrowUpRight size={20} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                </div>
            </section>

            {/* 4. Education & Interests */}
            <section className="py-20 px-6 md:px-20 bg-page">
                <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">

                    {/* Education */}
                    <div>
                        <h3 className="text-3xl font-bold text-ink mb-10 border-l-4 border-[#cced00] pl-6">Education</h3>
                        <div className="flex flex-col gap-2">
                            <EducationItem
                                degree="B.E. Computer Engineering"
                                school="LDRP Institute of Technology & Research, Gandhinagar"
                                year="Jun 2022 – Apr 2026"
                                score="CGPA 7.17/10"
                            />
                        </div>
                    </div>

                    {/* Interests */}
                    <div>
                        <h3 className="text-3xl font-bold text-ink mb-10 border-l-4 border-[#cced00] pl-6">Interests</h3>
                        <div className="flex flex-col gap-2">
                            {interests.map((interest) => (
                                <div key={interest.title} className="flex flex-col md:flex-row justify-between items-start md:items-center py-6 border-b border-ink/5 last:border-0 px-4">
                                    <h4 className="text-xl font-bold text-ink">{interest.title}</h4>
                                    <p className="text-ink/60 mt-1 md:mt-0">{interest.detail}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            <LargeFooter />
        </main>
    );
}
