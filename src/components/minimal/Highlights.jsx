import Link from 'next/link';
import Chevron from './Chevron';
import Shelf from './Shelf';

// apple.com's "Get the highlights", on the Apple Store's shelf: cards in a row that scrolls
// sideways, with round paddles under it (Shelf.jsx). Each item is { value, label } and can carry
// an `eyebrow` (the project) and an `href` (its page). A card with a link is the store's card:
// it lifts under the pointer and has the round button in its corner (minimal.css, "Store").
// Cards without links make the row itself focusable, so it can still be scrolled by keyboard.
export default function Highlights({ id, label, items, cardClassName = 'bg-(--a-tile)' }) {
    const linked = items.some((item) => item.href);

    return (
        <Shelf id={id} label={label} focusable={!linked} align="site">
            {items.map((item) => {
                const content = (
                    <>
                        {item.eyebrow && <p className="a-caption font-semibold text-(--a-text-2)">{item.eyebrow}</p>}
                        <p className="mt-auto">
                            <span className="a-gallery-value block">{item.value}</span>
                            <span className="a-subhead mt-2 block text-(--a-text-2)">{item.label}</span>
                        </p>
                    </>
                );
                const card = `a-shelf-card a-tile corner-continuous p-8 md:p-10 ${cardClassName}`;
                return (
                    <li key={`${item.eyebrow ?? ''}${item.value}${item.label}`} className="a-shelf-item">
                        {item.href ? (
                            // The bottom padding keeps the text clear of the corner button.
                            <Link href={item.href} className={`${card} pb-[76px] md:pb-[76px]`}>
                                {content}
                                <span className="a-card-button" aria-hidden="true">
                                    <Chevron />
                                </span>
                            </Link>
                        ) : (
                            <div className={card}>{content}</div>
                        )}
                    </li>
                );
            })}
        </Shelf>
    );
}
