'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Chevron from './Chevron';
import '@/app/minimal/highlights.css';

// apple.com's "Get the highlights" gallery: one wide slide at a time with the next one peeking in,
// and a row of dots under it that plays through them. The current dot stretches into a bar that
// fills while its slide is up, then the next slide comes in. It plays only while the gallery is on
// screen, stops for good once the visitor scrolls it by hand, and waits for Play when the visitor
// asks for reduced motion. Each figure gets a black slide of its own, as on a keynote.
//
// Each item is { value, label } and may carry `eyebrow` (its project), `href` (that project's page)
// and `tone` (the project's light colour, projects.js `shelf.top`, for its name on the slide).

const SLIDE_MS = 5000;

export default function Highlights({ id, label, items }) {
    const rootRef = useRef(null);
    const trackRef = useRef(null);
    const pending = useRef(null);
    const [index, setIndex] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [ended, setEnded] = useState(false);
    const [visible, setVisible] = useState(false);
    const count = items.length;

    // Plays on its own unless the visitor asks for reduced motion.
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- the setting is only known in the browser
        setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }, []);

    // On screen and in a visible tab: only then does the bar fill.
    useEffect(() => {
        const root = rootRef.current;
        let inView = false;
        const update = () => setVisible(inView && !document.hidden);
        const observer = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            update();
        }, { threshold: 0.5 });
        observer.observe(root);
        document.addEventListener('visibilitychange', update);
        return () => {
            observer.disconnect();
            document.removeEventListener('visibilitychange', update);
        };
    }, []);

    // The slide most in view is the current one. While a dot's slide is on its way, the slides it
    // passes don't count.
    useEffect(() => {
        const track = trackRef.current;
        const slides = [...track.children];
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    const at = slides.indexOf(entry.target);
                    if (pending.current !== null && at !== pending.current) continue;
                    pending.current = null;
                    setIndex(at);
                }
            },
            { root: track, threshold: 0.6 },
        );
        slides.forEach((slide) => observer.observe(slide));
        return () => observer.disconnect();
    }, [count]);

    // Scrolling by hand (a swipe, a sideways wheel, the arrow keys) takes over from the autoplay.
    useEffect(() => {
        const track = trackRef.current;
        const stop = () => setPlaying(false);
        const wheel = (event) => {
            if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) stop();
        };
        const key = (event) => {
            if (['ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'].includes(event.key)) stop();
        };
        track.addEventListener('pointerdown', stop);
        track.addEventListener('touchstart', stop, { passive: true });
        track.addEventListener('wheel', wheel, { passive: true });
        track.addEventListener('keydown', key);
        return () => {
            track.removeEventListener('pointerdown', stop);
            track.removeEventListener('touchstart', stop);
            track.removeEventListener('wheel', wheel);
            track.removeEventListener('keydown', key);
        };
    }, []);

    const goTo = useCallback((next) => {
        const track = trackRef.current;
        const slide = track?.children[next];
        if (!slide) return;
        const inset = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        pending.current = next;
        window.setTimeout(() => {
            if (pending.current === next) pending.current = null;
        }, 1200);
        setIndex(next);
        track.scrollTo({ left: slide.offsetLeft - inset, behavior: reduce ? 'auto' : 'smooth' });
    }, []);

    const advance = () => {
        if (index < count - 1) goTo(index + 1);
        else setEnded(true);
    };

    const toggle = () => {
        if (ended) {
            setEnded(false);
            setPlaying(true);
            goTo(0);
            return;
        }
        setPlaying((value) => !value);
    };

    const running = playing && visible && !ended;
    const buttonLabel = ended ? 'Play the highlights again' : playing ? 'Pause the highlights' : 'Play the highlights';

    return (
        <div ref={rootRef}>
            <ul ref={trackRef} id={id} aria-label={label} className="a-spot-track">
                {items.map((item, i) => (
                    <li
                        key={`${item.eyebrow ?? ''}${item.value}${item.label}`}
                        className="a-spot-slide corner-continuous"
                        aria-label={`${i + 1} of ${count}`}
                        style={item.tone ? { '--a-spot-tone': item.tone } : undefined}
                    >
                        {item.eyebrow && <p className="a-spot-eyebrow">{item.eyebrow}</p>}
                        <p>
                            <span className="a-spot-value">{item.value}</span>
                            <span className="a-spot-label">{item.label}</span>
                        </p>
                        {item.href && (
                            <Link href={item.href} className="a-spot-link">
                                Learn more<span className="sr-only"> about {item.eyebrow}</span>
                                <Chevron />
                            </Link>
                        )}
                    </li>
                ))}
            </ul>

            <div className="a-spot-controls">
                <div className="a-spot-dots" role="group" aria-label="Highlights">
                    {items.map((item, i) => (
                        <button
                            key={`${item.eyebrow ?? ''}${item.value}${item.label}`}
                            type="button"
                            className="a-spot-dot"
                            aria-label={`Show highlight ${i + 1} of ${count}`}
                            aria-current={i === index ? 'true' : undefined}
                            onClick={() => {
                                setEnded(false);
                                goTo(i);
                            }}
                        >
                            {/* Only the current dot has a bar, so each slide's starts empty. Pausing
                                holds it where it is. */}
                            <span className="a-spot-dot-track">
                                {i === index && (
                                    <span
                                        className="a-spot-dot-fill"
                                        style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: running ? 'running' : 'paused' }}
                                        onAnimationEnd={advance}
                                    />
                                )}
                            </span>
                        </button>
                    ))}
                </div>
                <button type="button" className="a-spot-play" aria-label={buttonLabel} onClick={toggle}>
                    {ended ? <ReplayIcon /> : playing ? <PauseIcon /> : <PlayIcon />}
                </button>
            </div>
        </div>
    );
}

function PauseIcon() {
    return (
        <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
            <rect x="1" y="1" width="4" height="14" rx="1.25" fill="currentColor" />
            <rect x="9" y="1" width="4" height="14" rx="1.25" fill="currentColor" />
        </svg>
    );
}

function PlayIcon() {
    return (
        <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden="true">
            <path d="M2 2.2v11.6c0 .9 1 1.5 1.8 1l9.4-5.8c.7-.5.7-1.5 0-2L3.8 1.2C3 .7 2 1.3 2 2.2Z" fill="currentColor" />
        </svg>
    );
}

function ReplayIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M3.2 9a5.8 5.8 0 1 0 1.9-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M4.6 1.6v3.6h3.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
