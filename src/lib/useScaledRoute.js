'use client';

import { useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

// The decorative lime lines are designed on a fixed grid (for example 100 x 1200) and stretched
// across the screen. Stretching an SVG viewBox also stretches the stroke, so the line came out
// thin in some places and thick in others. This hook draws the same route in real pixels
// instead, so the stroke keeps one thickness, and keeps the scroll drawing in step with the
// old stretched version.
//
// `segments` is a list of cubic curves on the grid, each [start, control1, control2, end].

function pointOn([p0, p1, p2, p3], t) {
    const u = 1 - t;
    const [a, b, c, d] = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
}

function routePath(segments, sx, sy) {
    const pt = ([x, y]) => `${(x * sx).toFixed(1)} ${(y * sy).toFixed(1)}`;
    return segments
        .map((s, i) => `${i === 0 ? `M ${pt(s[0])} ` : ''}C ${pt(s[1])}, ${pt(s[2])}, ${pt(s[3])}`)
        .join(' ');
}

// On the stretched grid, "40% drawn" meant 40% of the length in grid units. Measured in
// pixels the lengths are distributed differently, so this turns the old fraction into the
// pixel fraction that ends at the same point: the line reaches each spot at the same scroll.
function progressMap(segments, sx, sy) {
    const grid = [0];
    const pixels = [0];
    let prev = segments[0][0];
    for (const segment of segments) {
        for (let i = 1; i <= 200; i++) {
            const next = pointOn(segment, i / 200);
            const dx = next[0] - prev[0];
            const dy = next[1] - prev[1];
            grid.push(grid[grid.length - 1] + Math.hypot(dx, dy));
            pixels.push(pixels[pixels.length - 1] + Math.hypot(dx * sx, dy * sy));
            prev = next;
        }
    }
    const gridTotal = grid[grid.length - 1];
    const pixelTotal = pixels[pixels.length - 1];
    return (progress) => {
        const target = Math.min(Math.max(progress, 0), 1) * gridTotal;
        let lo = 0;
        let hi = grid.length - 1;
        while (hi - lo > 1) {
            const mid = (lo + hi) >> 1;
            if (grid[mid] < target) lo = mid;
            else hi = mid;
        }
        const f = (target - grid[lo]) / (grid[hi] - grid[lo] || 1);
        return (pixels[lo] + f * (pixels[hi] - pixels[lo])) / pixelTotal;
    };
}

// Returns a ref for the <svg>, the path's `d` (null until the svg has been measured) and the
// motion value to pass as the path's pathLength.
export function useScaledRoute(segments, gridWidth, gridHeight, progress) {
    const svgRef = useRef(null);
    const mapRef = useRef((p) => p);
    const [size, setSize] = useState(null);
    const drawn = useTransform(progress, (p) => mapRef.current(p));

    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;
        const measure = () => {
            const { width, height } = svg.getBoundingClientRect();
            if (!width || !height) return;
            mapRef.current = progressMap(segments, width / gridWidth, height / gridHeight);
            drawn.set(mapRef.current(progress.get()));
            setSize((prev) => (prev && prev.width === width && prev.height === height ? prev : { width, height }));
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(svg);
        return () => observer.disconnect();
    }, [segments, gridWidth, gridHeight, progress, drawn]);

    const d = size ? routePath(segments, size.width / gridWidth, size.height / gridHeight) : null;
    return { svgRef, d, drawn };
}
