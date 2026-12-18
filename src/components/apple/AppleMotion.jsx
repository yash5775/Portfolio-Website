'use client';

import { MotionConfig } from 'framer-motion';

// framer-motion follows the visitor's reduced-motion setting: movement is dropped, fades stay.
export default function AppleMotion({ children }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
