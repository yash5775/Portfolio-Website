'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import RollingText from './RollingText';
import MaskedText from '../bits/MaskedText';
import { featuredProjects as projects } from '@/data/projects';

const cardClass = "group relative w-[80vw] md:w-[600px] self-center overflow-hidden rounded-3xl bg-neutral-900 border border-white/5 flex-shrink-0 flex flex-col";

const ProjectCard = ({ project }) => {
    const content = (
        <>
            {/* Mockups are 16:10, so show them whole instead of cropping */}
            <div className="relative w-full aspect-[16/10] flex-shrink-0 overflow-hidden">
                <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(max-width: 768px) 80vw, 600px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
            </div>

            <div className="p-6 md:p-10 flex flex-col">
                <span className="text-[#cced00] text-xl md:text-2xl font-mono mb-2 block">{project.id}</span>
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-2 flex items-center gap-3">
                    {project.title}
                    {project.link && !project.hideLink && (
                        <ArrowUpRight aria-hidden="true" className="w-6 h-6 md:w-8 md:h-8 text-white/40 transition-all duration-300 group-hover:text-[#cced00] group-hover:translate-x-1 group-hover:-translate-y-1" />
                    )}
                </h3>
                <p className="text-white/60 text-lg md:text-xl">{project.category}</p>
            </div>
        </>
    );

    // Cards open the live product when there is one to show.
    if (project.link && !project.hideLink) {
        return (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className={cardClass}>
                {content}
            </a>
        );
    }
    return <div className={cardClass}>{content}</div>;
};

export default function ProjectsSection() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // Vertical scroll drives the horizontal strip; -75% brings the end card into view.
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-[#151515]">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">

                {/* On phones, sit below the fixed menu button */}
                <div className="absolute top-24 md:top-10 left-6 md:left-20 z-10">
                    <MaskedText
                        as="h2"
                        className="text-4xl md:text-6xl font-bold text-white leading-tight"
                        specialWords={["Works"]}
                        specialClass="font-serif italic text-[#cced00]"
                    >
                        Selected Works
                    </MaskedText>
                </div>

                <motion.div
                    style={{ x }}
                    className="flex gap-4 sm:gap-8 pl-[5vw] md:pl-[20vw] will-change-transform"
                >
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}

                    {/* "See all" end card */}
                    <div className="h-[60vh] w-[80vw] md:h-[70vh] md:w-[600px] flex items-center justify-center flex-shrink-0">
                        <div className="text-center">
                            <h3 className="text-4xl md:text-6xl font-bold text-white mb-6">See All<br />Projects</h3>
                            <Link
                                href="/work"
                                className="group inline-block px-8 py-4 bg-[#cced00] text-black rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform overflow-hidden"
                            >
                                <RollingText>
                                    View Archive
                                </RollingText>
                            </Link>
                        </div>
                    </div>

                </motion.div>
            </div>
        </section>
    );
}
