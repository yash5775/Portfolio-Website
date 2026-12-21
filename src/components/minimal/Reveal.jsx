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
// - It starts as the element reaches the window, so the reader doesn't scroll past an empty
//   space waiting for it.
// - Half a window before that, a second observer prepares it: data-reveal-ready gives it its
//   own layer (will-change) and its pictures are decoded, so the fade's first frames aren't
//   spent painting and decoding, which Safari shows as a faint card that then pops in. The
//   mark comes off when the fade ends: a layer kept for every card would only cost memory.
//
// `step` fixes an element's place in an authored sequence instead (STAGGER_MS apart, as in
// Arrive), for an element that follows an Arrive sequence. Leave it out everywhere else.

const BATCH_STAGGER = 60;
const MAX_BATCH_STAGGER = 240;

let observer = null;
let preparer = null;

// Gives the element its own layer, and has its pictures decoded off the main thread, so they're
// ready before the card is first drawn instead of being decoded while it fades in.
function prepare(el) {
    if ('revealReady' in el.dataset) return;
    el.dataset.revealReady = '';
    for (const img of el.querySelectorAll('img')) img.decode?.().catch(() => {});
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
        // Half a window above and below it, for scrolling either way.
        { rootMargin: '50% 0px' },
    );
    return preparer;
}

// Waits on the fade itself rather than transitionend: Chrome can send a transitionend as a fade
// moves to the GPU, long before it ends. A fade that is cancelled, or never ran (nothing to
// animate), releases at once.
function release(el) {
    if (!('revealReady' in el.dataset)) return;
    const done = () => delete el.dataset.revealReady;
    const fade = el.getAnimations?.().find((animation) => animation.transitionProperty === 'opacity');
    if (fade) fade.finished.then(done, done);
    else done();
}

// An element scrolled past too fast to be prepared gets its layer with the fade. In WebKit a
// delayed fade (the second and third card of a row) on an element without its own layer stood
// still while the main thread was busy, then the card appeared at once.
function show(el, delay) {
    preparer?.unobserve(el);
    prepare(el);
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
            // After the loop, so the browser works out the new styles once for the whole row.
            arriving.forEach(release);
        },
        // Starts as the element's top reaches the bottom of the window, as apple.com's do: the
        // fade is under way as the card comes into sight, instead of an empty space arriving first.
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
        // The preparer first: for an element already in view, it is marked before it is shown.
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
