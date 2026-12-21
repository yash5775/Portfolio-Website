// The Minimal style's appearance: Light, Dark or Auto, the three choices macOS offers in
// System Settings › Appearance. Auto follows the device's own setting.
//
// The choice is saved under the same key as the Motion style's switch (ThemeToggle.jsx), so the
// two styles always agree; Auto is no saved value. app/layout.js (ThemeScript) puts a saved choice
// on <html> as data-theme before the page paints, and minimal.css reads data-theme first.
//
// Used by FollowAppearance.jsx (keeps the page in step) and AppearanceMenu.jsx (the menu).

export const STORAGE_KEY = 'theme';
export const DARK_QUERY = '(prefers-color-scheme: dark)';

// The page colour (--a-bg) in each appearance, for the browser's own toolbar (theme-color).
const BACKGROUND = { light: '#ffffff', dark: '#000000' };

const listeners = new Set();
// Where storage is blocked, the choice still holds for this visit.
let unsaved = 'auto';

export function readChoice() {
    try {
        const theme = localStorage.getItem(STORAGE_KEY);
        return theme === 'light' || theme === 'dark' ? theme : 'auto';
    } catch {
        return unsaved;
    }
}

function resolve(choice) {
    if (choice === 'light' || choice === 'dark') return choice;
    return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

// Show a choice at once: the appearance on <html>, and the matching toolbar colour. Auto is held on
// <html> too, so a change of the device setting can crossfade instead of flipping in place.
export function showChoice(choice = readChoice()) {
    const theme = resolve(choice);
    document.documentElement.dataset.theme = theme;
    // layout.js lists one theme-color per system setting. A chosen appearance sets both;
    // Auto gives them back their own colours.
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
        meta.dataset.auto ??= meta.content;
        meta.content = choice === 'auto' ? meta.dataset.auto : BACKGROUND[theme];
    });
}

// Move the page to a choice. When the colours change, it crossfades: the browser's default view
// transition, 0.25s of opacity only, so it is the same with reduced motion. A hidden tab, or a
// browser without view transitions, switches at once.
export function applyChoice(choice = readChoice()) {
    const changes = resolve(choice) !== document.documentElement.dataset.theme;
    if (!changes || !document.startViewTransition || document.hidden) {
        showChoice(choice);
        return;
    }
    // A newer switch skips this one's crossfade (the page still switches); nothing to report.
    document.startViewTransition(() => showChoice(choice)).ready.catch(() => {});
}

export function chooseAppearance(choice) {
    unsaved = choice;
    try {
        if (choice === 'auto') localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, choice);
    } catch {
        // Storage blocked: the page still switches.
    }
    applyChoice(choice);
    listeners.forEach((listener) => listener());
}

// For useSyncExternalStore: a choice made here, or in another tab (either style).
export function subscribeAppearance(listener) {
    const onStorage = (event) => {
        if (event.key === STORAGE_KEY || event.key === null) listener();
    };
    listeners.add(listener);
    window.addEventListener('storage', onStorage);
    return () => {
        listeners.delete(listener);
        window.removeEventListener('storage', onStorage);
    };
}
