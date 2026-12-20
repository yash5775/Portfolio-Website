'use client';

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Moon, Sun } from 'lucide-react';

// Switches between the light and dark appearance (globals.css).
// The site starts on the visitor's system setting. Pressing this saves their choice, and the
// script in layout.js applies it before the page paints on every later visit, so there's no flash.
const STORAGE_KEY = 'theme';
const LIGHT_QUERY = '(prefers-color-scheme: light)';

// The reveal now playing, if any (see toggle).
let activeReveal = null;

function appearance() {
    const chosen = document.documentElement.dataset.theme;
    if (chosen === 'light' || chosen === 'dark') return chosen;
    return window.matchMedia(LIGHT_QUERY).matches ? 'light' : 'dark';
}

export default function ThemeToggle() {
    // Unknown on the server; read in the browser. The icon doesn't wait for this: CSS picks it.
    const [theme, setTheme] = useState(null);

    useEffect(() => {
        setTheme(appearance());
        const media = window.matchMedia(LIGHT_QUERY);
        const onSystemChange = () => setTheme(appearance());
        media.addEventListener('change', onSystemChange);
        return () => media.removeEventListener('change', onSystemChange);
    }, []);

    const toggle = (event) => {
        const root = document.documentElement;
        const next = appearance() === 'light' ? 'dark' : 'light';
        const apply = () => {
            root.dataset.theme = next;
            try { localStorage.setItem(STORAGE_KEY, next); } catch { /* private mode: still switches */ }
            flushSync(() => setTheme(next));
        };

        // No view transitions (older browsers): switch at once.
        if (!document.startViewTransition) {
            apply();
            return;
        }
        // Reduced motion: no moving edge, just the browser's default crossfade (0.25s), so the
        // brightness still eases instead of jumping.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.startViewTransition(apply);
            return;
        }

        // The new appearance grows as a circle from where the button was pressed (its centre when
        // pressed with the keyboard) until it covers the screen, the same in both directions.
        const button = event.currentTarget.getBoundingClientRect();
        const pointer = event.detail > 0;
        const x = pointer ? event.clientX : button.left + button.width / 2;
        const y = pointer ? event.clientY : button.top + button.height / 2;
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

        // data-theme-reveal turns off the default crossfade for this transition (globals.css).
        root.dataset.themeReveal = '';
        const transition = document.startViewTransition(apply);
        activeReveal = transition;
        transition.ready
            .then(() => {
                root.animate(
                    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                    // Timing measured from the reference recording: 425ms, ease-out on the radius.
                    { duration: 425, easing: 'ease-out', pseudoElement: '::view-transition-new(root)' },
                );
            })
            .catch(() => { /* skipped, e.g. by a second press: the page has already switched */ });
        // A second press mid-reveal starts a new one; only the latest may clear the attribute.
        const done = () => {
            if (activeReveal === transition) delete root.dataset.themeReveal;
        };
        transition.finished.then(done, done);
    };

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label="Dark mode"
            aria-pressed={theme === null ? undefined : theme === 'dark'}
            className="relative grid place-items-center w-11 h-11 rounded-full border border-current/25 hover:bg-current/10 active:scale-[0.96] motion-reduce:active:scale-100 transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
            {/* The icon shows the current appearance; --show-dark / --show-light come from globals.css. */}
            <Moon aria-hidden="true" size={18} strokeWidth={1.75} style={{ display: 'var(--show-dark)' }} />
            <Sun aria-hidden="true" size={18} strokeWidth={1.75} style={{ display: 'var(--show-light)' }} />
        </button>
    );
}
