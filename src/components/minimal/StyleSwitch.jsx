'use client';

import { usePathname } from 'next/navigation';
import { motionPathFor } from './content';

// Opens the page you're on in the site's Motion style. That style is a separate app, so this is a
// plain link, which loads it as a new page.
export default function StyleSwitch({ className }) {
    const pathname = usePathname();
    return (
        <a href={motionPathFor(pathname)} className={className}>
            Switch to Motion
        </a>
    );
}
