'use client';

import { useSyncExternalStore } from 'react';
import { STAGGER_MS } from './Arrive';
import { startReveals } from './revealEngine';

// Starts the page's Reveals while the browser is still reading the page, before React starts
// (revealEngine.js), so content already on screen arrives with the first paint. Goes at the end of
// the layout, after everything it starts.
//
// As with ThemeScript, the server sends the inline script and React never builds it in the
// browser: a script React creates there doesn't run, and React warns about it. When React builds
// the page in the browser, Reveal.jsx starts the Reveals itself instead.

const script = `(${startReveals})(${STAGGER_MS})`;

const subscribe = () => () => {};

export default function RevealScript() {
    // True while React adopts the server's page, which already ran the script; false when React
    // builds the page in the browser.
    const fromServer = useSyncExternalStore(subscribe, () => false, () => true);

    // suppressHydrationWarning: the server's and the browser's builds of this file can word the
    // function's source differently. Either one does the same thing, and the script has run.
    return fromServer ? <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: script }} /> : null;
}
