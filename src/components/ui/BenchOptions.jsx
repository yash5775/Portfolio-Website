'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

// "On the bench", four ways, with a switcher above them to compare them on the page itself.
// Once one is chosen, the others and the switcher go.
//
// `tools`: { name, group, about, glyph }. `glyph` is the logo drawn on the server (ToolGlyph),
// sized by whatever holds it. Styles are in app/motion/stack/stack.css.

const LABEL = 'font-mono text-xs md:text-sm uppercase tracking-widest';
const EASE_OUT = [0.23, 1, 0.32, 1];

const OPTIONS = [
    { key: 'ticker', label: 'Ticker', Component: BenchTicker },
    { key: 'index', label: 'Index', Component: BenchIndex },
    { key: 'keys', label: 'Keys', Component: BenchKeys },
    { key: 'poster', label: 'Poster', Component: BenchPoster },
];

export default function BenchOptions({ tools }) {
    const [choice, setChoice] = useState(OPTIONS[0].key);

    // ?bench=keys opens on that option, and the address follows the switcher, so a reload or a
    // shared link shows the same one.
    useEffect(() => {
        const asked = new URLSearchParams(window.location.search).get('bench');
        if (OPTIONS.some((option) => option.key === asked)) setChoice(asked);
    }, []);

    const choose = (key) => {
        setChoice(key);
        const url = new URL(window.location.href);
        url.searchParams.set('bench', key);
        window.history.replaceState(window.history.state, '', url);
    };

    const { Component } = OPTIONS.find((option) => option.key === choice);

    return (
        <div>
            <div className="mb-8 md:mb-10 flex flex-wrap items-center gap-x-5 gap-y-3">
                <p id="bench-options-label" className={`${LABEL} text-ink/50`}>
                    Preview a layout
                </p>
                <div role="group" aria-labelledby="bench-options-label" className="flex flex-wrap gap-2">
                    {OPTIONS.map((option, i) => {
                        const on = option.key === choice;
                        return (
                            <button
                                key={option.key}
                                type="button"
                                aria-pressed={on}
                                onClick={() => choose(option.key)}
                                className={`${LABEL} rounded-full border px-4 py-2 transition-colors duration-200 ${
                                    on ? 'border-transparent bg-[#cced00] text-black' : 'border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink'
                                }`}
                            >
                                <span className={`mr-2 ${on ? 'text-black/50' : 'text-ink/40'}`}>{i + 1}</span>
                                {option.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={choice}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: EASE_OUT }}
                >
                    <Component tools={tools} />
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

// 1. Ticker: the names in two rows of oversized type, sliding past in opposite directions,
// one row in the page's bold sans and one in its serif italic, as the headings mix them. A row
// stops while the pointer is on it. With reduced motion the rows stand still and wrap.
function BenchTicker({ tools }) {
    const half = Math.ceil(tools.length / 2);
    const rows = [tools.slice(0, half), tools.slice(half)];

    return (
        <div className="tk -mx-4 md:-mx-12 lg:-mx-20">
            <ul className="sr-only">
                {tools.map((tool) => (
                    <li key={tool.name}>{tool.name}</li>
                ))}
            </ul>
            {rows.map((row, r) => (
                <div key={r} className="tk-row" data-dir={r ? 'right' : 'left'} aria-hidden="true">
                    {/* Two copies side by side: sliding by one copy's width loops without a seam. */}
                    <div className="tk-track" style={{ '--tk-time': `${row.length * 7}s` }}>
                        {[0, 1].map((copy) => (
                            <div key={copy} className="tk-copy">
                                {row.map((tool) => (
                                    <span key={tool.name} className={`tk-item ${r ? 'font-serif italic font-light' : 'font-bold'}`}>
                                        <span className="tk-glyph">{tool.glyph}</span>
                                        {tool.name}
                                    </span>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

// 2. Index: a numbered list in large type, with what each tool is and the resume group it is in.
// With a mouse, a lime tile carrying the logo follows the pointer down the list, and the other
// rows step back. On touch the logo sits beside the name instead.
function BenchIndex({ tools }) {
    const list = useRef(null);
    const [active, setActive] = useState(null);
    const reduce = useReducedMotion();

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    // Critically damped: it catches up with the pointer without swinging past it.
    const sx = useSpring(x, { stiffness: 300, damping: 35 });
    const sy = useSpring(y, { stiffness: 300, damping: 35 });
    const transform = useMotionTemplate`translate3d(${reduce ? x : sx}px, ${reduce ? y : sy}px, 0) translate(1.5rem, -50%)`;

    const follow = (event) => {
        if (event.pointerType !== 'mouse') return;
        const box = list.current.getBoundingClientRect();
        x.set(event.clientX - box.left);
        y.set(event.clientY - box.top);
    };

    return (
        <ul
            ref={list}
            className="ix relative border-t border-ink/10"
            data-active={active ? '' : undefined}
            onPointerMove={follow}
            onPointerLeave={() => setActive(null)}
        >
            {tools.map((tool, i) => (
                <motion.li
                    key={tool.name}
                    className="ix-row grid grid-cols-[2.25rem_1fr] md:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)_11rem] items-baseline gap-x-4 gap-y-2 border-b border-ink/10 py-5 md:py-7"
                    data-on={active === tool.name || undefined}
                    onPointerEnter={(event) => {
                        if (event.pointerType !== 'mouse') return;
                        // Jump the tile to the first row it meets, rather than sliding in from 0,0.
                        if (!active) {
                            sx.jump(x.get());
                            sy.jump(y.get());
                        }
                        setActive(tool.name);
                    }}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                    transition={{ duration: 0.6, ease: EASE_OUT, delay: Math.min(i, 6) * 0.04 }}
                >
                    <span className="font-mono text-sm text-ink/40">{String(i + 1).padStart(2, '0')}</span>
                    <span className="ix-name flex items-center gap-3 text-4xl md:text-6xl font-bold leading-none tracking-tight text-ink">
                        <span className="size-8 shrink-0 text-ink/70 md:hidden">{tool.glyph}</span>
                        {tool.name}
                    </span>
                    <span className="col-start-2 md:col-start-auto max-w-md text-base md:text-lg leading-snug text-ink/60">{tool.about}</span>
                    <span className={`${LABEL} hidden md:block text-right text-ink/50`}>{tool.group}</span>
                </motion.li>
            ))}

            {/* The tile: it follows the pointer (outer layer) and appears and goes (inner layer). */}
            <motion.li aria-hidden="true" className="ix-tile pointer-events-none absolute left-0 top-0 z-10" style={{ transform }}>
                <motion.div
                    className="relative size-32 rounded-3xl bg-[#cced00] text-black shadow-[0_24px_48px_-24px_var(--shadow)]"
                    initial={false}
                    animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.85 }}
                    transition={{ type: 'spring', duration: 0.35, bounce: 0 }}
                >
                    {tools.map((tool) => (
                        <span key={tool.name} className="ix-tile-glyph" data-on={active === tool.name || undefined}>
                            {tool.glyph}
                        </span>
                    ))}
                </motion.div>
            </motion.li>
        </ul>
    );
}

// 3. Keys: each tool is a key on a keyboard deck, sized by its name like a real board's wider
// keys. Pressing one turns it lime and the screen above types its name out, then says what it is.
function BenchKeys({ tools }) {
    const [pressed, setPressed] = useState(null);
    const current = tools.find((tool) => tool.name === pressed);

    return (
        <div className="kb rounded-3xl border border-ink/[0.06] bg-panel p-3 md:p-5">
            <div className="kb-screen rounded-2xl bg-window px-5 py-4 md:px-7 md:py-6" aria-live="polite">
                {current ? (
                    <div key={current.name}>
                        <p className="kb-line text-lg md:text-2xl text-ink">
                            <span aria-hidden="true" className="mr-3 text-accent">
                                &gt;
                            </span>
                            <span className="kb-typed" style={{ '--n': current.name.length }}>
                                {current.name}
                            </span>
                            <span aria-hidden="true" className="kb-caret" />
                        </p>
                        <p className="kb-about mt-2 text-base md:text-lg text-ink/60" style={{ '--n': current.name.length }}>
                            <span className={`${LABEL} mr-3 text-ink/40`}>{current.group}</span>
                            {current.about}
                        </p>
                    </div>
                ) : (
                    <div>
                        <p className="kb-line text-lg md:text-2xl text-ink/40">
                            <span aria-hidden="true" className="mr-3 text-accent">
                                &gt;
                            </span>
                            Press a key
                            <span aria-hidden="true" className="kb-caret" />
                        </p>
                        <p className="mt-2 text-base md:text-lg text-ink/40">{tools.length} keys, one for each tool.</p>
                    </div>
                )}
            </div>

            <ul className="kb-keys mt-3 md:mt-5">
                {tools.map((tool) => {
                    const units = tool.name.length <= 6 ? 1 : tool.name.length <= 11 ? 1.5 : 2;
                    return (
                        <li key={tool.name} style={{ '--u': units }}>
                            <button
                                type="button"
                                aria-pressed={pressed === tool.name}
                                onClick={() => setPressed(tool.name)}
                                className="kb-key rounded-2xl"
                            >
                                <span aria-hidden="true" className="kb-side" />
                                <span className="kb-cap">
                                    <span className="kb-glyph">{tool.glyph}</span>
                                    <span className="kb-legend">{tool.name}</span>
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

// 4. Poster: the eleven names as one sentence in poster-size type, alternating the page's two
// voices, each word rising out of a mask in turn. Pointing at a name (or tapping, or tabbing to
// it) lights it up and the line below says what it is.
function BenchPoster({ tools }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
    const [active, setActive] = useState(null);
    // The masks only matter while the words rise; after that they would clip the focus ring.
    const [settled, setSettled] = useState(false);
    const current = tools.find((tool) => tool.name === active);

    return (
        <div>
            <p
                ref={ref}
                className="po text-[clamp(2.25rem,6vw,6rem)] leading-[1.05] tracking-tight text-ink"
                data-active={active ? '' : undefined}
                data-settled={settled || undefined}
                onPointerLeave={(event) => event.pointerType === 'mouse' && setActive(null)}
                onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setActive(null)}
            >
                {tools.map((tool, i) => {
                    const last = i === tools.length - 1;
                    return (
                        <Fragment key={tool.name}>
                            {last && <span className="po-and font-serif italic font-light text-ink/40">and </span>}
                            <span className="po-mask">
                                <motion.span
                                    className="inline-block"
                                    initial={{ y: '110%' }}
                                    animate={inView ? { y: '0%' } : undefined}
                                    transition={{ duration: 0.75, ease: [0.33, 1, 0.68, 1], delay: i * 0.05 }}
                                    onAnimationComplete={last ? () => setSettled(true) : undefined}
                                >
                                    <button
                                        type="button"
                                        className={`po-name ${i % 2 ? 'font-serif italic font-light' : 'font-bold'}`}
                                        data-on={active === tool.name || undefined}
                                        onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(tool.name)}
                                        onFocus={() => setActive(tool.name)}
                                        onClick={() => setActive(tool.name)}
                                    >
                                        <span className="po-glyph">{tool.glyph}</span>
                                        {tool.name}
                                    </button>
                                    <span className="text-ink/30">{last ? '.' : i === tools.length - 2 ? '' : ','}</span>
                                </motion.span>
                            </span>{' '}
                        </Fragment>
                    );
                })}
            </p>

            <div
                className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-[14rem_1fr] gap-2 md:gap-8 border-t border-ink/10 pt-5 min-h-[6rem]"
                aria-live="polite"
            >
                <p className={`${LABEL} ${current ? 'text-accent' : 'text-ink/50'}`}>{current ? current.group : `${tools.length} tools`}</p>
                <p className={`text-lg md:text-xl leading-relaxed ${current ? 'text-ink/80' : 'text-ink/50'}`}>
                    {current ? current.about : 'Point at a name, or tap one, to see what it is.'}
                </p>
            </div>
        </div>
    );
}
