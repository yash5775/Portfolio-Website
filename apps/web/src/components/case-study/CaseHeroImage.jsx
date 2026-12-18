'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// The project's picture, growing to full size as it rises into view, like the story card on
// the home page. It sits on the picture's own background colour, so the edges never show.
// With reduced motion it stays at full size.
export default function CaseHeroImage({ project }) {
    const ref = useRef(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 25%'] });
    const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

    return (
        <div ref={ref} className="w-full">
            <motion.div
                style={{ scale: reduceMotion ? 1 : scale, backgroundColor: project.color }}
                className="relative w-full aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-3xl"
            >
                <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    priority
                    sizes="(max-width: 1600px) 100vw, 1440px"
                    className="object-cover"
                />
            </motion.div>
        </div>
    );
}
