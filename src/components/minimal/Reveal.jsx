'use client';

import { useEffect, useRef } from 'react';
import { STAGGER_MS } from './Arrive';
import { startReveals } from './revealEngine';

// Brings its content in once, the first time it comes into view, with exactly the hero's arrival
// (app/minimal/minimal.css, "Arrive"). For content already on screen when the page opens, use
// Arrive.
//
// Built to look the same however fast the page is scrolled:
// - The arrival is timed, never tied to the scroll: once it starts, it runs its full course.
// - One IntersectionObserver for the whole page (revealEngine.js) flips the element's data-reveal
//   attribute itself, so it starts in the frame the element arrives, without waiting for React to
//   re-render. It is started by an inline script before React (RevealScript.jsx), so content
//   already on screen arrives with the first paint; this component only hands it elements React
//   adds later, or starts it if the script never ran.
// - It starts as the element's top reaches the bottom of the window, as apple.com's do, so the
//   reader doesn't scroll past an empty space waiting for it.
// - Elements that arrive close together go in reading order STAGGER_MS apart, as the hero's
//   heading, text, buttons and picture do.
// - A window before that, a second observer has its pictures loaded and decoded, so even a fast
//   scroll doesn't bring a card in before its picture is ready to draw.
//
// Keep each Reveal to one piece, as the hero's are (a heading, a line of text, a row of buttons, a
// picture), rather than a whole card: small pieces are quick for the browser to start animating.
//
// `step` fixes an element's place in an authored sequence instead (STAGGER_MS apart, as in
// Arrive), for an element that follows an Arrive sequence. Leave it out everywhere else.

let preparer = null;

// next/image loads pictures lazily, which leaves the browser to choose when, and on a fast scroll
// that could be after the card had started to come in. Loading them a window early, and decoding
// them off the main thread, means the card's first frame already has its picture.
function prepare(el) {
    for (const img of el.querySelectorAll('img')) {
        if (img.loading === 'lazy') img.loading = 'eager';
        img.decode?.().catch(() => {});
    }
}

function getPreparer() {
    if (preparer) return preparer;
    if (typeof IntersectionObserver === 'undefined') return null;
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

export default function Reveal({ as: Tag = 'div', step = 0, className, children, ...rest }) {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const prep = getPreparer();
        const reveals = startReveals(STAGGER_MS);
        prep?.observe(el);
        reveals.observe(el);
        return () => {
            prep?.unobserve(el);
            reveals.unobserve(el);
        };
    }, []);

    // suppressHydrationWarning: the inline script may already have shown this element (its
    // data-reveal and stagger delay) before React adopts the page. React leaves them as they are.
    return (
        <Tag
            ref={ref}
            data-reveal="hidden"
            data-reveal-step={step || undefined}
            className={className}
            suppressHydrationWarning
            {...rest}
        >
            {children}
        </Tag>
    );
}
