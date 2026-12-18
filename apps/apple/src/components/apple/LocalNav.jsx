import Link from 'next/link';
import { displayLink, liveLink } from '@portfolio/shared/projects';
import { projectHref, specsHref } from './content';

// apple.com's product-page bar, under the global one: the project's name, its two pages and a
// Visit pill. The page being shown is grey and not a link. On narrow phones it is hidden too,
// so the name keeps its room (the name itself leads back to the overview).
export default function LocalNav({ project, current }) {
    const live = liveLink(project);
    const pages = [
        { key: 'overview', title: 'Overview', href: projectHref(project) },
        { key: 'specs', title: 'Tech Specs', href: specsHref(project) },
    ];

    return (
        <nav aria-label={project.title} className="a-localnav mt-12">
            <div className="mx-auto flex h-[52px] max-w-[1024px] items-center gap-4 px-4 md:px-[22px]">
                <p className="a-localnav-title min-w-0 flex-1 truncate">
                    <Link href={projectHref(project)}>{project.title}</Link>
                </p>
                <ul className="flex flex-none items-center gap-4 md:gap-6">
                    {pages.map((page) => (
                        <li key={page.key} className={page.key === current ? 'max-[419px]:hidden' : undefined}>
                            {page.key === current ? (
                                <span aria-current="page" className="a-localnav-link">{page.title}</span>
                            ) : (
                                <Link href={page.href} className="a-localnav-link inline-block py-4">{page.title}</Link>
                            )}
                        </li>
                    ))}
                    {live && (
                        <li>
                            <a href={live} target="_blank" rel="noopener noreferrer" className="a-localnav-btn">
                                Visit
                                <span className="sr-only"> {displayLink(live)} (opens in a new tab)</span>
                            </a>
                        </li>
                    )}
                </ul>
            </div>
        </nav>
    );
}
