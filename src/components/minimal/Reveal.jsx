'use client';

import { useEffect, useRef } from 'react';
import { STAGGER_MS } from './Arrive';

// Fades its content up once, the first time it comes into view (styles in app/minimal/minimal.css,
// "Scroll reveal"). For content already on screen when the page opens, use Arrive.
//
// Built to look the same however fast the page is scrolled:
// - The fade is timed, never tied to the scroll: once it starts, it runs its full course.
// - One IntersectionObserver watches every Reveal on the page, and it flips the element's
//   data-reveal attribute itself, so the fade starts in the frame the element arrives, without
//   waiting for React to re-render. That attribute is the only thing that changes. Every Reveal
//   already has its own layer (minimal.css), so starting a fade redraws nothing.
// - It starts as the element's top reaches the bottom of the window, as apple.com's do, so the
//   reader doesn't scroll past an empty space waiting for it.
// - The same arrival as the page's opening (Arrive): the same rise and fade (minimal.css), and
//   elements that arrive close together go in reading order STAGGER_MS apart, as the hero's
//   heading, text, buttons and picture do. An element that arrives on its own, after the one
//   before it has had its turn, starts at once.
// - No element waits more than 600ms after it arrives: room for a heading and a row of three, but
//   a fast scroll that brings in many at once doesn't leave them queueing behind each other.
// - A window before that, a second observer has its pictures loaded and decoded, so even a fast
//   scroll doesn't bring a card in before its picture is ready to draw.
//
// `step` fixes an element's place in an authored sequence instead (STAGGER_MS apart, as in
// Arrive), for an element that follows an Arrive sequence. Leave it out everywhere else.

const MAX_WAIT = 600;

let observer = null;
let preparer = null;
// The earliest the next element may start, on performance.now()'s clock.
let nextStart = 0;

// next/image loads pictures lazily, which leaves the browser to choose when, and on a fast scroll
// that could be after the card had started to fade in. Loading them a window early, and decoding
// them off the main thread, means the card's first frame already has its picture.
function prepare(el) {
    for (const img of el.querySelectorAll('img')) {
        if (img.loading === 'lazy') img.loading = 'eager';
        img.decode?.().catch(() => {});
    }
}

function getPreparer() {
    if (preparer) return preparer;
    preparer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                preparer.unobserve(entry.target);
                if (entry.target.dataset.reveal === 'hidden') prepare(entry.target);
            }
        },
        // A whole window above and below it, for scrolling either way.
        { rootMargin: '100% 0px' },
    );
    return preparer;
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
            const now = performance.now();
            for (const el of arriving) {
                observer.unobserve(el);
                preparer?.unobserve(el);
                const step = Number(el.dataset.revealStep);
                let delay;
                if (step > 0) {
                    delay = step * STAGGER_MS;
                } else {
                    const start = Math.min(Math.max(now, nextStart), now + MAX_WAIT);
                    nextStart = start + STAGGER_MS;
                    delay = Math.round(start - now);
                }
                // A transition delay, not a timer: the browser holds the start itself, so the
                // element doesn't depend on the page's script running on time once it's set.
                if (delay > 0) el.style.transitionDelay = `${delay}ms`;
                el.dataset.reveal = 'shown';
            }
        },
        { rootMargin: '0px' },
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
        // The preparer first: for an element already in view, its pictures are asked for before
        // it is shown.
        const prep = getPreparer();
        const io = getObserver();
        prep.observe(el);
        io.observe(el);
        return () => {
            prep.unobserve(el);
            io.unobserve(el);
        };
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
