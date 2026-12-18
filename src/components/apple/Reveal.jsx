'use client';

import { useEffect, useRef, useState } from 'react';
import { STAGGER_MS } from './Arrive';

// Slides its content up and fades it in once, the first time its top reaches 85% of the window
// height, as apple.com does (styles in app/2/apple.css). `step` is the item's place in a group
// that arrives together: 0 goes first, each next one follows STAGGER_MS later. For content
// already on screen when the page opens, use Arrive.
export default function Reveal({ as: Tag = 'div', step = 0, className, children, ...rest }) {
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
            { rootMargin: '0px 0px -15% 0px' },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            data-reveal={shown ? 'shown' : 'hidden'}
            style={step ? { transitionDelay: `${step * STAGGER_MS}ms` } : undefined}
            className={className}
            {...rest}
        >
            {children}
        </Tag>
    );
}
