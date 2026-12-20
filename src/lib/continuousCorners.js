// Apple's continuous corner (the iOS 7+ rounded rectangle) as an SVG path.
//
// CSS border-radius draws a circular arc, which meets the straight edge with a visible kink.
// Apple's curve starts well before the corner and eases in, so there is no seam. The numbers are
// PaintCode's measurements of UIBezierPath's curve, as multiples of the corner radius: each
// corner begins 1.52866483 x radius before the corner point and is drawn as three cubic curves.
const CURVE = [
    [1.52866483, 0],
    [1.08849323, 0], [0.86840689, 0], [0.63149399, 0.074911],
    [0.37282392, 0.16905899], [0.16905899, 0.37282392], [0.074911, 0.63149399],
    [0, 0.86840689], [0, 1.08849323], [0, 1.52866483],
];

const round = (n) => Math.round(n * 100) / 100;

// `inset` pulls the outline in, so a 1px stroke (inset 0.5) stays inside the box.
export function continuousRectPath(width, height, radius, inset = 0) {
    const x0 = inset;
    const y0 = inset;
    const x1 = width - inset;
    const y1 = height - inset;
    // A small box can't fit the full curve: shrink the radius so the corners never overlap.
    const r = Math.max(0, Math.min(radius, Math.min(x1 - x0, y1 - y0) / 2 / CURVE[0][0]));

    // Clockwise from the top right: each corner's point, the direction travelled into it (ax, ay)
    // and the direction it leaves in (bx, by).
    const corners = [
        [x1, y0, 1, 0, 0, 1],
        [x1, y1, 0, 1, -1, 0],
        [x0, y1, -1, 0, 0, -1],
        [x0, y0, 0, -1, 1, 0],
    ];

    let d = '';
    corners.forEach(([cx, cy, ax, ay, bx, by], i) => {
        const pt = ([back, along]) =>
            `${round(cx - back * r * ax + along * r * bx)} ${round(cy - back * r * ay + along * r * by)}`;
        d += `${i === 0 ? 'M' : 'L'} ${pt(CURVE[0])} `;
        for (let c = 1; c < CURVE.length; c += 3) {
            d += `C ${pt(CURVE[c])}, ${pt(CURVE[c + 1])}, ${pt(CURVE[c + 2])} `;
        }
    });
    return `${d}Z`;
}
