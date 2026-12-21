import { ToolShape } from '@/components/ToolGlyph';
import { continuousRectPath } from '@/lib/continuousCorners';

// The Stack page's opening picture: the five groups of tools drawn as an exploded stack of
// layers, the way apple.com draws the inside of a device, with each layer's logos printed on it.
// On load the layers start pressed together and spread apart (stack.css, "Exploded stack").
// Each label links to that group further down; pointing at a label or a layer lifts the layer.
//
// Every layer is its own small SVG in its own box, so moving one moves a ready-made layer on the
// GPU instead of redrawing one big picture in every frame. Boxes and labels are placed in
// percentages of one shared drawing space, so the whole picture scales as one.

// The drawing: a layer is a 176 x 176 rounded square lying flat, seen from above and to the
// front. A point (u, v) on it lands at x = (u - v) * CX, y = (u + v) * CY.
// GAP is the smallest that leaves every logo on a lower layer clear of the layer above it:
// a layer covers the one below only where u + v < 2 * 176 - GAP / CY.
const CX = 0.9;
const CY = 0.34;
const U = 176;
const V = 176;
const RADIUS = 26;
const GAP = 96; // between one layer's top corner and the next one's
const THICK = 8; // the layer's edge
const SHADOW = 22; // how far below a layer its shadow falls
const PAD = 4;
const LIFT = 14; // headroom for the top layer to lift into
const LABEL_SPACE = 200; // to the right of the layers

const SLAB = continuousRectPath(U, V, RADIUS);
const ISO = `matrix(${CX} ${CY} ${-CX} ${CY} 0 0)`;

// One layer's own box, around its top corner (0, 0).
const BOX = {
    x: -V * CX - PAD,
    y: -PAD,
    width: (U + V) * CX + PAD * 2,
    height: (U + V) * CY + Math.max(THICK, SHADOW) + PAD * 2,
};

// Top to bottom: where people meet the product, down to what it's built with.
const ORDER = ['frontend-mobile', 'platforms-apis', 'backend-data', 'languages', 'dev-ai-tools'];

// Logos sit on a 3 x 3 grid. The back corner (cell 0, 0) stays empty: it is the one spot the
// layer above can hide. Eight logos fill the other eight cells; five make a plus.
const GLYPH = 28;
const STEP = 50;
const CELLS = {
    5: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]],
    8: [[1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]],
};
function glyphSpots(count) {
    // Any other count: the front-most cells (largest u + v), back corner last.
    const cells =
        CELLS[count] ??
        [0, 1, 2]
            .flatMap((row) => [0, 1, 2].map((col) => [col, row]))
            .sort((a, b) => b[0] + b[1] - (a[0] + a[1]))
            .slice(0, count);
    return cells.map(([col, row]) => ({ u: U / 2 + (col - 1) * STEP, v: V / 2 + (row - 1) * STEP }));
}

const pct = (n) => `${(n * 100).toFixed(3)}%`;

export default function StackLayers({ groups }) {
    const layers = ORDER.map((id) => groups.find((group) => group.id === id)).filter(Boolean);
    const middle = (layers.length - 1) / 2;

    // The shared drawing space.
    const left = BOX.x;
    const top = BOX.y - LIFT;
    const width = BOX.width + LABEL_SPACE;
    const height = (layers.length - 1) * GAP + BOX.height + LIFT;

    return (
        <div
            className="stk"
            // --stk-centre: how far right to move the drawing so the layers, not layers and
            // labels together, sit on the page's centre line (stack.css, wider windows only).
            style={{ aspectRatio: `${width} / ${height}`, '--stk-centre': pct(LABEL_SPACE / 2 / width) }}
        >
            {/* Drawn bottom first, so each layer covers the one below it. */}
            {layers
                .map((group, index) => ({ group, index }))
                .reverse()
                .map(({ group, index }) => {
                    const y = index * GAP;
                    const spots = glyphSpots(group.items.length);
                    return (
                        <div
                            key={group.id}
                            className="stk-layer"
                            data-layer={index}
                            aria-hidden="true"
                            style={{
                                left: pct((BOX.x - left) / width),
                                top: pct((y + BOX.y - top) / height),
                                width: pct(BOX.width / width),
                                height: pct(BOX.height / height),
                                // Starts pressed against the middle layer (stack.css).
                                '--stk-from': pct(((middle - index) * GAP) / BOX.height),
                                '--stk-delay': `${300 + index * 40}ms`,
                            }}
                        >
                            <svg viewBox={`${BOX.x} ${BOX.y} ${BOX.width} ${BOX.height}`} className="stk-svg">
                                <path d={SLAB} transform={`translate(0 ${SHADOW}) ${ISO}`} className="stk-shadow" />
                                {Array.from({ length: THICK / 2 }, (_, i) => (
                                    <path key={i} d={SLAB} transform={`translate(0 ${THICK - i * 2}) ${ISO}`} className="stk-side" />
                                ))}
                                <a href={`#${group.id}`} tabIndex={-1}>
                                    <path d={SLAB} transform={ISO} className="stk-top" vectorEffect="non-scaling-stroke" />
                                </a>
                                <g className="stk-glyphs" fill="currentColor">
                                    {group.items.map((tool, i) => (
                                        <g
                                            key={tool.name}
                                            transform={`${ISO} translate(${spots[i].u - GLYPH / 2} ${spots[i].v - GLYPH / 2}) scale(${GLYPH / 24})`}
                                        >
                                            <ToolShape tool={tool} />
                                        </g>
                                    ))}
                                </g>
                            </svg>
                        </div>
                    );
                })}

            {/* Labels, level with each layer's right-hand corner. */}
            <ul className="stk-labels">
                {layers.map((group, index) => (
                    <li
                        key={group.id}
                        className="stk-label"
                        data-layer={index}
                        style={{
                            left: pct((U * CX - RADIUS * 0.25 - left) / width),
                            top: pct((index * GAP + U * CY - top) / height),
                            '--stk-delay': `${1000 + index * 60}ms`,
                        }}
                    >
                        <a href={`#${group.id}`} className="stk-label-link">
                            <span className="stk-leader" aria-hidden="true" />
                            <span>
                                <span className="stk-label-name">{group.label}</span>
                                <span className="stk-label-count">{group.items.length} tools</span>
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
