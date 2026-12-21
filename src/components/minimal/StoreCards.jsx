import Image from 'next/image';
import Link from 'next/link';
import Chevron from './Chevron';
import { projectHref } from './content';

// Pieces of the Apple Store page (apple.com/store), measured from a screen recording of it in
// Safari: its two-tone shelf headings, its "The latest" cards and its row of product pictures.
// Sizes and timings are in minimal.css, "Store".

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
// button in the corner. The whole card is the link.
export function ProjectShelfCard({ project, sizes = '400px' }) {
    return (
        <li className="a-shelf-item">
            <Link
                href={projectHref(project)}
                data-on={project.onColor}
                style={{ '--t-bg': project.color }}
                className="a-shelf-card a-tile corner-continuous"
            >
                <div className="a-shelf-card-text">
                    <p className="a-shelf-card-eyebrow">{project.category}</p>
                    <h3 className="a-shelf-card-title">{project.title}</h3>
                    <p className="a-shelf-card-line">{project.tagline}</p>
                </div>
                <div className="a-shelf-card-media">
                    <Image src={project.image} alt="" fill sizes={sizes} className="object-cover" />
                </div>
                <span className="a-card-button" aria-hidden="true">
                    <Chevron />
                </span>
            </Link>
        </li>
    );
}

// The store's row of product pictures (Mac, iPhone, iPad...), one per project, each a link to it.
// Scrolls sideways where it doesn't fit.
export function ProjectPictureRow({ projects, label = 'Projects' }) {
    return (
        <nav aria-label={label} className="a-chiclets">
            <ul className="a-chiclets-list">
                {projects.map((project) => (
                    <li key={project.slug}>
                        <Link href={projectHref(project)} className="a-chiclet">
                            <span className="a-chiclet-picture corner-continuous" style={{ backgroundColor: project.color }}>
                                <Image src={project.image} alt="" fill sizes="120px" className="object-cover" />
                            </span>
                            <span className="a-chiclet-label">{project.title}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
