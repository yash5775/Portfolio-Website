'use client';

import { motion, useScroll, useTransform, useMotionTemplate } from 'framer-motion';
import { useRef } from 'react';
import { useScaledRoute } from '@/lib/useScaledRoute';

// The curvy line's route on a 1000 x 3000 grid, as two cubic curves:
// top-left -> right -> back left -> bottom-right.
const EXPERIENCE_SEGMENTS = [
    [[-15, 0], [400, 600], [700, 1000], [200, 1500]],
    [[200, 1500], [-300, 2000], [500, 2400], [1000, 3000]],
];

const experiences = [
    {
        company: "LDRP ITR",
        role: "B.E. Computer Engineering",
        type: "Education",
        period: "JUN 2022 – APR 2026",
        description: "Studied computer engineering at LDRP Institute of Technology & Research in Gandhinagar, graduating in April 2026 with a CGPA of 7.17/10.",
        skills: [],
        highlights: ["computer engineering", "7.17/10"]
    },
    {
        company: "FewTone",
        role: "Developer Intern",
        type: "Internship",
        period: "JAN 2026 – JUN 2026",
        description: "Joined FewTone in Ahmedabad and started Anokhi Reet, a clothing rental marketplace, from its first commit, building its in-chat rental booking flow. Also built the AI tools feature and the Next.js website for Bricks, an AI news app.",
        skills: ["Next.js", "Supabase", "Capacitor", "Expo", "Vite"],
        highlights: ["first commit", "in-chat rental booking", "Bricks"]
    },
    {
        company: "FewTone",
        role: "Developer",
        type: "Current",
        period: "JUN 2026 – PRESENT",
        description: "Moved Anokhi Reet to Cloudflare Workers with zero 5xx errors and built device tracking across 13K+ devices. Wrote 875 of 930 commits on Zoset, a resale marketplace, and built Explore AI Tools on my own, from first commit to production in one week.",
        skills: ["Cloudflare Workers", "Turborepo", "Razorpay", "pgvector", "Astro", "D1"],
        highlights: ["Cloudflare Workers", "zero 5xx errors", "13K+ devices", "875 of 930", "one week"]
    }
];

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export default function ExperienceSection() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    // Curvy string animation - draws itself as you scroll
    const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
    const { svgRef, d, drawn } = useScaledRoute(EXPERIENCE_SEGMENTS, 1000, 3000, pathLength);

    // Timeline animation - exact sync with scroll
    const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const sparkTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    // Fade into the footer: from the page colour to the footer's (white in dark mode, dark in
    // light mode), and the text to the footer's text colour. All four come from globals.css.
    // srgb-linear blends the way framer-motion's own colour blend did.
    const bgMix = useTransform(scrollYProgress, [0.6, 0.9], [0, 100]);
    const inkMix = useTransform(scrollYProgress, [0.7, 0.8], [0, 100]);
    const backgroundColor = useMotionTemplate`color-mix(in srgb-linear, var(--page), var(--footer) ${bgMix}%)`;
    const textColor = useMotionTemplate`color-mix(in srgb-linear, var(--ink), var(--inverse-ink) ${inkMix}%)`;

    return (
        <motion.section
            ref={containerRef}
            style={{ backgroundColor, color: textColor, '--knockout': backgroundColor, overflowX: 'clip' }}
            className="relative w-full min-h-screen pt-0 pb-0"
        >

            {/* 1. The Curvy Line (Background) - Full Screen Width - Extended into Footer */}
            <div aria-hidden="true" className="absolute top-0 left-0 w-full h-[115%] pointer-events-none z-[25] overflow-hidden">
                <svg ref={svgRef} width="100%" height="100%">
                    {d && (
                        <motion.path
                            d={d}
                            stroke="#cced00"
                            strokeWidth="12"
                            strokeLinecap="round"
                            fill="none"
                            style={{ pathLength: drawn }}
                            className="drop-shadow-[0_0_15px_rgba(204,237,0,0.4)] opacity-80 [stroke-width:8px] md:[stroke-width:12px]"
                        />
                    )}
                </svg>
            </div>

            {/* Creative Split Header: one heading for screen readers, the split words are visual only.
                --title is the word size: 8vw on phones and 8rem from md, but never wider than the row
                can hold, so EXPERIENCE (about 6.7x its size wide in Georgia, Chrome's serif on a Mac)
                stays on screen with a 24px margin. From about 1075px wide it is the full 8rem.
                The left-hand words slide in from 100px to their left once some of them is on screen;
                pr-[100px] -mr-[100px] stretches their box (not their text) under the centre, so even
                a short word like "&" next to a long EXPERIENCE is on screen when it starts, and shows. */}
            <h2 className="sr-only">My journey and experience</h2>
            <div aria-hidden="true" className="relative z-30 flex flex-col w-full max-w-[min(80rem,calc(100vw-3rem))] mx-auto items-center justify-center mb-16 pt-0 [--title:min(8vw,calc((100vw-8rem)/7.4))] md:[--title:min(8rem,calc((100vw-8rem)/7.4))]">

                {/* Row 1: MY JOURNEY */}
                <div className="flex w-full items-center justify-center gap-8">
                    <motion.div
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex-1 text-right pr-[100px] -mr-[100px]"
                    >
                        <p className="text-(length:--title) font-black leading-none tracking-tighter font-serif italic">
                            MY
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="w-4 h-4 rounded-full bg-[#cced00] shadow-[0_0_20px_#cced00]"
                    />

                    <motion.div
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex-1 text-left"
                    >
                        <p className="text-(length:--title) font-black opacity-50 leading-none tracking-tighter">
                            JOURNEY
                        </p>
                    </motion.div>
                </div>

                {/* Row 2: & EXPERIENCE */}
                <div className="flex w-full items-center justify-center gap-8 mt-[calc(var(--title)*-0.3125)]">
                    <motion.div
                        initial={{ x: -100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                        className="flex-1 text-right pr-[100px] -mr-[100px]"
                    >
                        <p className="text-(length:--title) font-black text-accent leading-none tracking-tighter">
                            &
                        </p>
                    </motion.div>

                    <div className="w-4 h-4 opacity-0" /> {/* Spacer for alignment */}

                    <motion.div
                        initial={{ x: 100, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                        className="flex-1 text-left"
                    >
                        <p className="text-(length:--title) font-black opacity-80 leading-none tracking-tighter font-serif italic">
                            EXPERIENCE
                        </p>
                    </motion.div>
                </div>

            </div>{/* Main Content Area */}
            <div className="relative max-w-7xl mx-auto min-h-[4000px] flex">



                {/* 2. The Straight Line (Timeline) - Centered */}
                <div className="relative w-full flex">

                    {/* Timeline Track - Restored Color */}
                    <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#cced00]/20">
                        {/* Filling Progress Line (Solid Color) */}
                        <motion.div
                            style={{ scaleY }}
                            className="absolute top-0 left-0 w-full bg-[#cced00] origin-top h-full shadow-[0_0_20px_#cced00] will-change-transform"
                        />
                        {/* Leading Energy Spark */}
                        <motion.div
                            style={{ top: sparkTop }}
                            className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-spark rounded-full shadow-[0_0_20px_#cced00,0_0_40px_#cced00] z-10 will-change-transform"
                        />
                    </div>

                    <div className="w-full flex flex-col gap-[60vh] md:gap-[80vh] pl-[60px] md:pl-0 z-30 pt-20 pb-40">
                        {experiences.map((exp, index) => {
                            const isEven = index % 2 === 0;
                            return (
                                <div key={exp.period} className={`relative w-full md:w-1/2 ${isEven ? "md:ml-auto md:pl-24" : "md:mr-auto md:pr-24"} group`}>

                                    {/* Timeline Dot (Target Focus Style) */}
                                    <motion.div
                                        initial={{ scale: 0.5, opacity: 0.2 }}
                                        whileInView={{ scale: 1, opacity: 1 }}
                                        viewport={{ margin: "-50% 0px -50% 0px" }}
                                        transition={{ duration: 0.4 }}
                                        className={`absolute top-2 w-10 h-10 flex items-center justify-center z-20 
                                            left-[-41px] -translate-x-1/2 
                                            ${isEven ? "md:left-0" : "md:left-auto md:right-0 md:translate-x-1/2"}
                                        `}
                                    >
                                        {/* Outer Pulse Ring */}
                                        <div className="absolute w-full h-full rounded-full border border-[#cced00] opacity-0 group-hover:opacity-100 motion-safe:animate-ping" />
                                        {/* Main Dot */}
                                        <div className="w-4 h-4 rounded-full bg-page border-2 border-[#cced00] shadow-[0_0_10px_#cced00]" />
                                    </motion.div>

                                    {/* Content Card */}
                                    <motion.div
                                        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.6, delay: 0.1 }}
                                        viewport={{ margin: "-20%" }}
                                        className={`flex flex-col relative ${isEven ? "items-start text-left" : "items-start text-left md:items-end md:text-right"}`}
                                    >
                                        {/* Ghost Index Number */}
                                        <span aria-hidden="true" className={`absolute -top-20 text-[10rem] font-bold opacity-[0.03] select-none leading-none pointer-events-none z-0 
                                            -left-12 ${isEven ? "" : "md:left-auto md:-right-12"}
                                        `}>
                                            0{index + 1}
                                        </span>

                                        <div className="relative z-10 text-knockout">
                                            <h3 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight leading-none group-hover:text-accent transition-colors duration-300">
                                                {exp.company}
                                            </h3>

                                            <div className={`flex flex-wrap items-center gap-4 mb-6 ${isEven ? "" : "md:justify-end"}`}>
                                                <span className="text-2xl md:text-3xl opacity-80 font-light">{exp.role}</span>
                                                <span className="text-accent text-sm font-mono uppercase tracking-widest border border-accent/30 px-3 py-1 rounded-full bg-[#cced00]/10">{exp.type}</span>
                                            </div>

                                            <p className="text-xl opacity-50 max-w-xl leading-relaxed mb-8">
                                                {(() => {
                                                    let content = [exp.description];
                                                    if (exp.highlights) {
                                                        exp.highlights.forEach(highlight => {
                                                            const newContent = [];
                                                            content.forEach(part => {
                                                                if (typeof part === 'string') {
                                                                    const parts = part.split(new RegExp(`(${escapeRegExp(highlight)})`, 'gi'));
                                                                    newContent.push(...parts.map((p, i) =>
                                                                        p.toLowerCase() === highlight.toLowerCase()
                                                                            ? <span key={`${highlight}-${i}`} className="font-serif italic opacity-100">{p}</span>
                                                                            : p
                                                                    ));
                                                                } else {
                                                                    newContent.push(part);
                                                                }
                                                            });
                                                            content = newContent;
                                                        });
                                                    }
                                                    return content;
                                                })()}
                                            </p>

                                            {/* Tech Stack Pills - Update border/bg to use current color */}
                                            {exp.skills.length > 0 && <div className={`flex flex-wrap gap-2 mb-6 ${isEven ? "" : "md:justify-end"}`}>
                                                {exp.skills.map((skill, i) => (
                                                    <span key={i} className="text-sm font-medium opacity-40 bg-current/5 px-3 py-1 rounded-full border border-current/5 hover:border-current/20 hover:opacity-100 transition-colors cursor-default">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>}

                                            <span className="text-sm font-bold tracking-[0.2em] text-accent uppercase opacity-60">
                                                {exp.period}
                                            </span>
                                        </div>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </div>

                </div>

            </div>

        </motion.section>
    );
}
