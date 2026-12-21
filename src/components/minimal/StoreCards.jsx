import Image from 'next/image';
import Link from 'next/link';
import { STAGGER_MS } from './Arrive';
import Chevron from './Chevron';
import { projectHref } from './content';

// Pieces of the Apple Store page (apple.com/store), measured from a screen recording of it in
// Safari: its two-tone shelf headings and its "The latest" cards. Its row of product pictures is
// ProjectGroupRow.jsx. Sizes and timings are in minimal.css, "Store".

// "The latest. Wonderful and colourful choices.": a name in the text colour, then a line in grey,
// one size and weight.
export function ShelfHeading({ id, title, line, as: Tag = 'h2', className = '' }) {
    return (
        <Tag id={id} className={`a-shelf-heading ${className}`}>
            {title} <span className="a-shelf-heading-line">{line}</span>
        </Tag>
    );
}

// The project's own colour behind its picture, as on the store's "The latest" cards: a small
// label, the name and one line at the top, the picture at the bottom, and the store's round
// button in the corner. The whole card is the link. `id` lets a link elsewhere on the page point
// at the card (Work's row of kinds of website, ProjectGroupRow.jsx).
//
// `split` draws the store's two tones instead, for a project that has them (projects.js,
// `shelf`): a light top, a band of colour from partway down the picture, and the devices on a
// transparent background so they sit across the line, as the store's products do. Each card sets
// its own line, so along the row it falls at a different height in each, as on the store.
//
// `index` is the card's place in its shelf: inside an a-cascade Reveal the cards arrive one after
// another, STAGGER_MS apart (minimal.css, "Cascade").
export function ProjectShelfCard({ project, sizes = '400px', id, split = false, index = 0 }) {
    const tones = split ? project.shelf : null;
    return (
        <li id={id} className="a-shelf-item a-cascade-item" style={{ '--a-item-delay': `${index * STAGGER_MS}ms` }}>
            <Link
                href={projectHref(project)}
                data-on={tones ? 'dark' : project.onColor}
                data-split={tones ? '' : undefined}
                style={
                    tones
                        ? { '--t-bg': tones.top, '--t-band': tones.band, '--t-line': `${tones.line * 100}%` }
                        : { '--t-bg': project.color }
                }
                className="a-shelf-card a-tile corner-continuous"
            >
                <div className="a-shelf-card-text">
                    <p className="a-shelf-card-eyebrow">{project.category}</p>
                    <h3 className="a-shelf-card-title">{project.title}</h3>
                    <p className="a-shelf-card-line">{project.tagline}</p>
                </div>
                <div className="a-shelf-card-media">
                    <Image src={tones ? tones.picture : project.image} alt="" fill sizes={sizes} className="object-cover" />
                </div>
                <span className="a-card-button" aria-hidden="true">
                    <Chevron />
                </span>
            </Link>
        </li>
    );
}
