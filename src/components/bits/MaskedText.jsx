'use client';

import { useInView, motion } from 'framer-motion';
import { useRef } from 'react';

const animation = {
    initial: { y: "100%" },
    enter: (i) => ({ y: "0", transition: { duration: 0.75, ease: [0.33, 1, 0.68, 1], delay: 0.02 * i } })
};

// Slides each word up from a mask. `as` sets the element (h1, h2, p...), so headings stay real headings.
export default function MaskedText({ as: Tag = "div", children, className = "", specialWords = [], specialClass = "" }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-10%" });

    const text = typeof children === 'string' ? children : Array.isArray(children) ? children.join(' ') : '';
    const words = text.split(" ");

    return (
        <Tag ref={ref} className={`${className} flex flex-wrap`}>
            {words.map((word, index) => {
                // Words containing a special word (so "Workers." matches "Workers") get specialClass.
                const isSpecial = specialWords.some(special => word.includes(special));

                // Clip top and bottom only (for the slide-up), not the sides: italic letters lean
                // past their box and overflow-hidden cut off their last letter ("Develope|r").
                return (
                    <span key={index} className="[clip-path:inset(0_-0.4em)] relative inline-flex mr-[0.2em] pb-[0.1em] -mb-[0.1em]">
                        <motion.span
                            custom={index}
                            variants={animation}
                            initial="initial"
                            animate={isInView ? "enter" : ""}
                            className={`inline-block ${isSpecial ? specialClass : ""}`}
                        >
                            {word}
                        </motion.span>
                    </span>
                );
            })}
        </Tag>
    );
}
