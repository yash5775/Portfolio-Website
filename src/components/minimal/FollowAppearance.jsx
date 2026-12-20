'use client';

import { useEffect } from 'react';

// Light and dark the Apple way. Apple's guidelines ask apps not to offer their own appearance
// switch (HIG, Dark Mode › Best practices), so Minimal has none: it follows the device's Light,
// Dark or Auto setting. When that setting changes while the page is open (Control Center, or
// Auto at sunset), the page crossfades into the new appearance, as Apple's apps do, instead of
// every colour jumping at once.
//
// A choice saved with the Motion style's switch (ThemeToggle.jsx, applied before the first paint
// by app/layout.js) still wins over the device; then there is nothing to follow.
const STORAGE_KEY = 'theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

function savedChoice() {
    try {
        const theme = localStorage.getItem(STORAGE_KEY);
        return theme === 'light' || theme === 'dark' ? theme : null;
    } catch {
        return null;
    }
}

export default function FollowAppearance() {
    useEffect(() => {
        if (savedChoice()) return undefined;

        const root = document.documentElement;
        const media = window.matchMedia(DARK_QUERY);
        // Hold the appearance the page shows now on <html>. Without this, the CSS media query
        // would flip the colours the moment the setting changes, before the crossfade could
        // capture the old appearance.
        root.dataset.theme = media.matches ? 'dark' : 'light';

        const onChange = () => {
            const apply = () => {
                root.dataset.theme = media.matches ? 'dark' : 'light';
            };
            // The browser's default view transition is a 0.25s crossfade of the whole page:
            // opacity only, so it stays the same with reduced motion. A hidden tab switches at once.
            if (document.startViewTransition && !document.hidden) document.startViewTransition(apply);
            else apply();
        };

        media.addEventListener('change', onChange);
        return () => {
            media.removeEventListener('change', onChange);
            delete root.dataset.theme;
        };
    }, []);

    return null;
}
