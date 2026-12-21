import Image from 'next/image';
import Link from 'next/link';
import { CreditCard, Database, Layers, Rocket, ShieldCheck, Smartphone } from 'lucide-react';
import Arrive from '@/components/minimal/Arrive';
import Reveal from '@/components/minimal/Reveal';
import HeroPortrait from '@/components/minimal/HeroPortrait';
import Highlights from '@/components/minimal/Highlights';
import { ProjectPicture } from '@/components/minimal/bits';
import { teaserRows } from '@/components/minimal/compare';
import { MoreLink } from '@/components/minimal/links';
import { RESUME_URL, minimalPath, motionPathFor, projectHref } from '@/components/minimal/content';
import { displayLink, featuredProjects, getProject, liveLink } from '@/data/projects';

export const metadata = {
    title: 'Yash Chaniyara | Full-Stack Developer',
    description: 'Full-stack developer at FewTone in Ahmedabad. Marketplace and directory products on web, iOS and Android: Anokhi Reet, Zoset, Explore AI Tools and Bricks.',
    alternates: { canonical: motionPathFor('/') },
};

const SECTION = 'py-[100px] md:py-[140px]';

// The strongest figure from each product, in the order the gallery shows them:
// [project, index in its metrics]. Values and labels come from projects.js.
const HIGHLIGHTS = [
    ['anokhi-reet', 0],
    ['anokhi-reet', 2],
    ['explore-ai-tools', 0],
    ['zoset', 0],
    ['anokhi-reet', 4],
    ['anokhi-reet', 5],
    ['explore-ai-tools', 2],
    ['bricks', 3],
];

const highlights = HIGHLIGHTS.map(([slug, index]) => {
    const project = getProject(slug);
    return { ...project.metrics[index], eyebrow: project.title, href: projectHref(project), tone: project.shelf?.top };
});

// "Why Apple"-style reasons. Each one names the project that shows it, and links there.
const reasons = [
    {
        Icon: Smartphone,
        color: 'blue',
        title: 'Web, iOS and Android.',
        body: 'Next.js on the web, wrapped with Capacitor for the stores. Anokhi Reet has shipped 25 App Store and Google Play releases.',
        slug: 'anokhi-reet',
    },
    {
        Icon: Database,
        color: 'green',
        title: 'Backend first.',
        body: '210 row-level security policies rewritten across 133 tables to check auth once per query, clearing 118 performance warnings.',
        slug: 'anokhi-reet',
    },
    {
        Icon: ShieldCheck,
        color: 'orange',
        title: 'Careful releases.',
        body: 'Anokhi Reet moved to Cloudflare Workers through a 5% → 50% → 100% canary rollout, without a single 5xx error.',
        slug: 'anokhi-reet',
    },
    {
        Icon: Rocket,
        color: 'purple',
        title: 'Fast to production.',
        body: 'Explore AI Tools went from first commit to production in one week, with scripted deploys that can roll back.',
        slug: 'explore-ai-tools',
    },
    {
        Icon: CreditCard,
        color: 'pink',
        title: 'Money, handled with care.',
        body: 'On Zoset the buyer pays at checkout, and the seller is paid only after the outfit has been delivered.',
        slug: 'zoset',
    },
    {
        Icon: Layers,
        color: 'teal',
        title: 'The whole product.',
        body: 'Primary developer of Anokhi Reet, with about 2,950 of its ~3,550 commits, and of Zoset, with 875 of its 930.',
        slug: 'zoset',
    },
];

