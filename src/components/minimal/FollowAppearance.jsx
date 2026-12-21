'use client';

import { useEffect } from 'react';
import { DARK_QUERY, STORAGE_KEY, applyChoice, readChoice, showChoice } from './appearance';

// Keeps the page in the appearance chosen in the nav's Appearance menu (AppearanceMenu.jsx):
// Light, Dark, or Auto, which follows the device's Light, Dark or Auto setting. When the device
// setting changes while the page is open (Control Center, or Auto at sunset), or the choice
// changes in another tab, the page crossfades into the new appearance, as Apple's apps do,
// instead of every colour jumping at once.
export default function FollowAppearance() {
    useEffect(() => {
        const root = document.documentElement;
        const media = window.matchMedia(DARK_QUERY);
        // Hold the appearance the page shows now on <html>, and set the toolbar colour to match.
        // At once: the page already shows it, so there is nothing to crossfade.
        showChoice();

        const onDeviceChange = () => {
            if (readChoice() === 'auto') applyChoice('auto');
        };
        const onStorage = (event) => {
            if (event.key === STORAGE_KEY || event.key === null) applyChoice();
        };

        media.addEventListener('change', onDeviceChange);
        window.addEventListener('storage', onStorage);
        return () => {
            media.removeEventListener('change', onDeviceChange);
            window.removeEventListener('storage', onStorage);
            if (readChoice() === 'auto') delete root.dataset.theme;
        };
    }, []);

    return null;
}
