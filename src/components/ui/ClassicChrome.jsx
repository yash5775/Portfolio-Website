'use client';

import { usePathname } from 'next/navigation';
import SmoothScroll from './SmoothScroll';
import Preloader from './Preloader';
import Cursor from './Cursor';
import GrainOverlay from './GrainOverlay';

// The Apple-style version of the site lives under /2 and has its own look: no loading screen,
// custom cursor, grain or smoothed scrolling. Everywhere else gets the classic extras.
export const isAppleVersion = (pathname) => pathname === '/2' || Boolean(pathname?.startsWith('/2/'));

export default function ClassicChrome({ children }) {
    const pathname = usePathname();
    if (isAppleVersion(pathname)) return children;

    return (
        <SmoothScroll>
            <Preloader />
            <Cursor />
            <GrainOverlay />
            {children}
        </SmoothScroll>
    );
}