// apple.com's home page tiles: one product each, its name and line at the top, two buttons, and
// its picture at the bottom on the picture's own colour. The first two run full width.
// The tile's contents come in the way the hero's do, one piece after another as the tile comes into
// view (its name, its line, its buttons, then its picture), and the picture grows to full size as
// it rises, like the hero portrait (minimal.css, "Picture grow"). The tile itself stays put, as
// the page does behind the hero. overflow-clip, not overflow-hidden, so the picture's grow follows
// the page's scroll rather than the tile's (which never scrolls).
function Promo({ project, wide }) {
    const live = liveLink(project);
    return (
        <li className={wide ? 'md:col-span-2' : undefined}>
            <div
                data-on={project.onColor}
                style={{ '--t-bg': project.color }}
                className="a-tile corner-continuous flex h-full flex-col overflow-clip text-center"
            >
                <div className="px-6 pt-12 md:pt-14">
                    <Reveal>
                        <p className="a-caption font-semibold text-(--t-text-2)">{project.category}</p>
                        <h3 className={`${wide ? 'a-headline' : 'a-title'} mt-1`}>{project.title}</h3>
                    </Reveal>
                    <Reveal as="p" className={`${wide ? 'a-subhead' : 'a-body'} mx-auto mt-3 max-w-[560px] text-(--t-text-2)`}>
                        {project.tagline}
                    </Reveal>
                    <Reveal className="mt-6 flex flex-wrap items-center justify-center gap-3">
                        <Link href={projectHref(project)} className="a-tile-btn">
                            Learn more<span className="sr-only"> about {project.title}</span>
                        </Link>
                        {live && (
                            <a href={live} target="_blank" rel="noopener noreferrer" className="a-tile-btn-secondary">
                                Visit<span className="sr-only"> {displayLink(live)} (opens in a new tab)</span>
                            </a>
                        )}
                    </Reveal>
                </div>
                <Reveal className="mt-auto pt-8 md:pt-10">
                    <div className="a-grow-track">
                        {/* Grows from its bottom edge, which sits on the tile's. */}
                        <div className={`a-grow relative mx-auto aspect-[16/10] w-full origin-bottom ${wide ? 'max-w-[820px]' : ''}`}>
                            <Image
                                src={project.image}
                                alt={project.alt}
                                fill
                                sizes={wide ? '(max-width: 820px) 100vw, 820px' : '(max-width: 768px) 100vw, 50vw'}
                                className="object-cover"
                            />
                        </div>
                    </div>
                </Reveal>
            </div>
        </li>
    );
}

