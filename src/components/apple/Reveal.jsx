'use client';

import { useEffect, useRef, useState } from 'react';

// Fades its content up once, the first time it comes into view (styles in app/2/apple.css).
// `delay` staggers items in a group; keep steps between 30 and 80ms.
export default function Reveal({ as: Tag = 'div', delay = 0, className, children, ...rest }) {
    const ref = useRef(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShown(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '0px 0px -10% 0px' },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            data-reveal={shown ? 'shown' : 'hidden'}
            style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
            className={className}
            {...rest}
        >
            {children}
        </Tag>
    );
}
