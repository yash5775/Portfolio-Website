'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { useScaledRoute } from '@/lib/useScaledRoute';

// The route on a 100 x 1200 grid, as two cubic curves: start right (x=100), sharp zig-zag, end left (x=0).
const SEGMENTS = [
    [[100, 50], [50, 250], [120, 450], [40, 650]],
    [[40, 650], [-40, 850], [80, 950], [0, 1100]],
];

export default function ConnectorLine() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 80%", "end 50%"] // Starts drawing when top hits 80% viewport, finishes when bottom hits 50%
    });

    // Speed up: Line completes in the first 30% of the scroll range
    const fastProgress = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
    const pathLength = useSpring(fastProgress, { stiffness: 1000, damping: 30 });
    const { svgRef, d, drawn } = useScaledRoute(SEGMENTS, 100, 1200, pathLength);

    // Circle appears only at the very end
    const circleScale = useTransform(scrollYProgress, [0.95, 1], [0, 1]);

    return (
        <div ref={containerRef} aria-hidden="true" className="absolute top-0 left-0 w-full h-full pointer-events-none z-30 overflow-hidden desktop-only-connector">
            <svg ref={svgRef} className="w-full h-[400vh] absolute top-[20vh]">
                {d && (
                    <motion.path
                        d={d}
                        stroke="#cced00"
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        style={{ pathLength: drawn, opacity: 1 }}
                    />
                )}
            </svg>

            {/*
                Separate Circle Container matching SVG dimensions/position
            */}
            <div className="absolute top-[20vh] left-0 w-full h-[400vh] pointer-events-none">
                <motion.div
                    className="absolute left-0 w-3 h-3 bg-[#cced00] rounded-full -translate-x-1/2 -translate-y-1/2"
                    style={{ top: '91.66%', scale: circleScale }} // 1100/1200
                />
            </div>
            <style jsx>{`
                @media (max-width: 768px) {
                    .desktop-only-connector {
                        display: none;
                    }
                }
            `}</style>
        </div>
    );
}