export default function AppleHome() {
    return (
        <>
            {/* Hero. overflow-clip, not overflow-hidden: a hidden section would count as the scroller
                for the portrait's scroll-driven zoom (minimal.css), and it never scrolls. */}
            <section className="overflow-clip pb-[100px] pt-[104px] text-center md:pb-[140px] md:pt-[128px]">
                <div className="mx-auto max-w-[980px] px-[22px]">
                    <Arrive>
                        <h1>
                            <span className="a-eyebrow block">Yash Chaniyara</span>
                            <span className="a-hero mt-3 block">
                                Full-stack developer <span className="whitespace-nowrap">& AI builder.</span>
                            </span>
                        </h1>
                    </Arrive>
                    <Arrive step={1}>
                        <p className="a-subhead mx-auto mt-6 max-w-[640px] text-(--a-text-2)">
                            I build marketplace products end to end at FewTone in Ahmedabad, from the database to the App Store.
                        </p>
                    </Arrive>
                    <Arrive step={2} className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Link href={minimalPath('/work')} className="a-btn">See my work</Link>
                        <a href={RESUME_URL} download="Yash_Chaniyara_Resume.pdf" className="a-btn-secondary">Download resume</a>
                    </Arrive>
                </div>
                <HeroPortrait />
            </section>

            {/* Product tiles */}
            <section aria-labelledby="products-heading" className="px-3 pb-3">
                <h2 id="products-heading" className="sr-only">Products</h2>
                <ul className="mx-auto grid max-w-[1680px] gap-3 md:grid-cols-2">
                    {featuredProjects.map((project, index) => (
                        <Promo key={project.slug} project={project} wide={index < 2} />
                    ))}
                </ul>
            </section>

            {/* Get the highlights */}
            <section aria-labelledby="highlights-heading" className={`bg-(--a-bg-alt) ${SECTION}`}>
                <Reveal className="mx-auto mb-10 flex max-w-[1200px] flex-wrap items-end justify-between gap-4 px-[22px] md:mb-12">
                    <h2 id="highlights-heading" className="a-headline">Get the highlights.</h2>
                    <MoreLink href={minimalPath('/work')} className="a-body pb-2">See all projects</MoreLink>
                </Reveal>
                <Reveal>
                    <Highlights id="home-highlights" label="Highlights" items={highlights} />
                </Reveal>
            </section>

            {/* Why work with me */}
            <section aria-labelledby="why-heading" className={SECTION}>
                <div className="mx-auto max-w-[1200px] px-3 md:px-[22px]">
                    <Reveal className="mb-10 max-w-[760px] px-[10px] md:mb-12 md:px-0">
                        <h2 id="why-heading" className="a-headline">Why work with me.</h2>
                        <p className="a-subhead mt-4 text-(--a-text-2)">
                            The parts users never see, done properly. Each one is in a product you can look at.
                        </p>
                    </Reveal>
                    <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {reasons.map(({ Icon, color, title, body, slug }) => {
                            const project = getProject(slug);
                            return (
                                <Reveal
                                    as="li"
                                    key={title}
                                    className="a-tile corner-continuous flex flex-col bg-(--a-tile) p-8 md:p-10"
                                >
                                    <Icon size={40} strokeWidth={1.5} aria-hidden="true" style={{ color: `var(--a-${color})` }} />
                                    <h3 className="a-card-title mt-6">{title}</h3>
                                    <p className="a-body mt-3 text-(--a-text-2)">{body}</p>
                                    <div className="mt-auto pt-6">
                                        <MoreLink href={projectHref(project)} className="a-body">
                                            See how<span className="sr-only"> on {project.title}</span>
                                        </MoreLink>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </ul>
                </div>
            </section>

            {/* Compare */}
            <section aria-labelledby="compare-heading" className={`bg-(--a-bg-alt) ${SECTION}`}>
                <div className="mx-auto max-w-[1200px] px-[22px]">
                    <Reveal className="mx-auto max-w-[760px] text-center">
                        <h2 id="compare-heading" className="a-headline">Which project is closest to yours?</h2>
                        <p className="a-subhead mt-4 text-(--a-text-2)">Four products, side by side.</p>
                    </Reveal>
                    <Reveal className="mt-12 md:mt-16">
                        <div className="a-compare a-compare-scroll text-center" style={{ '--rows': 4 + teaserRows.length }}>
                            {featuredProjects.map((project) => (
                                <section key={project.slug} aria-label={project.title} className="a-compare-col">
                                    <div className="a-tile-sm corner-continuous overflow-hidden">
                                        <ProjectPicture project={project} decorative sizes="280px" />
                                    </div>
                                    <h3 className="a-card-title pt-6">{project.title}</h3>
                                    <p className="a-body pt-2 text-(--a-text-2)">{project.tagline}</p>
                                    <div className="pb-8 pt-4">
                                        <MoreLink href={projectHref(project)} className="a-body">
                                            Learn more<span className="sr-only"> about {project.title}</span>
                                        </MoreLink>
                                    </div>
                                    {teaserRows.map((row) => (
                                        <div key={row.label} className="a-compare-cell">
                                            <p className="a-caption text-(--a-text-2)">{row.label}</p>
                                            <div className="a-body mt-1">{row.render(project)}</div>
                                        </div>
                                    ))}
                                </section>
                            ))}
                        </div>
                    </Reveal>
                    <Reveal className="mt-10 text-center">
                        <MoreLink href={minimalPath('/compare')} className="a-subhead">Compare all projects</MoreLink>
                    </Reveal>
                </div>
            </section>
        </>
    );
}
