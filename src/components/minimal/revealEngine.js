// Starts every Reveal on the page: one IntersectionObserver turns an element's data-reveal from
// hidden to shown as its top reaches the bottom of the window, which starts its arrival
// (minimal.css, "Arrive"). Returns { observe, unobserve } and keeps it on window.__aReveal.
//
// It runs twice over, the same code both times:
// - As an inline script at the end of the page (RevealScript.jsx), which the browser runs while it
//   reads the page, before React starts. Content already on screen then arrives with the first
//   paint, alongside the page's Arrive elements, instead of waiting the 200 to 400ms React takes.
// - From Reveal.jsx, when React builds the page in the browser (arriving from the Motion style, or
//   recovering from an error), where the inline script never ran.
//
// The inline script is this function's own source text, so it must not use anything from outside
// it: everything it needs is inside it or passed in.
//
// Elements that arrive close together go in reading order, `stagger` ms apart, as the hero's
// heading, text, buttons and picture do; one that arrives on its own, after the one before has had
// its turn, starts at once. No element waits more than 600ms, so a fast scroll that brings in many
// at once doesn't leave them queueing. An element with data-reveal-step (Reveal's `step`) waits
// step × stagger instead, to keep its place in the page's opening sequence.
export function startReveals(stagger) {
    if (window.__aReveal) return window.__aReveal;

    const maxWait = 600;
    let nextStart = 0;

    const show = (entries, observer) => {
        const arriving = entries
            .filter((entry) => entry.isIntersecting)
            .map((entry) => entry.target)
            .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        const now = performance.now();
        for (const el of arriving) {
            observer.unobserve(el);
            const step = Number(el.dataset.revealStep);
            let delay;
            if (step > 0) {
                delay = step * stagger;
            } else {
                const start = Math.min(Math.max(now, nextStart), now + maxWait);
                nextStart = start + stagger;
                delay = Math.round(start - now);
            }
            // The browser holds the start itself, so nothing depends on a timer firing on time. A
            // custom property, so a row's items (minimal.css, "Cascade") can add their own places.
            el.style.setProperty('--a-delay', delay + 'ms');
            el.dataset.reveal = 'shown';
        }
    };

    const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(show) : null;
    const reveals = {
        observe(el) {
            if (el.dataset.reveal !== 'hidden') return;
            if (observer) observer.observe(el);
            else el.dataset.reveal = 'shown';
        },
        unobserve(el) {
            if (observer) observer.unobserve(el);
        },
    };
    window.__aReveal = reveals;
    document.querySelectorAll('[data-reveal="hidden"]').forEach(reveals.observe);
    return reveals;
}
