'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { chooseAppearance, readChoice, subscribeAppearance } from './appearance';

// The nav's Appearance button and its menu: Light, Dark or Auto, as in macOS's Appearance
// setting (appearance.js). The button wears Apple's appearance symbol, a circle half filled,
// whatever the choice, so it never has to wait for the saved choice to draw.
//
// The menu is a translucent material, like a Mac menu. It renders outside the nav bar: the
// bar's own blur would stop a blur inside it from reaching the page below. It opens from the
// button and scales from that corner; with reduced motion it only fades.

const EASE_OUT = [0.23, 1, 0.32, 1];

function AppearanceIcon(props) {
    return (
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" {...props}>
            <circle cx="8" cy="8" r="6.4" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M8 1.6a6.4 6.4 0 0 0 0 12.8Z" fill="currentColor" />
        </svg>
    );
}

function SunIcon(props) {
    return (
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" {...props}>
            <circle cx="8" cy="8" r="2.9" />
            <path d="M8 1.4v1.5M8 13.1v1.5M1.4 8h1.5M13.1 8h1.5M3.33 3.33l1.06 1.06M11.61 11.61l1.06 1.06M3.33 12.67l1.06-1.06M11.61 4.39l1.06-1.06" />
        </svg>
    );
}

function MoonIcon(props) {
    return (
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" {...props}>
            <path d="M13.6 9.9A5.9 5.9 0 0 1 6.1 2.4a5.9 5.9 0 1 0 7.5 7.5Z" />
        </svg>
    );
}

function CheckIcon(props) {
    return (
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <path d="m3.5 8.4 2.9 2.9 6.1-6.6" />
        </svg>
    );
}

const CHOICES = [
    { value: 'light', label: 'Light', Icon: SunIcon },
    { value: 'dark', label: 'Dark', Icon: MoonIcon },
    { value: 'auto', label: 'Auto', Icon: AppearanceIcon },
];

export default function AppearanceMenu() {
    // null on the server and while the page loads: the saved choice is only known in the browser.
    const choice = useSyncExternalStore(subscribeAppearance, readChoice, () => null);
    const [open, setOpen] = useState(false);
    // Where the menu sits: under the button, its right edge on the symbol's right edge.
    const [anchor, setAnchor] = useState(null);
    const buttonRef = useRef(null);
    const menuRef = useRef(null);
    const itemRefs = useRef([]);
    const reduceMotion = useReducedMotion();
    const menuId = useId();

    const place = () => {
        const box = buttonRef.current.getBoundingClientRect();
        const symbol = buttonRef.current.querySelector('svg').getBoundingClientRect();
        setAnchor({ top: box.bottom + 2, right: window.innerWidth - symbol.right });
    };

    const close = (refocus) => {
        setOpen(false);
        if (refocus) buttonRef.current?.focus();
    };

    useEffect(() => {
        if (!open) return undefined;
        // Start on the current choice, as a Mac menu does.
        const current = CHOICES.findIndex((item) => item.value === readChoice());
        itemRefs.current[Math.max(current, 0)]?.focus();

        const onPointerDown = (event) => {
            if (menuRef.current?.contains(event.target) || buttonRef.current?.contains(event.target)) return;
            setOpen(false);
        };
        const onKeyDown = (event) => {
            if (event.key !== 'Escape') return;
            event.preventDefault();
            setOpen(false);
            buttonRef.current?.focus();
        };
        document.addEventListener('pointerdown', onPointerDown);
        document.addEventListener('keydown', onKeyDown);
        window.addEventListener('resize', place);
        return () => {
            document.removeEventListener('pointerdown', onPointerDown);
            document.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('resize', place);
        };
    }, [open]);

    // Arrow keys move through the choices and wrap; Home and End jump to the ends. Tab leaves.
    const onMenuKeyDown = (event) => {
        const items = itemRefs.current.filter(Boolean);
        const at = items.indexOf(document.activeElement);
        const go = (index) => {
            event.preventDefault();
            items[(index + items.length) % items.length]?.focus();
        };
        if (event.key === 'ArrowDown') go(at + 1);
        else if (event.key === 'ArrowUp') go(at - 1);
        else if (event.key === 'Home') go(0);
        else if (event.key === 'End') go(items.length - 1);
        else if (event.key === 'Tab') setOpen(false);
    };

    const toggle = () => {
        if (!open) place();
        setOpen((value) => !value);
    };

    const startScale = reduceMotion ? 'scale(1)' : 'scale(0.95)';
    const fade = {
        hidden: { opacity: 0, transition: { duration: 0.12, ease: EASE_OUT } },
        shown: { opacity: 1, transition: { duration: 0.18, ease: EASE_OUT } },
    };

    // Inside .apple-site, so the menu keeps Minimal's colours; outside the nav bar (see above).
    // Only once the page has loaded in the browser (choice is known): not while React adopts the
    // server's page.
    const portalTarget = choice === null ? null : document.querySelector('.apple-site');

    return (
        <>
            <button
                ref={buttonRef}
                type="button"
                className="a-look-button"
                aria-label="Appearance"
                aria-haspopup="menu"
                aria-expanded={open}
                aria-controls={open ? menuId : undefined}
                onClick={toggle}
            >
                <AppearanceIcon className="size-[15px]" />
            </button>

            {portalTarget &&
                createPortal(
                    <AnimatePresence>
                        {open && anchor && (
                            // The outer layer only moves (scale); each surface fades on its own.
                            // Fading this layer instead would cut the menu's blur off from the page
                            // until the fade ended.
                            <motion.div
                                className="a-look-pop"
                                style={{ top: anchor.top, right: anchor.right }}
                                initial={{ transform: startScale }}
                                animate={{ transform: 'scale(1)', transition: { duration: 0.18, ease: EASE_OUT } }}
                                exit={{ transform: startScale, transition: { duration: 0.12, ease: EASE_OUT } }}
                            >
                                <motion.div className="a-look-shadow" aria-hidden="true" variants={fade} initial="hidden" animate="shown" exit="hidden" />
                                <motion.div
                                    ref={menuRef}
                                    id={menuId}
                                    role="menu"
                                    aria-label="Appearance"
                                    className="a-look-menu corner-continuous"
                                    variants={fade}
                                    initial="hidden"
                                    animate="shown"
                                    exit="hidden"
                                    onKeyDown={onMenuKeyDown}
                                >
                                    <p className="a-look-title" aria-hidden="true">
                                        Appearance
                                    </p>
                                    {CHOICES.map(({ value, label, Icon }, index) => {
                                        const checked = choice === value;
                                        return (
                                            <button
                                                key={value}
                                                ref={(el) => {
                                                    itemRefs.current[index] = el;
                                                }}
                                                type="button"
                                                role="menuitemradio"
                                                aria-checked={checked}
                                                tabIndex={-1}
                                                className="a-look-item corner-continuous"
                                                onClick={() => {
                                                    chooseAppearance(value);
                                                    close(true);
                                                }}
                                            >
                                                <CheckIcon className="a-look-check" style={{ visibility: checked ? 'visible' : 'hidden' }} />
                                                <span className="flex-1">{label}</span>
                                                <Icon className="a-look-icon" />
                                            </button>
                                        );
                                    })}
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>,
                    portalTarget,
                )}
        </>
    );
}
