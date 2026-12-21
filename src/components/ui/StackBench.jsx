'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

// "On the bench": tools from my resume that no project on this site lists, left loose on a
// workbench. They drop onto it the first time it scrolls into view. With a mouse and a wide
// window they can be picked up and thrown: a throw carries the hand's speed and slides to a stop,
// and the bench's edges give like a rubber band instead of stopping it dead. Anywhere else (a
// phone, a narrow window) they simply sit in rows: dragging would fight the page's own scroll.
//
// `tools` carry a `glyph`, the logo drawn on the server (ToolGlyph).

// Where each sits on a wide bench (percent of its width and height) and how far it's turned.
const SPOTS = [
    { x: 4, y: 10, turn: -6 },
    { x: 27, y: 5, turn: 3 },
    { x: 51, y: 12, turn: -2 },
    { x: 74, y: 6, turn: 6 },
    { x: 11, y: 40, turn: 4 },
    { x: 37, y: 37, turn: -7 },
    { x: 63, y: 43, turn: 2 },
    { x: 3, y: 71, turn: -3 },
    { x: 26, y: 73, turn: 7 },
    { x: 50, y: 70, turn: -5 },
    { x: 73, y: 75, turn: 3 },
];

const CAN_DRAG = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';

function useMedia(query) {
    const [matches, setMatches] = useState(false);
    useEffect(() => {
        const list = window.matchMedia(query);
        const update = () => setMatches(list.matches);
        update();
        list.addEventListener('change', update);
        return () => list.removeEventListener('change', update);
    }, [query]);
    return matches;
}

export default function StackBench({ tools }) {
    const bench = useRef(null);
    const arrived = useInView(bench, { once: true, margin: '0px 0px -20% 0px' });
    const canDrag = useMedia(CAN_DRAG);
    // The last pill picked up sits on top of the others.
    const [order, setOrder] = useState([]);
    const lift = (name) => setOrder((current) => [...current.filter((n) => n !== name), name]);

    return (
        <div>
            <p className="mb-4 font-mono text-xs md:text-sm uppercase tracking-widest text-ink/60" aria-hidden={!canDrag}>
                {canDrag ? 'Pick one up. Throw it.' : '\u00a0'}
            </p>
            <ul
                ref={bench}
                aria-label="On the bench"
                className="relative flex flex-wrap gap-3 rounded-3xl border border-ink/[0.06] bg-panel p-5 md:p-8 lg:block lg:h-[460px] lg:p-0"
                style={{ backgroundImage: 'radial-gradient(var(--grid-dot) 1px, transparent 1px)', backgroundSize: '14px 14px' }}
            >
                {tools.map((tool, i) => {
                    const spot = SPOTS[i % SPOTS.length];
                    const z = order.indexOf(tool.name) + 1;
                    return (
                        <motion.li
                            key={tool.name}
                            className="lg:absolute"
                            style={{ left: `${spot.x}%`, top: `${spot.y}%`, zIndex: z || undefined }}
                            initial={{ opacity: 0, y: -28, rotate: spot.turn - 8 }}
                            animate={arrived ? { opacity: 1, y: 0, rotate: spot.turn } : undefined}
                            // Dropped onto the bench: a little settle, staggered left to right.
                            transition={{ type: 'spring', duration: 0.7, bounce: 0.25, delay: i * 0.045 }}
                        >
                            <motion.div
                                drag={canDrag}
                                dragConstraints={bench}
                                dragElastic={0.16}
                                // A throw: momentum projected from the release speed, then a short
                                // spring back if it would leave the bench.
                                dragTransition={{ power: 0.28, timeConstant: 280, bounceStiffness: 380, bounceDamping: 28 }}
                                onDragStart={() => lift(tool.name)}
                                // Picked up: it straightens and rises a little.
                                whileDrag={{ scale: 1.06, rotate: -spot.turn }}
                                transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
                                className={`inline-flex items-center gap-3 rounded-full border border-ink/10 bg-raised px-5 py-3 text-base md:text-lg font-medium text-ink shadow-[0_14px_28px_-16px_var(--shadow)] select-none ${canDrag ? 'touch-none' : ''}`}
                            >
                                <span className="size-5 shrink-0 text-ink/80">{tool.glyph}</span>
                                {tool.name}
                            </motion.div>
                        </motion.li>
                    );
                })}
            </ul>
        </div>
    );
}
