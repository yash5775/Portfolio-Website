'use client';

import { useEffect, useRef } from 'react';
import { STAGGER_MS } from './Arrive';

// Fades its content up once, the first time it comes into view (styles in app/minimal/minimal.css,
// "Scroll reveal"). For content already on screen when the page opens, use Arrive.
//
// Built to stay smooth while the page scrolls:
// - One IntersectionObserver watches every Reveal on the page, and it flips the element's
//   data-reveal attribute itself, so the fade starts in the frame the element arrives, without
//   waiting for React to re-render.
// - Cards that arrive together (one row of a grid) are staggered in reading order, 60ms apart.
//   A card that arrives on its own (a phone shows one per row) starts at once, never waiting
//   for a fixed delay meant for a neighbour it doesn't have.
// - It starts as the element is just inside the window, so the reader doesn't scroll past an
//   empty space waiting for it.
//
// `step` fixes an element's place in an authored sequence instead (STAGGER_MS apart, as in
// Arrive), for an element that follows an Arrive sequence. Leave it out everywhere else.

const BATCH_STAGGER = 60;
const MAX_BATCH_STAGGER = 240;

let observer = null;

function show(el, delay) {
    if (delay) el.style.transitionDelay = `${delay}ms`;
    el.dataset.reveal = 'shown';
}

function getObserver() {
    if (observer) return observer;
    observer = new IntersectionObserver(
        (entries) => {
            const arriving = entries
                .filter((entry) => entry.isIntersecting)
                .map((entry) => entry.target)
                // Reading order: whatever comes first in the page goes first.
                .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
            let batchStep = 0;
            for (const el of arriving) {
                observer.unobserve(el);
                const step = Number(el.dataset.revealStep);
                const delay = step > 0
                    ? step * STAGGER_MS
                    : Math.min(batchStep++ * BATCH_STAGGER, MAX_BATCH_STAGGER);
                show(el, delay);
            }
        },
        // Starts as the element's top passes 5% above the bottom of the window.
        { rootMargin: '0px 0px -5% 0px' },
    );
    return observer;
}

export default function Reveal({ as: Tag = 'div', step = 0, className, children, ...rest }) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (typeof IntersectionObserver === 'undefined') {
            el.dataset.reveal = 'shown';
            return;
        }
        const io = getObserver();
        io.observe(el);
        return () => io.unobserve(el);
    }, []);

    return (
        <Tag
            ref={ref}
            data-reveal="hidden"
            data-reveal-step={step || undefined}
            className={className}
            {...rest}
        >
            {children}
        </Tag>
    );
}
