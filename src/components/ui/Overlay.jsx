'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from './Navbar';
import ConnectorLine from '@/components/bits/ConnectorLine';

const ScrollStoryCard = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "start 15%"]
    });

    const scale = useTransform(scrollYProgress, [0, 1], [0.60, 1]);
    const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
    // --corner-scale is 1, or Apple's 1.5287 where the browser draws continuous corners (globals.css).
    const borderRadius = useTransform(scrollYProgress, [0, 1], [40, 0], { clamp: true });
    const radius = useTransform(borderRadius, (r) => `calc(${r}px * var(--corner-scale, 1))`);

    return (
        <div ref={containerRef} className="w-full mt-20">
            <motion.div
                style={{ scale, y, borderRadius: radius }}
                className="w-full overflow-hidden corner-continuous"
            >
                <StorySection />
            </motion.div>
        </div>
    );
};

const Curve = () => {
    const { scrollY } = useScroll();
    // Map scroll range [0, 600] to curve control point Y
    // At scrollY=0: curveValue = 100 (flat line at bottom)
    // At scrollY=600: curveValue = 0 (deep curve peak at top)
    // This makes the curve get DEEPER (more bent) as you scroll down
    const curveValue = useTransform(scrollY, [0, 600], [100, 0]);

    // SVG Path: Creates only the curved part (bottom arc)
    // M0,100 - Start at bottom-left
    // Q50,${curve} 100,100 - Curved line with animated control point
    // L100,100 L0,100 Z - Close shape at bottom
    const path = useTransform(
        curveValue,
        (value) => `M0 100 Q50 ${value} 100 100 L100 100 L0 100 Z`
    );

    return (
        <div className="absolute top-[-99px] left-0 w-full h-[100px] overflow-hidden z-40 pointer-events-none">
            {/* Same colour as the intro section below it */}
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <motion.path d={path} fill="var(--inverse)" />
            </svg>
        </div>
    );
}
import StorySection from './StorySection';
import ProfileAboutSection from './ProfileAboutSection';
import ServicesPinned from './ServicesPinned';
import ProjectsSection from './ProjectsSection';
import ExperienceSection from './ExperienceSection';
import MaskedText from '@/components/bits/MaskedText';
import LargeFooter from './LargeFooter';
import FrameUI from './FrameUI';
import Link from 'next/link';
import { pagePath } from '@/lib/site';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function Overlay() {
    return (
        <div className="relative w-full">
            <FrameUI />
            <Navbar />

            {/* Content Container */}
            <div className="relative w-full z-10">

                {/* Hero Section */}
                <section className="h-screen w-full flex flex-col justify-center items-center text-center relative z-10 p-6 md:p-12">
                    <h1 className="mb-8 flex flex-col items-center">
                        <MaskedText as="span" className="text-xl md:text-2xl font-medium text-ink/80 mb-10 tracking-wide justify-center">
                            Hi! I’m Yash
                        </MaskedText>
                        {/* Fluid size so the longest line ("& AI Builder.") fits a phone without wrapping */}
                        <MaskedText as="span" className="text-[clamp(2.75rem,11vw,7rem)] font-bold text-ink leading-[1.0] tracking-tight justify-center">
                            Full-Stack
                        </MaskedText>
                        <MaskedText as="span" className="text-[clamp(2.75rem,11vw,7rem)] font-light text-ink leading-[1.0] tracking-tight italic font-serif justify-center">
                            Developer
                        </MaskedText>
                        <MaskedText
                            as="span"
                            className="text-[clamp(2.75rem,11vw,7rem)] font-bold text-ink leading-[1.0] tracking-tight justify-center"
                            specialWords={["&"]}
                            specialClass="font-serif italic font-light text-accent"
                        >
                            & AI Builder.
                        </MaskedText>
                    </h1>
                    <div className="absolute bottom-12 left-1/2 -translate-x-1/2" aria-hidden="true">
                        <span className="text-sm font-medium text-ink/40 lowercase tracking-widest motion-safe:animate-pulse">
                            scroll down
                        </span>
                    </div>
                </section>

                {/* Dark Content Section with Curve Transition and Strict Order */}
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
                    className="relative w-full bg-inverse mt-[20vh] z-10"
                >

                    {/* Dynamic Curve Transition */}
                    <Curve />
                    <ConnectorLine />

                    {/* Intro Text Matching Reference Position - Reduced Padding to lift text up */}
                    <div className="w-full flex flex-col items-center justify-center pt-20 pb-10 text-center px-4">
                        <div className="max-w-[1000px] flex flex-col items-center gap-6">
                            <MaskedText
                                className="text-3xl md:text-5xl lg:text-6xl font-medium text-inverse-ink leading-[1.1] tracking-tight justify-center"
                                specialWords={["Full-Stack", "Developer", "database"]}
                                specialClass="font-serif italic"
                            >
                                I’m Yash — a Full-Stack Developer at FewTone, building marketplace products from the database up.
                            </MaskedText>

                            <MaskedText
                                className="text-lg md:text-xl text-inverse-ink/60 max-w-[800px] leading-relaxed justify-center"
                                specialWords={["primary", "PostgreSQL,", "payments", "Workers."]}
                                specialClass="font-serif italic text-inverse-ink"
                            >
                                A year in production as the primary developer of three marketplace and directory products, across web, iOS and Android. Strongest on the backend: PostgreSQL, payments and Cloudflare Workers.
                            </MaskedText>

                            <div className="flex justify-center mt-6">
                                <Link href={pagePath('/about')} className="group flex items-center gap-0.5 hover:scale-105 transition-transform duration-300">
                                        <div className="relative rounded-full bg-[#cced00] font-medium text-lg overflow-hidden transition-colors duration-300 group-hover:bg-inverse-ink group-hover:text-inverse text-black">
                                            <span className="block px-7 py-3.5 transition-transform duration-300 ease-[0.76, 0, 0.24, 1] group-hover:-translate-y-full">
                                                About Me
                                            </span>
                                            <span aria-hidden="true" className="block absolute top-0 left-0 w-full px-7 py-3.5 text-center transition-transform duration-300 ease-[0.76, 0, 0.24, 1] translate-y-full group-hover:translate-y-0">
                                                About Me
                                            </span>
                                        </div>
                                        <div aria-hidden="true" className="w-[52px] h-[52px] rounded-full bg-[#cced00] flex items-center justify-center text-black overflow-hidden relative transition-colors duration-300 group-hover:bg-inverse-ink group-hover:text-inverse">
                                            <ArrowUpRight
                                                size={22}
                                                strokeWidth={2.5}
                                                className="absolute transition-all duration-300 ease-[0.76, 0, 0.24, 1] group-hover:-translate-y-[150%] group-hover:translate-x-[150%]"
                                            />
                                            <ArrowUpRight
                                                size={22}
                                                strokeWidth={2.5}
                                                className="absolute transition-all duration-300 ease-[0.76, 0, 0.24, 1] translate-y-[150%] -translate-x-[150%] group-hover:translate-y-0 group-hover:translate-x-0"
                                            />
                                        </div>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Layout: Scroll Text, Line, Story Text */}
                    <div className="w-full max-w-[1400px] mx-auto px-10 mt-20 flex flex-col gap-10">
                        <div className="flex justify-between items-end text-inverse-ink font-medium">
                            <div className="flex items-center gap-2">
                                <ArrowDown className="motion-safe:animate-bounce" size={20} aria-hidden="true" />
                                <span>Scroll to Explore</span>
                            </div>
                            <span>My Short Story</span>
                        </div>
                        <div className="w-full h-[1px] bg-inverse-ink/10"></div>
                    </div>

                    {/* Expanding White Card Animation - OUTSIDE padding container for Full Width */}
                    <ScrollStoryCard />


                    {/* Page-colour section starting below the story card (dark, or grey in light mode) */}
                    <div className="w-full bg-page text-ink pt-20 lg:pt-32">
                        {/* 2. Profile Photo & About Text (Restored Text Only) */}
                        <section id="about">
                            <ProfileAboutSection />
                        </section>

                        {/* 3. Pinned Services (Sticky Cards) */}
                        <ServicesPinned />

                        {/* 4. Projects (Works Grid) */}
                        {/* Projects Section - Sticky Horizontal Scroll */}
                        <ProjectsSection />

                        {/* Experience Section - Scroll Draw Animation */}
                        <ExperienceSection />


                        <section id="contact">
                            <LargeFooter />
                        </section>
                    </div>

                </motion.div>
            </div>
        </div>
    );
}
