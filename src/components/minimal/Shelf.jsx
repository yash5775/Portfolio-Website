'use client';

import { useEffect, useRef, useState } from 'react';
import Chevron from './Chevron';

// The Apple Store's shelf: a row of cards that scrolls sideways, starting in line with the page
// content and running off the right edge, with two round paddles under its right end that page
// through it, greyed out at either end. Children are the cards, each an <li>.
//
// Cards that aren't links leave nothing to tab to, so `focusable` makes the row itself
// focusable then, and it can still be scrolled with the arrow keys.
//
// `align="site"` lines the row up with the rest of the site's pages (a 1200px column) instead of
// the store's 1180px, for a shelf under a heading in that column.
export default function Shelf({ id, label, focusable = false, align = 'store', className = '', children }) {
    const scrollerRef = useRef(null);
    const [atStart, setAtStart] = useState(true);
    const [atEnd, setAtEnd] = useState(false);

    useEffect(() => {
        const scroller = scrollerRef.current;
        if (!scroller) return;
        const update = () => {
            const max = scroller.scrollWidth - scroller.clientWidth;
            setAtStart(scroller.scrollLeft <= 1);
            setAtEnd(scroller.scrollLeft >= max - 1);
        };
        // The observer also reports once straight away, which sets the paddles on load.
        const observer = new ResizeObserver(update);
        observer.observe(scroller);
        scroller.addEventListener('scroll', update, { passive: true });
        return () => {
            observer.disconnect();
            scroller.removeEventListener('scroll', update);
        };
    }, []);

    // Moves by as many whole cards as fit, so a press never leaves a card cut in half.
    const page = (direction) => {
        const scroller = scrollerRef.current;
        const card = scroller?.querySelector(':scope > li');
        if (!card) return;
        const gap = parseFloat(getComputedStyle(scroller).columnGap) || 0;
        const inset = parseFloat(getComputedStyle(scroller).scrollPaddingLeft) || 0;
        const step = card.offsetWidth + gap;
        const perPage = Math.max(1, Math.floor((scroller.clientWidth - 2 * inset + gap) / step));
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        scroller.scrollBy({ left: direction * perPage * step, behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    return (
        <div className={`${align === 'site' ? 'a-shelf-site' : ''} ${className}`.trim() || undefined}>
            <ul ref={scrollerRef} id={id} aria-label={label} tabIndex={focusable ? 0 : undefined} className="a-shelf">
                {children}
            </ul>
            {/* a-cascade-item: in an a-cascade Reveal, the paddles arrive with the first card. */}
            <div className="a-shelf-paddles a-cascade-item">
                <button type="button" className="a-paddle" aria-controls={id} aria-disabled={atStart} onClick={() => !atStart && page(-1)}>
                    <Chevron direction="previous" />
                    <span className="sr-only">Previous</span>
                </button>
                <button type="button" className="a-paddle" aria-controls={id} aria-disabled={atEnd} onClick={() => !atEnd && page(1)}>
                    <Chevron />
                    <span className="sr-only">Next</span>
                </button>
            </div>
        </div>
    );
}
