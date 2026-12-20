import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

// The lime pill with the arrow circle beside it (the home page's "About Me" button), for the
// main action of a page. `external` opens another site in a new tab.
export default function PillLink({ href, external = false, children, className = '' }) {
    const inner = (
        <>
            <span className="relative rounded-full bg-[#cced00] font-medium text-lg overflow-hidden transition-colors duration-300 group-hover:bg-ink group-hover:text-page text-black">
                <span className="block px-7 py-3.5 transition-transform duration-300 ease-[0.76, 0, 0.24, 1] group-hover:-translate-y-full">
                    {children}
                </span>
                <span aria-hidden="true" className="block absolute top-0 left-0 w-full px-7 py-3.5 text-center transition-transform duration-300 ease-[0.76, 0, 0.24, 1] translate-y-full group-hover:translate-y-0">
                    {children}
                </span>
            </span>
            <span aria-hidden="true" className="w-[52px] h-[52px] rounded-full bg-[#cced00] flex items-center justify-center text-black overflow-hidden relative transition-colors duration-300 group-hover:bg-ink group-hover:text-page">
                <ArrowUpRight size={22} strokeWidth={2.5} className="absolute transition-all duration-300 ease-[0.76, 0, 0.24, 1] group-hover:-translate-y-[150%] group-hover:translate-x-[150%]" />
                <ArrowUpRight size={22} strokeWidth={2.5} className="absolute transition-all duration-300 ease-[0.76, 0, 0.24, 1] translate-y-[150%] -translate-x-[150%] group-hover:translate-y-0 group-hover:translate-x-0" />
            </span>
        </>
    );

    const classes = `group inline-flex items-center gap-0.5 hover:scale-105 transition-transform duration-300 ${className}`;

    if (external) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
                {inner}
                <span className="sr-only"> (opens in a new tab)</span>
            </a>
        );
    }
    return (
        <Link href={href} className={classes}>
            {inner}
        </Link>
    );
}
