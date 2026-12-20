import Link from 'next/link';
import { featuredProjects } from '@/data/projects';
import StyleSwitch from './StyleSwitch';
import { EMAIL, GITHUB, INSTAGRAM, LINKEDIN, PHONE_DISPLAY, PHONE_LINK, WHATSAPP, minimalPath, projectHref } from './content';

const columns = [
    {
        title: 'Explore',
        links: [
            { name: 'Home', href: minimalPath() },
            { name: 'Work', href: minimalPath('/work') },
            { name: 'Compare', href: minimalPath('/compare') },
            { name: 'Stack', href: minimalPath('/stack') },
            { name: 'About', href: minimalPath('/about') },
            { name: 'Resume', href: minimalPath('/resume') },
        ],
    },
    {
        title: 'Projects',
        links: featuredProjects.map((project) => ({ name: project.title, href: projectHref(project) })),
    },
    {
        title: 'Connect',
        links: [
            { name: 'LinkedIn', href: LINKEDIN, external: true },
            { name: 'GitHub', href: GITHUB, external: true },
            { name: 'WhatsApp', href: WHATSAPP, external: true },
            { name: 'Instagram', href: INSTAGRAM, external: true },
        ],
    },
    {
        title: 'Contact',
        links: [
            { name: EMAIL, href: `mailto:${EMAIL}` },
            { name: PHONE_DISPLAY, href: PHONE_LINK },
        ],
    },
    {
        title: 'Style',
        links: [{ name: 'Switch to Motion', styleSwitch: true }],
    },
];

const linkClass = 'text-(--a-text-2) hover:text-(--a-text) hover:underline';

// apple.com's footer: small grey type in columns, with the copyright line underneath.
export default function AppleFooter() {
    return (
        <footer className="a-small bg-(--a-bg-alt) text-(--a-text-2)">
            <div className="mx-auto max-w-[980px] px-[22px] pb-5">
                <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-(--a-sep) pt-8 md:grid-cols-3 lg:grid-cols-5">
                    {columns.map((column) => (
                        <div key={column.title}>
                            <h2 className="font-semibold text-(--a-text)">{column.title}</h2>
                            <ul className="mt-2 flex flex-col gap-2">
                                {column.links.map((link) => (
                                    <li key={link.name}>
                                        {link.external ? (
                                            <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                                {link.name}
                                                <span className="sr-only"> (opens in a new tab)</span>
                                            </a>
                                        ) : link.styleSwitch ? (
                                            <StyleSwitch className={linkClass} />
                                        ) : link.href.startsWith('/') ? (
                                            <Link href={link.href} className={linkClass}>{link.name}</Link>
                                        ) : (
                                            <a href={link.href} className={`${linkClass} break-all`}>{link.name}</a>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-8 flex flex-col gap-2 border-t border-(--a-sep) pt-4 md:flex-row md:justify-between">
                    <p>Copyright © {new Date().getFullYear()} Yash Chaniyara. All rights reserved.</p>
                    <p>Ahmedabad, India</p>
                </div>
            </div>
        </footer>
    );
}
