'use client';

import { useLayoutEffect, useSyncExternalStore } from 'react';

// Puts the visitor's saved light/dark choice (Motion's ThemeToggle.jsx) on <html> before the page
// paints, for both styles.
//
// On a normal visit the server sends this as an inline script, which the browser runs while it
// reads the page. React never builds the script in the browser: a script React creates there
// doesn't run, and React warns about it ("Encountered a script tag while rendering React
// component"). React builds the whole page in the browser when it recovers from an error, such as
// a failed hot reload in development, and that also clears the attributes on <html>. Then the
// same code runs as a layout effect instead, still before the page paints.

// The script and applySavedTheme do the same thing; keep them in step.
const script = "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}";

function applySavedTheme() {
    try {
        const theme = localStorage.getItem('theme');
        if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
    } catch {
        // Storage blocked: the system setting applies.
    }
}

const subscribe = () => () => {};

export default function ThemeScript() {
    // True while React adopts the server's page, which already ran the script; false when React
    // builds the page in the browser.
    const fromServer = useSyncExternalStore(subscribe, () => false, () => true);

    useLayoutEffect(() => {
        if (!fromServer) applySavedTheme();
    }, [fromServer]);

    return fromServer ? <script dangerouslySetInnerHTML={{ __html: script }} /> : null;
}
