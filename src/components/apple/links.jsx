import Link from 'next/link';

// Apple's text links: "Learn more ›" for pages on this site, "Visit site ↗" for other sites.

function Chevron() {
    return (
        <svg width="7" height="12" viewBox="0 0 7 12" fill="none" aria-hidden="true" className="ml-1 inline-block align-[-0.05em]">
            <path d="M1 1l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function Arrow() {
    return (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true" className="ml-1 inline-block align-[0.02em]">
            <path d="M2 8l6-6M3 2h5v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export function MoreLink({ href, className = '', children }) {
    return (
        <Link href={href} className={`a-link ${className}`}>
            {children}
            <Chevron />
        </Link>
    );
}

export function ExternalLink({ href, className = '', children }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={`a-link ${className}`}>
            {children}
            <Arrow />
            <span className="sr-only"> (opens in a new tab)</span>
        </a>
    );
}
