import Arrive from '@/components/minimal/Arrive';
import Reveal from '@/components/minimal/Reveal';
import Shelf from '@/components/minimal/Shelf';
import { ExternalLink, MoreLink } from '@/components/minimal/links';
import { ProjectPictureRow, ProjectShelfCard, ShelfHeading } from '@/components/minimal/StoreCards';
import { WHATSAPP, minimalPath, motionPathFor } from '@/components/minimal/content';
import { projects } from '@/data/projects';

export const metadata = {
    title: 'Projects | Yash Chaniyara',
    description: 'Marketplace and directory products built at FewTone (Anokhi Reet, Zoset, Explore AI Tools, Bricks), plus earlier freelance websites.',
    alternates: { canonical: motionPathFor('/work') },
};

// One shelf per kind of work, as the Apple Store has one per kind of product.
const shelves = [
    { type: 'FewTone', title: 'FewTone.', line: 'Products I build at work.' },
    { type: 'Freelance', title: 'Freelance.', line: 'Earlier websites, built for clients.' },
].map((shelf) => ({ ...shelf, projects: projects.filter((project) => project.type === shelf.type) }));

// Laid out as the Apple Store page: its title and headline, its row of product pictures, then a
// shelf of cards for each kind of work (StoreCards.jsx; measurements in minimal.css, "Store").
export default function AppleWork() {
    return (
        // The store's light grey page, so the white of the picture row and the cards' shadows read.
        <div className="bg-(--a-bg-alt) pb-[100px] pt-[96px] md:pb-[140px] md:pt-[120px]">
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
                <ProjectPictureRow projects={projects} />
            </Arrive>

            {shelves.map((shelf, index) => (
                <section
                    key={shelf.type}
                    aria-labelledby={`shelf-${shelf.type}`}
                    className={index === 0 ? 'mt-[72px] md:mt-[94px]' : 'mt-14 md:mt-16'}
                >
                    <Reveal>
                        <ShelfHeading id={`shelf-${shelf.type}`} title={shelf.title} line={shelf.line} />
                        <Shelf id={`shelf-${shelf.type}-cards`} label={`${shelf.type} projects`}>
                            {shelf.projects.map((project) => (
                                <ProjectShelfCard key={project.slug} project={project} sizes="(max-width: 767px) 309px, 400px" />
                            ))}
                        </Shelf>
                    </Reveal>
                </section>
            ))}
        </div>
    );
}
