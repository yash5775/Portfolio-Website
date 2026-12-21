'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import AppearanceMenu from './AppearanceMenu';
import { minimalPath, navItems } from './content';

const EASE_OUT = [0.23, 1, 0.32, 1];

// Smooth scroll for in-page links only (the page itself has no scroll-behavior: smooth, see
// minimal.css). Waits a frame so a closing menu has given the page its scrolling back, and moves
// keyboard focus to the section, as following a link should.
function scrollToSection(event, hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        target.focus({ preventScroll: true });
    });
}

function NavLink({ item, className, onClick, linkRef, pathname }) {
    if (item.external) {
        return (
            <a ref={linkRef} href={item.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
                {item.title}
                <span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
        );
    }
    if (item.href.startsWith('#')) {
        return (
            <a
                ref={linkRef}
                href={item.href}
                className={className}
                onClick={(event) => {
                    onClick?.();
                    scrollToSection(event, item.href);
                }}
            >
                {item.title}
            </a>
        );
    }
    return (
        <Link ref={linkRef} href={item.href} className={className} onClick={onClick} aria-current={pathname === item.href ? 'page' : undefined}>
            {item.title}
        </Link>
    );
}

// apple.com's global bar: translucent over the content, 48px tall. On phones the links move
// into a full-screen menu that drops down from the bar.
export default function AppleNav() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);
    const buttonRef = useRef(null);
    // MotionConfig's reducedMotion skips x/y/scale but not a transform string, so the menu items
    // drop their 8px slide here and only fade. The menu renders after a tap, never on the server.
    const reduceMotion = useReducedMotion();
    const itemStart = reduceMotion ? 'translateY(0px)' : 'translateY(-8px)';
    const firstLinkRef = useRef(null);

    // Close the menu after moving to another page.
    useEffect(() => setOpen(false), [pathname]);

    useEffect(() => {
        if (!open) return;
        const root = document.documentElement;
        const previousOverflow = root.style.overflow;
        root.style.overflow = 'hidden';
        firstLinkRef.current?.focus();

        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                setOpen(false);
                buttonRef.current?.focus();
            }
        };
        // The menu is for phones only: close it if the window grows to desktop width.
        const desktop = window.matchMedia('(min-width: 768px)');
        const onResize = () => desktop.matches && setOpen(false);

        window.addEventListener('keydown', onKeyDown);
        desktop.addEventListener('change', onResize);
        return () => {
            root.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKeyDown);
            desktop.removeEventListener('change', onResize);
        };
    }, [open]);

    return (
        <header data-open={open} className="a-nav fixed inset-x-0 top-0 z-50">
            <nav aria-label="Main" className="mx-auto flex h-12 max-w-[1024px] items-center justify-between pl-[22px] pr-2 md:px-[22px]">
                <Link href={minimalPath()} className="text-[17px] font-semibold tracking-[-0.022em]" aria-current={pathname === minimalPath() ? 'page' : undefined}>
                    Yash Chaniyara
                </Link>

                {/* Links, then the Appearance button, spaced like the links (its 44px target
                    reaches past its symbol), then the phone menu button. */}
                <div className="flex items-center md:gap-9">
                    <ul className="hidden items-center gap-9 md:flex">
                        {navItems.map((item) => (
                            <li key={item.title}>
                                <NavLink item={item} pathname={pathname} className="a-nav-link py-4" />
                            </li>
                        ))}
                    </ul>

                    <AppearanceMenu />

                    <button
                        ref={buttonRef}
                        type="button"
                        className="relative h-11 w-11 md:hidden"
                        aria-label={open ? 'Close menu' : 'Menu'}
                        aria-expanded={open}
                        aria-controls="apple-menu"
                        onClick={() => setOpen((value) => !value)}
                    >
                        <span className="a-menu-line" aria-hidden="true" />
                        <span className="a-menu-line" aria-hidden="true" />
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id="apple-menu"
                        className="fixed inset-x-0 bottom-0 top-12 overflow-y-auto bg-(--a-bg) md:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, transition: { duration: 0.2, ease: EASE_OUT } }}
                        exit={{ opacity: 0, transition: { duration: 0.15, ease: EASE_OUT } }}
                    >
                        <ul className="flex flex-col gap-1 px-12 pb-10 pt-6">
                            {navItems.map((item, index) => (
                                <motion.li
                                    key={item.title}
                                    initial={{ opacity: 0, transform: itemStart }}
                                    animate={{ opacity: 1, transform: 'translateY(0px)' }}
                                    transition={{ duration: 0.3, ease: EASE_OUT, delay: 0.04 + index * 0.04 }}
                                >
                                    <NavLink
                                        item={item}
                                        pathname={pathname}
                                        linkRef={index === 0 ? firstLinkRef : undefined}
                                        onClick={() => setOpen(false)}
                                        className="block py-2 text-[28px] font-semibold leading-[1.14286] tracking-[0.007em]"
                                    />
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
