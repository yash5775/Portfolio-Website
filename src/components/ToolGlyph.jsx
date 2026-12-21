import { toolIconPaths } from '@/lib/toolIcons';

// A tool's logo, or its monogram when it has none (src/lib/stack.js), on a 24 x 24 grid in the
// current text colour. Decorative: the tool's name is always written beside it.
// Used by both styles' Stack pages, so it carries no CSS of its own.

// Just the shape, for drawing inside another SVG (the Minimal style's layer drawing).
export function ToolShape({ tool }) {
    const d = tool.icon && toolIconPaths[tool.icon];
    if (d) return <path d={d} />;
    const mono = tool.mono ?? tool.name.slice(0, 2);
    return (
        <text
            x="12"
            y="12"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={mono.length > 2 ? 9.5 : 12.5}
            fontWeight="700"
            letterSpacing="-0.04em"
        >
            {mono}
        </text>
    );
}

export default function ToolGlyph({ tool, className }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
            <ToolShape tool={tool} />
        </svg>
    );
}
