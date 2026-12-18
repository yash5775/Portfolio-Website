'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Same query as the CSS rule in globals.css that hides the system cursor, so the
// page is never left without a cursor (before, a mouse user with a window under
// 768px wide got no cursor at all).
const FINE_POINTER = '(hover: hover) and (pointer: fine)';

export default function Cursor() {
    const [enabled, setEnabled] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const hoveredRef = useRef(false);

    const mouse = { x: useMotionValue(-100), y: useMotionValue(-100) };
    const smoothOptions = { damping: 30, stiffness: 900, mass: 0.1 };
    const smoothMouse = {
        x: useSpring(mouse.x, smoothOptions),
        y: useSpring(mouse.y, smoothOptions)
    };

    useEffect(() => {
        const query = window.matchMedia(FINE_POINTER);
        const update = () => setEnabled(query.matches);
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        if (!enabled) return;

        const onMove = (e) => {
            const size = hoveredRef.current ? 60 : 20;
            mouse.x.set(e.clientX - size / 2);
            mouse.y.set(e.clientY - size / 2);
        };
        const onOver = (e) => {
            const hovering = Boolean(e.target.closest?.('a, button'));
            hoveredRef.current = hovering;
            setIsHovered(hovering);
        };

        window.addEventListener('mousemove', onMove);
        window.addEventListener('mouseover', onOver);
        return () => {
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseover', onOver);
        };
        // mouse.x / mouse.y are stable motion values
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [enabled]);

    if (!enabled) return null;

    const cursorSize = isHovered ? 60 : 20;

    return (
        <motion.div
            aria-hidden="true"
            style={{
                left: smoothMouse.x,
                top: smoothMouse.y,
                width: cursorSize,
                height: cursorSize
            }}
            animate={{
                width: cursorSize,
                height: cursorSize
            }}
            className="fixed rounded-full backdrop-invert backdrop-grayscale pointer-events-none z-[9999]"
        />
    );
}
