'use client';

import { useEffect, useRef } from 'react';

// Fades its content up once, the first time it comes into view (styles in app/apple.css).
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
// `delay` sets a fixed start for the page's opening sequence (hero text, then buttons, then the
// picture). Leave it out everywhere else; the stagger above takes care of groups.

const STAGGER = 60;
const MAX_STAGGER = 240;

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
            let step = 0;
            for (const el of arriving) {
                observer.unobserve(el);
                const fixed = Number(el.dataset.revealDelay);
                const delay = fixed > 0 ? fixed : Math.min(step++ * STAGGER, MAX_STAGGER);
                show(el, delay);
            }
        },
        // Starts as the element's top passes 5% above the bottom of the window.
        { rootMargin: '0px 0px -5% 0px' },
    );
    return observer;
}

export default function Reveal({ as: Tag = 'div', delay = 0, className, children, ...rest }) {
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
            data-reveal-delay={delay || undefined}
            className={className}
            {...rest}
        >
            {children}
        </Tag>
    );
}
