'use client';

import Image from 'next/image';

// The store's row of product pictures (Mac, iPhone, iPad...), here one per kind of website
// (projects.js, `group`) rather than one per project. A kind with more than one project shows
// a stack: its first project's picture in front, the next one behind it.
//
// Each links to its first project's card in the shelves below. With script, the shelf slides
// sideways to that card and the page moves only as far as it takes to show the whole shelf
// (not at all when it's already in view); reduced motion jumps instead. Focus goes to the card,
// as following a link should. Without script it's a plain jump to the card.
function showCard(event, id) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const card = document.getElementById(id);
    const shelf = card?.parentElement;
    const section = card?.closest('section');
    if (!card || !shelf || !section) return;
    event.preventDefault();
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    // Lines the card up where the first one sits at rest. Measured from the first card, not read
    // from the shelf's scroll-padding, whose percentage getComputedStyle leaves unresolved.
    shelf.scrollTo({ left: card.offsetLeft - shelf.firstElementChild.offsetLeft, behavior });
    section.scrollIntoView({ behavior, block: 'nearest' });
    card.querySelector('a')?.focus({ preventScroll: true });
}

// groups: [{ title, target, count, pictures: [{ image, color }] }], `target` being the id of the
// first project's card and `pictures` at most two, front first.
export default function ProjectGroupRow({ groups, label = 'Kinds of website' }) {
    return (
        <nav aria-label={label} className="a-chiclets">
            <ul className="a-chiclets-list">
                {groups.map((group) => (
                    <li key={group.title}>
                        <a href={`#${group.target}`} onClick={(event) => showCard(event, group.target)} className="a-chiclet">
                            <span className="a-chiclet-stack">
                                {/* Behind first, so the front picture is drawn over it. */}
                                {[...group.pictures].reverse().map((picture, index, all) => {
                                    const behind = index < all.length - 1;
                                    return (
                                        <span
                                            key={picture.image}
                                            className={`a-chiclet-picture corner-continuous${behind ? ' a-chiclet-picture-behind' : ''}`}
                                            style={{ backgroundColor: picture.color }}
                                        >
                                            <Image src={picture.image} alt="" fill sizes={behind ? '100px' : '120px'} className="object-cover" />
                                        </span>
                                    );
                                })}
                            </span>
                            <span className="a-chiclet-label">{group.title}</span>
                            <span className="sr-only">, {group.count} {group.count === 1 ? 'project' : 'projects'}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
