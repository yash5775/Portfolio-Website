'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import Reveal from './Reveal';
import { asset } from './content';

// The page's one scroll moment: the portrait grows to full size as it rises into view.
// It follows the scroll directly, so it stops and reverses with the reader.
//
// The server can't know the scroll position, so it renders the starting scale and the browser
// corrects it on load. The portrait fades in last in the hero sequence, so that correction
// happens while it is still invisible. With reduced motion it stays at full size (apple.css).
export default function HeroPortrait() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
    const transform = useTransform(scrollYProgress, [0, 1], ['scale(0.9)', 'scale(1)']);

    return (
        <Reveal delay={240} className="mx-auto mt-14 max-w-[1200px] px-3 md:mt-20 md:px-[22px]">
            <div ref={ref}>
                <motion.div
                    style={{ transform }}
                    className="a-hero-portrait a-tile corner-continuous relative aspect-[4/5] overflow-hidden bg-(--a-tile) sm:aspect-[16/10] lg:aspect-[16/9]"
                >
                    <Image
                        src={asset('/images/profile-yash-v4.jpg')}
                        alt="Yash Chaniyara sitting on a white chair, black and white portrait"
                        fill
                        priority
                        sizes="(max-width: 1200px) 100vw, 1200px"
                        className="object-cover object-[53%_50%]"
                    />
                </motion.div>
            </div>
        </Reveal>
    );
}
