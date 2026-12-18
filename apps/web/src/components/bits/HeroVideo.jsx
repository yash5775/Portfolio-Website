'use client';

import { useEffect, useRef } from 'react';

// The video file is already colour-inverted for dark mode. In light mode --video-filter
// (globals.css) inverts it back, so its #181818 background becomes the site grey #e7e7e7.
export default function HeroVideo() {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        // The video sits behind the whole page but is only visible around the hero,
        // so stop decoding it once the content covers it.
        const update = () => {
            const visible = window.scrollY < window.innerHeight * 1.5;
            if (visible && !reduceMotion.matches) {
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
        reduceMotion.addEventListener('change', update);
        return () => {
            window.removeEventListener('scroll', update);
            reduceMotion.removeEventListener('change', update);
        };
    }, []);

    return (
        <div className="fixed inset-0 w-full max-w-[100vw] h-screen z-0 flex items-center justify-center overflow-hidden pointer-events-none" aria-hidden="true">
            <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster="/assets/glassy-loop-poster.jpg"
                className="w-full h-full object-cover [filter:var(--video-filter)]"
            >
                <source src="/assets/glassy-loop-dark.mp4" type="video/mp4" />
            </video>
        </div>
    );
}
