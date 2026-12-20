'use client';

import { useEffect } from 'react';

// Remembers which style of the site the visitor opened last, for a year, so yash.plyxs.in opens
// that style next time (the redirect in next.config.mjs reads this cookie). Each style's layout
// (app/motion, app/minimal) renders it.
export default function RememberStyle({ style }) {
    useEffect(() => {
        document.cookie = `site-style=${style}; path=/; max-age=31536000; samesite=lax`;
    }, [style]);
    return null;
}
