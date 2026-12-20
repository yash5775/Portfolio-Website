import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import LargeFooter from '@/components/ui/LargeFooter';
import MaskedText from '@/components/bits/MaskedText';
import CompareProjects from '@/components/ui/CompareProjects';
import JsonLd from '@/components/JsonLd';
import { SITE_NAME, SITE_URL, pagePath } from '@/lib/site';
import { figuresAsOf } from '@/data/projects';

const title = 'Compare projects';
const description = 'Compare Yash Chaniyara’s projects side by side: platforms, role, the tech in every layer, and a key figure for each.';

export const metadata = {
    title,
    description,
    alternates: { canonical: pagePath('/compare') },
    openGraph: { title: `${title} | ${SITE_NAME}`, description, url: pagePath('/compare'), siteName: SITE_NAME, locale: 'en_US', images: ['/opengraph-image.png'], type: 'website' },
    twitter: { card: 'summary_large_image', title: `${title} | ${SITE_NAME}`, description, images: ['/opengraph-image.png'] },
};

const PAGE = 'px-4 md:px-12 lg:px-20 max-w-[1600px] mx-auto';
const LABEL = 'font-mono text-xs md:text-sm uppercase tracking-widest';

const jsonLd = [
    {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `${title} | ${SITE_NAME}`,
        url: `${SITE_URL}${pagePath('/compare')}`,
        description,
        about: { '@id': `${SITE_URL}/#person` },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}${pagePath()}` },
            { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}${pagePath('/work')}` },
            { '@type': 'ListItem', position: 3, name: 'Compare', item: `${SITE_URL}${pagePath('/compare')}` },
        ],
    },
];

export default function ComparePage() {
    return (
        <main className="relative w-full min-h-screen bg-page text-ink">
            <JsonLd data={jsonLd} />
            <Navbar />

            {/* Heading */}
            <section className={`${PAGE} pt-32 md:pt-40`}>
                <MaskedText
                    as="h1"
                    className="text-[clamp(3.5rem,13vw,11rem)] font-bold leading-[0.9] tracking-tight text-ink"
                    specialWords={['side.']}
                    specialClass="font-serif italic font-light text-accent"
                >
                    Side by side.
                </MaskedText>
                <p className="mt-8 md:mt-10 max-w-2xl text-xl md:text-2xl leading-relaxed text-ink/60">
                    Pick a project for each column and compare them, from the platforms down to the database.
                </p>
            </section>

            {/* The columns */}
            <section aria-label="Compare projects" className={`${PAGE} pt-16 md:pt-24`}>
                <CompareProjects />
                <p className={`${LABEL} mt-6 text-ink/60`}>Figures as of {figuresAsOf}</p>
            </section>

            {/* Back to the work */}
            <section className={`${PAGE} py-24 md:py-40`}>
                <div className="flex flex-wrap gap-x-10 gap-y-4">
                    <Link href={pagePath('/work')} className="group inline-flex items-center gap-2 text-lg font-medium text-ink/70 hover:text-ink transition-colors">
                        <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
                        All projects
                    </Link>
                    <Link href={pagePath('/stack')} className="group inline-flex items-center gap-2 text-lg font-medium text-ink/70 hover:text-ink transition-colors">
                        The stack behind them
                        <ArrowUpRight size={20} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                </div>
            </section>

            <LargeFooter />
        </main>
    );
}
