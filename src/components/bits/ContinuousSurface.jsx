'use client';

import { useId, useLayoutEffect, useRef, useState } from 'react';
import { continuousRectPath } from '@/lib/continuousCorners';

// A card background with Apple's continuous corners, sized to its parent (which must be
// positioned). The outline is a 1px edge that is brightest at the top, like light catching the
// top of a raised surface. Until the size is measured it falls back to an ordinary rounded box.
export default function ContinuousSurface({ radius = 28, fill = '#1c1c1e' }) {
    const ref = useRef(null);
    const [size, setSize] = useState(null);
    const gradientId = `edge-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

    useLayoutEffect(() => {
        const observer = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;
            setSize({ width, height });
        });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={size ? undefined : { background: fill, borderRadius: radius + 6 }}
        >
            {size && (
                <svg width={size.width} height={size.height} className="absolute inset-0 overflow-visible">
                    <defs>
                        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
                            <stop offset="0.35" stopColor="#fff" stopOpacity="0.06" />
                            <stop offset="1" stopColor="#fff" stopOpacity="0.04" />
                        </linearGradient>
                    </defs>
                    <path
                        d={continuousRectPath(size.width, size.height, radius, 0.5)}
                        fill={fill}
                        stroke={`url(#${gradientId})`}
                        strokeWidth="1"
                    />
                </svg>
            )}
        </div>
    );
}
