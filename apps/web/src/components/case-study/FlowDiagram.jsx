'use client';

import { motion } from 'framer-motion';

// One flow from a case study ("A rental, from chat to deposit"): numbered steps joined by a
// line, across on wide screens and down on phones. The steps light up one after another the
// first time the flow comes into view; the last one is lime, like the order mock-up on the
// home page. Drawn on the same dotted stage as the home page's service mock-ups.
export default function FlowDiagram({ flow }) {
    const last = flow.steps.length - 1;

    return (
        <figure
            className="rounded-3xl border border-ink/[0.06] bg-panel p-6 md:p-10"
            style={{ backgroundImage: 'radial-gradient(var(--grid-dot) 1px, transparent 1px)', backgroundSize: '14px 14px' }}
        >
            <figcaption className="text-xl md:text-2xl font-medium text-ink">{flow.title}</figcaption>
            <ol className="mt-8 md:mt-12 flex flex-col md:flex-row gap-6 md:gap-0">
                {flow.steps.map((step, index) => (
                    <motion.li
                        key={step}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-10%' }}
                        transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98], delay: index * 0.12 }}
                        className="relative flex md:flex-1 md:flex-col items-center md:items-start gap-4"
                    >
                        {/* The line to the next step: down the left on phones, across the top from md. */}
                        {index < last && (
                            <span
                                aria-hidden="true"
                                className="absolute bg-ink/15 left-[17px] top-9 h-[calc(100%-12px)] w-px md:left-9 md:top-[17px] md:h-px md:w-[calc(100%-36px)]"
                            />
                        )}
                        <span
                            aria-hidden="true"
                            className={`relative z-10 flex h-9 w-9 flex-none items-center justify-center rounded-full font-mono text-sm ${index === last
                                ? 'bg-[#cced00] text-black ring-4 ring-[#cced00]/15'
                                : 'border border-ink/20 bg-panel text-ink/70'
                                }`}
                        >
                            {index + 1}
                        </span>
                        <span className={`text-base md:text-lg leading-snug md:pr-6 ${index === last ? 'text-ink' : 'text-ink/70'}`}>{step}</span>
                    </motion.li>
                ))}
            </ol>
        </figure>
    );
}
