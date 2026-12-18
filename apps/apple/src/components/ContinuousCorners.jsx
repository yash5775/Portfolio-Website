'use client';

import { useEffect } from 'react';
import { continuousRectPath } from '@/lib/continuousCorners';

// Apple's continuous corners in every browser.
//
// A copy of the classic site's helper (apps/web/src/components/bits), so the two apps share no code.
// Chromium draws them natively with CSS corner-shape (see globals.css). Safari and Firefox don't
// support corner-shape, and on iPhone every browser is Safari underneath, so there the rounded
// cards would keep plain quarter-circle corners. In those browsers this clips each rounded
// element to Apple's curve instead, using the element's own size and corner radius, and redraws
// the clip whenever the element changes size.
const ROUNDED = '.rounded-md, .rounded-lg, .rounded-xl, .rounded-2xl, .rounded-3xl, .corner-continuous';

function clip(el) {
    const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius);
    const width = el.offsetWidth;
    const height = el.offsetHeight;
    if (!radius || !width || !height) {
        el.style.removeProperty('clip-path');
        return;
    }
    el.style.clipPath = `path('${continuousRectPath(width, height, radius)}')`;
}

export default function ContinuousCorners() {
    useEffect(() => {
        if (CSS.supports('corner-shape', 'superellipse(2)')) return;

        const watched = new WeakSet();
        const resizes = new ResizeObserver((entries) => entries.forEach((entry) => clip(entry.target)));

        const watch = (el) => {
            if (watched.has(el)) return;
            watched.add(el);
            // Skip an element whose radius is animated from script (it sets border-radius inline,
            // like the card that sweeps up in Overlay.jsx): a clip drawn once would go stale.
            // Skip one that already has its own clip-path too.
            if (el.style.borderRadius || getComputedStyle(el).clipPath !== 'none') return;
            // Marks the element for the focus rule in globals.css, which lifts the clip while it
            // has keyboard focus, so the focus ring isn't cut off.
            el.setAttribute('data-corner-clip', '');
            resizes.observe(el);
        };
        const scan = (root) => {
            if (root.matches?.(ROUNDED)) watch(root);
            root.querySelectorAll?.(ROUNDED).forEach(watch);
        };

        scan(document.body);
        // Cards that appear later (a client-side page change, content rendered after load).
        const additions = new MutationObserver((records) => {
            records.forEach((record) => record.addedNodes.forEach((node) => {
                if (node.nodeType === Node.ELEMENT_NODE) scan(node);
            }));
        });
        additions.observe(document.body, { childList: true, subtree: true });

        return () => {
            resizes.disconnect();
            additions.disconnect();
        };
    }, []);

    return null;
}
