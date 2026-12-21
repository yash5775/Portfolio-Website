// The gap between steps of a page's opening sequence (heading, then text, then buttons, then
// picture). Reloading apple.com/mac in Safari, its row of products comes in left to right
// 147ms apart on average.
export const STAGGER_MS = 150;

// Reveal's twin for content already on screen when the page opens, like a page's heading.
// Exactly the same rise and fade (minimal.css, "Arrive on load", from the same tokens), as a CSS
// animation that starts with the first paint instead of waiting for the page's script to run,
// which a phone can take several hundred milliseconds to do. `step` is the item's place in the
// opening sequence.
export default function Arrive({ as: Tag = 'div', step = 0, className, children, ...rest }) {
    return (
        <Tag
            className={className ? `a-arrive ${className}` : 'a-arrive'}
            style={step ? { animationDelay: `${step * STAGGER_MS}ms` } : undefined}
            {...rest}
        >
            {children}
        </Tag>
    );
}
