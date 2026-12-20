'use client';

import { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import LargeFooter from '@/components/ui/LargeFooter';
import MaskedText from '@/components/bits/MaskedText';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import RollingText from '@/components/ui/RollingText';
import Link from 'next/link';
import { projects as allProjects, projectTabs as tabs } from '@/data/projects';
import { pagePath, projectPath } from '@/lib/site';

// "Case Study" and "Live Site" under each project: rolling text with an arrow that slides out.
function ProjectLink({ href, external = false, label, children }) {
    const inner = (
        <>
            <span className="relative overflow-hidden">
                <RollingText className="font-medium text-sm md:text-base">{children}</RollingText>
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="w-4 h-4 md:w-5 md:h-5 transform transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </>
    );
    const className = "group relative flex items-center gap-1.5 md:gap-2 text-sm md:text-base font-medium overflow-hidden";
    return external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>{inner}</a>
    ) : (
        <Link href={href} aria-label={label} className={className}>{inner}</Link>
    );
}

export default function WorkPage() {
    const [activeTab, setActiveTab] = useState("All");

    const filteredProjects = activeTab === "All"
        ? allProjects
        : allProjects.filter(project => project.type === activeTab);

    return (
        <main className="relative w-full min-h-screen bg-page text-ink">
            <Navbar />

            <div className="pt-32 pb-20 px-4 md:px-12 lg:px-20 max-w-[1600px] mx-auto">
                {/* Header */}
                <div className="mb-16 md:mb-24 flex flex-col items-start">

                    <MaskedText as="h1" className="text-6xl md:text-8xl lg:text-[7rem] font-bold leading-[0.9] tracking-tight text-accent italic font-serif">
                        Projects.
                    </MaskedText>
                    <div className="mt-10 max-w-2xl">
                        <p className="text-ink/60 text-lg md:text-xl leading-relaxed">
                            Marketplace and directory products I build at FewTone, plus earlier freelance websites for a college, a coaching class and a manufacturer.
                        </p>
                        <Link href={pagePath('/compare')} className="group mt-6 inline-flex items-center gap-2 text-lg font-medium text-ink/70 hover:text-ink transition-colors">
                            Compare them side by side
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-4 mb-14 md:mb-32" role="group" aria-label="Filter projects">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            aria-pressed={activeTab === tab}
                            className={`relative px-6 py-2 rounded-full text-sm md:text-base font-medium transition-colors duration-300 ${activeTab === tab ? "text-[#151515]" : "text-ink/60 hover:text-ink"}`}
                        >
                            {activeTab === tab && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-[#cced00] rounded-full"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className="relative z-10">{tab}</span>
                        </button>
                    ))}
                </div>

                {/* Projects List with AnimatePresence */}
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-6 md:gap-12">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                layout
                                key={project.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                className="group flex flex-col gap-4 md:gap-6"
                            >
                                {/* Image: opens the case study, like the title below (one link for keyboards and screen readers) */}
                                <Link href={projectPath(project)} tabIndex={-1} aria-hidden="true" className="w-full aspect-[16/10] relative overflow-hidden rounded-2xl md:rounded-3xl bg-raised border border-ink/10">
                                    <Image
                                        src={project.image}
                                        alt=""
                                        fill
                                        sizes="(max-width: 640px) 100vw, 50vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                                </Link>

                                {/* Info */}
                                <div className="w-full flex flex-col items-start">

                                    <h2 className="text-3xl md:text-4xl font-bold mb-1 md:mb-3 leading-tight">
                                        <Link href={projectPath(project)} className="hover:text-accent transition-colors duration-300">{project.title}</Link>
                                    </h2>
                                    <p className="text-base md:text-lg text-ink/60 mb-3 md:mb-4">{project.category}</p>

                                    <p className="text-ink/60 leading-relaxed mb-4 md:mb-6 line-clamp-3 text-sm md:text-base">
                                        {project.description}
                                    </p>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-6">
                                        {project.techStack && project.techStack.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 text-[11px] md:text-xs font-medium uppercase tracking-wider text-ink/60 border border-ink/10 rounded-full bg-ink/5 hover:bg-ink/10 hover:border-ink/20 transition-colors duration-300"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-3">
                                        <ProjectLink href={projectPath(project)} label={`Read the ${project.title} case study`}>
                                            Case Study
                                        </ProjectLink>
                                        {project.link && !project.hideLink && (
                                            <ProjectLink href={project.link} external label={`Visit ${project.title} (opens in a new tab)`}>
                                                Live Site
                                            </ProjectLink>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            <LargeFooter />
        </main>
    );
}
