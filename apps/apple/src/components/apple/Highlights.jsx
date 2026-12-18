'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

function PaddleIcon({ direction }) {
    return (
        <svg width="10" height="16" viewBox="0 0 10 16" fill="none" aria-hidden="true">
            <path
                d={direction === 'previous' ? 'M8 1.5 1.5 8 8 14.5' : 'M2 1.5 8.5 8 2 14.5'}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

// apple.com's "Get the highlights": cards in a row that scrolls sideways, with round paddles
// under it that page through, greyed out at either end. Each item is { value, label } and can
// carry an `eyebrow` (the project) and an `href` (its page). Cards without links make the row
// itself focusable, so it can still be scrolled with the arrow keys.
export default function Highlights({ id, label, items, cardClassName = 'bg-(--a-tile)' }) {
    const scrollerRef = useRef(null);
    const [atStart, setAtStart] = useState(true);
    const [atEnd, setAtEnd] = useState(false);
    const linked = items.some((item) => item.href);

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
        const card = scroller?.querySelector('li');
        if (!card) return;
        const step = card.offsetWidth + 20;
        const perPage = Math.max(1, Math.floor((scroller.clientWidth - 44) / step));
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        scroller.scrollBy({ left: direction * perPage * step, behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    return (
        <div>
            <ul
                ref={scrollerRef}
                id={id}
                aria-label={label}
                tabIndex={linked ? undefined : 0}
                className="a-gallery pb-1"
            >
                {items.map((item) => {
                    const content = (
                        <>
                            {item.eyebrow && <p className="a-caption font-semibold text-(--a-text-2)">{item.eyebrow}</p>}
                            <p className="mt-auto">
                                <span className="a-gallery-value block">{item.value}</span>
                                <span className="a-subhead mt-2 block text-(--a-text-2)">{item.label}</span>
                            </p>
                            {item.href && (
                                <span className="a-body a-link mt-6 inline-flex items-center">
                                    Learn more
                                    <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true" className="ml-1">
                                        <path d="M1 1l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                            )}
                        </>
                    );
                    return (
                        <li key={`${item.eyebrow ?? ''}${item.value}${item.label}`} className={`a-gallery-card a-tile corner-continuous flex ${cardClassName}`}>
                            {item.href ? (
                                <Link href={item.href} className="a-tile flex w-full flex-col p-8 md:p-10">
                                    {content}
                                </Link>
                            ) : (
                                <div className="flex w-full flex-col p-8 md:p-10">{content}</div>
                            )}
                        </li>
                    );
                })}
            </ul>
            <div className="mx-auto mt-6 flex max-w-[1200px] justify-end gap-4 px-[22px]">
                <button type="button" className="a-paddle" aria-controls={id} aria-disabled={atStart} onClick={() => !atStart && page(-1)}>
                    <PaddleIcon direction="previous" />
                    <span className="sr-only">Previous</span>
                </button>
                <button type="button" className="a-paddle" aria-controls={id} aria-disabled={atEnd} onClick={() => !atEnd && page(1)}>
                    <PaddleIcon direction="next" />
                    <span className="sr-only">Next</span>
                </button>
            </div>
        </div>
    );
}
