'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

// The page's one scroll moment: the portrait grows to full size as it rises into view.
// It follows the scroll directly, so it stops and reverses with the reader.
export default function HeroPortrait() {
    const ref = useRef(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
    const transform = useTransform(scrollYProgress, [0, 1], ['scale(0.9)', 'scale(1)']);

    return (
        <div ref={ref} className="mx-auto mt-14 max-w-[1200px] px-3 md:mt-20 md:px-[22px]">
            <motion.div
                style={reduceMotion ? undefined : { transform }}
                className="a-tile corner-continuous relative aspect-[4/5] overflow-hidden bg-(--a-tile) sm:aspect-[16/10] lg:aspect-[16/9]"
            >
                <Image
                    src="/images/profile-yash-v4.jpg"
                    alt="Yash Chaniyara sitting on a white chair, black and white portrait"
                    fill
                    priority
                    sizes="(max-width: 1200px) 100vw, 1200px"
                    className="object-cover object-[53%_50%]"
                />
            </motion.div>
        </div>
    );
}
