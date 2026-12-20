import { ArrowUpRight, Download } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import LargeFooter from '@/components/ui/LargeFooter';
import MaskedText from '@/components/bits/MaskedText';
import LocalTime from '@/components/bits/LocalTime';
import JsonLd from '@/components/JsonLd';
import { EMAIL, GITHUB, LINKEDIN, PHONE_DISPLAY, PHONE_LINK, RESUME_URL, SITE_NAME, SITE_URL, WHATSAPP, pagePath } from '@/lib/site';

const title = 'Contact';
const description = 'Get in touch with Yash Chaniyara, a full-stack developer in Ahmedabad, India, by email, WhatsApp, phone, LinkedIn or GitHub.';

export const metadata = {
    title,
    description,
    alternates: { canonical: pagePath('/contact') },
    openGraph: { title: `${title} | ${SITE_NAME}`, description, url: pagePath('/contact'), siteName: SITE_NAME, locale: 'en_US', images: ['/opengraph-image.png'], type: 'website' },
    twitter: { card: 'summary_large_image', title: `${title} | ${SITE_NAME}`, description, images: ['/opengraph-image.png'] },
};

const PAGE = 'px-4 md:px-12 lg:px-20 max-w-[1600px] mx-auto';
const LABEL = 'font-mono text-xs md:text-sm uppercase tracking-widest';

const methods = [
    { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
    { label: 'WhatsApp', value: 'Message me', href: WHATSAPP, external: true },
    { label: 'Phone', value: PHONE_DISPLAY, href: PHONE_LINK },
    { label: 'LinkedIn', value: 'Yashkumar Chaniyara', href: LINKEDIN, external: true },
    { label: 'GitHub', value: 'yash5775', href: GITHUB, external: true },
];

const firstMessage = [
    { title: 'What you’re building', body: 'A sentence or two on the product and who it’s for.' },
    { title: 'Where it has to run', body: 'The web, iOS, Android, or all three.' },
    { title: 'When you need it', body: 'A rough date, so I can tell you straight away whether I can make it.' },
];

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `${title} | ${SITE_NAME}`,
    url: `${SITE_URL}${pagePath('/contact')}`,
    description,
    mainEntity: { '@id': `${SITE_URL}/#person` },
};

export default function ContactPage() {
    return (
        <main className="relative w-full min-h-screen bg-page text-ink">
            <JsonLd data={jsonLd} />
            <Navbar />

            {/* Heading */}
            <section className={`${PAGE} pt-32 md:pt-40`}>
                <p className="inline-flex items-center gap-2">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                        <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#cced00] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#cced00]" />
                    </span>
                    <span className={`${LABEL} text-ink/60`}>Available for work</span>
                </p>
                <MaskedText
                    as="h1"
                    className="mt-8 text-[clamp(3.5rem,13vw,11rem)] font-bold leading-[0.9] tracking-tight text-ink"
                    specialWords={['talk.']}
                    specialClass="font-serif italic font-light text-accent"
                >
                    Let’s talk.
                </MaskedText>
                <p className="mt-8 md:mt-10 max-w-2xl text-xl md:text-2xl leading-relaxed text-ink/60">
                    Building a marketplace, an app, or something that has to run fast at the edge? Tell me about it. I’m in Ahmedabad, India, on IST (GMT+5:30).
                </p>
            </section>

            {/* Ways to reach me */}
            <section aria-labelledby="reach-heading" className={`${PAGE} mt-20 md:mt-32`}>
                <h2 id="reach-heading" className="sr-only">Ways to reach me</h2>
                <ul className="border-t border-ink/10">
                    {methods.map((method) => (
                        <li key={method.label}>
                            <a
                                href={method.href}
                                {...(method.external && { target: '_blank', rel: 'noopener noreferrer' })}
                                className="group grid grid-cols-[1fr_auto] md:grid-cols-[220px_1fr_auto] items-center gap-x-6 gap-y-2 py-8 md:py-10 border-b border-ink/10"
                            >
                                <span className={`${LABEL} text-ink/60 col-span-2 md:col-span-1`}>{method.label}</span>
                                <span className="min-w-0 break-words text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-ink transition-colors duration-300 group-hover:text-accent">
                                    {method.value}
                                </span>
                                <ArrowUpRight aria-hidden="true" className="h-8 w-8 md:h-12 md:w-12 text-faint transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
                                {method.external && <span className="sr-only"> (opens in a new tab)</span>}
                            </a>
                        </li>
                    ))}
                </ul>
            </section>

            {/* A good first message */}
            <section aria-labelledby="message-heading" className={`${PAGE} py-24 md:py-40`}>
                <MaskedText
                    as="h2"
                    className="text-4xl md:text-6xl font-bold text-ink leading-[1.05] tracking-tight"
                    specialWords={['message.']}
                    specialClass="font-serif italic font-normal text-accent"
                >
                    A good first message.
                </MaskedText>
                <ol className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {firstMessage.map((item, index) => (
                        <li key={item.title} className="flex flex-col rounded-3xl border border-ink/10 bg-card p-8 md:p-10">
                            <span aria-hidden="true" className="font-mono text-lg text-accent">{String(index + 1).padStart(2, '0')}</span>
                            <h3 className="mt-6 text-2xl md:text-3xl font-bold text-ink leading-tight">{item.title}</h3>
                            <p className="mt-3 text-lg text-ink/60 leading-relaxed">{item.body}</p>
                        </li>
                    ))}
                </ol>
            </section>

            {/* Details */}
            <section aria-label="Details" className={`${PAGE} pb-24 md:pb-40`}>
                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-10">
                    <div className="border-t border-ink/20 pt-5">
                        <dt className={`${LABEL} text-ink/60`}>Based in</dt>
                        <dd className="mt-3 text-xl text-ink">Ahmedabad, Gujarat, India</dd>
                    </div>
                    <div className="border-t border-ink/20 pt-5">
                        <dt className={`${LABEL} text-ink/60`}>Local time</dt>
                        <dd className="mt-3 text-xl text-ink"><LocalTime /> (GMT+5:30)</dd>
                    </div>
                    <div className="border-t border-ink/20 pt-5">
                        <dt className={`${LABEL} text-ink/60`}>Resume</dt>
                        <dd className="mt-3 text-xl text-ink">
                            <a href={RESUME_URL} download="Yash_Chaniyara_Resume.pdf" className="group inline-flex items-center gap-2 underline decoration-ink/20 underline-offset-4 hover:decoration-ink transition-colors">
                                Download PDF
                                <Download size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5" />
                            </a>
                        </dd>
                    </div>
                </dl>
            </section>

            <LargeFooter />
        </main>
    );
}
