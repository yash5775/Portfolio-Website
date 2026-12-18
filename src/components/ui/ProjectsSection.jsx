'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import RollingText from './RollingText';
import MaskedText from '../bits/MaskedText';
import { featuredProjects as projects } from '@/data/projects';

export default function ProjectsSection() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // Map vertical scroll progress to horizontal movement
    // Adjust "-85%" based on the real width of the content to ensure we see the last card
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-[#151515]">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">

                {/* Background Text (Optional subtle layer) */}
                <div className="absolute top-10 left-10 md:left-20 z-10">
                    <MaskedText
                        className="text-4xl md:text-6xl font-bold text-white leading-tight"
                        specialWords={["Works"]}
                        specialClass="font-serif italic text-[#cced00]"
                    >
                        Selected Works
                    </MaskedText>
                </div>

                <motion.div
                    style={{ x }}
                    className="flex gap-4 sm:gap-8 pl-[5vw] md:pl-[20vw] will-change-transform" /* Start with padding so first card isn't edge-to-edge immediately */
                >
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="group relative w-[80vw] md:w-[600px] self-center overflow-hidden rounded-3xl bg-neutral-900 border border-white/5 flex-shrink-0 flex flex-col"
                        >
                            {/* Card Image: mockups are 16:10, so show them whole instead of cropping */}
                            <div className="relative w-full aspect-[16/10] flex-shrink-0">
                                <Image
                                    src={project.image}
                                    alt={project.alt}
                                    fill
                                    sizes="(max-width: 768px) 80vw, 600px"
                                    className="object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6 md:p-10 flex flex-col">
                                <span className="text-[#cced00] text-xl md:text-2xl font-mono mb-2 block">{project.id}</span>
                                <h3 className="text-3xl md:text-5xl font-bold text-white mb-2">{project.title}</h3>
                                <p className="text-white/60 text-lg md:text-xl">{project.category}</p>
                            </div>
                        </div>
                    ))}

                    {/* "More Works" End Card */}
                    <div className="h-[60vh] w-[80vw] md:h-[70vh] md:w-[600px] flex items-center justify-center flex-shrink-0">
                        <div className="text-center">

                            <h3 className="text-4xl md:text-6xl font-bold text-white mb-6">See All<br />Projects</h3>
                            <Link href="/work">
                                <button className="group px-8 py-4 bg-[#cced00] text-black rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform overflow-hidden">
                                    <RollingText>
                                        View Archive
                                    </RollingText>
                                </button>
                            </Link>
                        </div>
                    </div>

                </motion.div>
            </div>
        </section>
    );
}
