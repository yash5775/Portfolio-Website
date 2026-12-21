// The chevron in the Apple Store's round buttons (a card's corner button, a shelf's paddles):
// 8.5 by 14 points, measured from a recording of the store page in Safari. Points right unless
// `direction` is 'previous'.
export default function Chevron({ direction = 'next' }) {
    return (
        <svg width="9" height="14" viewBox="0 0 9 14" fill="none" aria-hidden="true">
            <path
                d={direction === 'previous' ? 'M7.5 1.5 2 7l5.5 5.5' : 'M1.5 1.5 7 7l-5.5 5.5'}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
