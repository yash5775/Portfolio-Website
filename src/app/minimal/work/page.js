import Arrive from '@/components/minimal/Arrive';
import Reveal from '@/components/minimal/Reveal';
import Shelf from '@/components/minimal/Shelf';
import { ExternalLink, MoreLink } from '@/components/minimal/links';
import ProjectGroupRow from '@/components/minimal/ProjectGroupRow';
import { ProjectShelfCard, ShelfHeading } from '@/components/minimal/StoreCards';
import { WHATSAPP, minimalPath, motionPathFor } from '@/components/minimal/content';
import { projects } from '@/data/projects';

export const metadata = {
    title: 'Projects | Yash Chaniyara',
    description: 'Marketplace and directory products built at FewTone (Anokhi Reet, Zoset, Explore AI Tools, Bricks), plus earlier freelance websites.',
    alternates: { canonical: motionPathFor('/work') },
};

// One shelf per kind of work, as the Apple Store has one per kind of product. FewTone's cards
// take the store's two tones (`split`): their pictures are mockups on a flat colour, which cut out
// cleanly; Freelance's are photographs, which keep their own backgrounds.
const shelves = [
    { type: 'FewTone', title: 'FewTone.', line: 'Products I build at work.', split: true },
    { type: 'Freelance', title: 'Freelance.', line: 'Earlier websites, built for clients.' },
].map((shelf) => ({ ...shelf, projects: projects.filter((project) => project.type === shelf.type) }));

// The id of a project's card in the shelves, for the row of kinds of website to point at.
const cardId = (project) => `project-${project.slug}`;

// One picture per kind of website (projects.js, `group`), in the order they first appear, rather
// than one per project: the shelves below already show every project.
const groups = [...Map.groupBy(projects, (project) => project.group)].map(([title, members]) => ({
    title,
    target: cardId(members[0]),
    count: members.length,
    pictures: members.slice(0, 2).map(({ image, color }) => ({ image, color })),
}));

// Laid out as the Apple Store page: its title and headline, its row of product pictures (here one
// per kind of website, ProjectGroupRow.jsx), then a shelf of cards for each kind of work
// (StoreCards.jsx; measurements in minimal.css, "Store").
export default function AppleWork() {
    return (
        // The store's light grey page, so the white of the picture row and the cards' shadows read.
        <div className="bg-(--a-bg-alt) pt-[96px] md:pt-[120px]">
            <Arrive className="a-store-hero">
                <h1 className="a-store-title">Work</h1>
                <div className="a-store-aside">
                    <p className="a-store-aside-title">Find the project closest to yours.</p>
                    <div className="a-store-links">
                        <ExternalLink href={WHATSAPP}>Message me on WhatsApp</ExternalLink>
                        <MoreLink href={minimalPath('/compare')}>Compare projects</MoreLink>
                    </div>
                </div>
            </Arrive>

            <Arrive step={1} className="mt-14 md:mt-[76px]">
                <ProjectGroupRow groups={groups} />
            </Arrive>

            {shelves.map((shelf, index) => (
                <section
                    key={shelf.type}
                    aria-labelledby={`shelf-${shelf.type}`}
                    className={index === 0 ? 'mt-[72px] md:mt-[94px]' : 'mt-14 md:mt-16'}
                >
                    {/* The heading and the row of cards arrive separately, each as it comes into
                        view. As one piece, a shelf low on the page started with its heading while
                        its cards were still below the window, and had finished before they came up.
                        Then the cards come in one after another (a-cascade, minimal.css). */}
                    <Reveal>
                        <ShelfHeading id={`shelf-${shelf.type}`} title={shelf.title} line={shelf.line} />
                    </Reveal>
                    <Reveal className="a-cascade">
                        <Shelf id={`shelf-${shelf.type}-cards`} label={`${shelf.type} projects`}>
                            {shelf.projects.map((project, cardIndex) => (
                                <ProjectShelfCard
                                    key={project.slug}
                                    index={cardIndex}
                                    id={cardId(project)}
                                    project={project}
                                    split={shelf.split}
                                    sizes="(max-width: 767px) 309px, 400px"
                                />
                            ))}
                        </Shelf>
                    </Reveal>
                </section>
            ))}

            {/* The contact section that follows (layout.js) is the same grey, so a rule in the
                column marks where this page ends. */}
            <div aria-hidden="true" className="mt-[100px] px-(--a-store-inset) md:mt-[120px]">
                <div className="border-t border-(--a-sep)" />
            </div>
        </div>
    );
}
