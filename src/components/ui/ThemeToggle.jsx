'use client';

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { Moon, Sun } from 'lucide-react';

// Switches between the light and dark appearance (globals.css).
// The site starts on the visitor's system setting. Pressing this saves their choice, and the
// script in layout.js applies it before the page paints on every later visit, so there's no flash.
const STORAGE_KEY = 'theme';
const LIGHT_QUERY = '(prefers-color-scheme: light)';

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

    const toggle = () => {
        const next = appearance() === 'light' ? 'dark' : 'light';
        const apply = () => {
            document.documentElement.dataset.theme = next;
            try { localStorage.setItem(STORAGE_KEY, next); } catch { /* private mode: still switches */ }
            flushSync(() => setTheme(next));
        };
        // Crossfade the whole page between the two appearances (the browser's default 0.25s
        // fade), instead of every colour jumping at once. Instant with reduced motion, or where
        // view transitions aren't supported.
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (document.startViewTransition && !reduceMotion) document.startViewTransition(apply);
        else apply();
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
