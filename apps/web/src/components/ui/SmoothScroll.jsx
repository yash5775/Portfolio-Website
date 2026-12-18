'use client';

import { ReactLenis } from '@studio-freight/react-lenis';
import { MotionConfig } from 'framer-motion';

// Lenis smooths wheel scrolling only; touch scrolling stays native.
// MotionConfig turns off framer-motion's movement for visitors who ask for reduced motion.
export default function SmoothScroll({ children }) {
    return (
        <ReactLenis root options={{ lerp: 0.1 }}>
            <MotionConfig reducedMotion="user">
                {children}
            </MotionConfig>
        </ReactLenis>
    );
}
