'use client';

import MaskedText from '../bits/MaskedText';
import ContinuousSurface from '../bits/ContinuousSurface';
import { continuousRectPath } from '@/lib/continuousCorners';

const services = [
    {
        id: "01",
        title: "Full-Stack Product Development",
        description: "Web apps in Next.js, React and Astro, shipped to iOS and Android with Capacitor and React Native, from the first schema to the store release.",
        icon: (
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="w-9 h-9" aria-hidden="true">
                <path d="M12 18L22 12L32 18L42 12V38L32 44L22 38L12 44V18Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M22 12V38M32 18V44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        )
    },
    {
        id: "02",
        title: "PostgreSQL & Supabase Backends",
        description: "Schemas, row-level security, Edge Functions, Realtime chat, pgvector search and pg_cron jobs, written to stay fast as the tables grow.",
        icon: (
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="w-9 h-9" aria-hidden="true">
                <rect x="10" y="10" width="44" height="44" rx="6" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10 22H54M22 10V54" stroke="currentColor" strokeWidth="1.5" />
            </svg>
        )
    },
    {
        id: "03",
        title: "Payments & Marketplace Flows",
        description: "Razorpay checkout, escrow-style orders with seller payouts, in-chat rental booking and WhatsApp OTP login.",
        icon: (
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="w-9 h-9" aria-hidden="true">
                <path d="M32 10L46 18V38L32 46L18 38V18L32 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M32 10V46M18 18L46 38M46 18L18 38" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        )
    },
    {
        id: "04",
        title: "Cloudflare & the Edge",
        description: "Workers, D1 and R2, edge page caching that clears only what changed, canary rollouts, and scripted deploys with rollback.",
        icon: (
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="w-9 h-9" aria-hidden="true">
                <circle cx="18" cy="18" r="6" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="46" cy="46" r="6" stroke="currentColor" strokeWidth="1.5" />
                <path d="M24 18H40M24 46H40M18 24V40M46 24V40" stroke="currentColor" strokeWidth="1.5" />
            </svg>
        )
    }
];

// The icon tile is a fixed 48px square, so its continuous-corner outline is computed once.
const ICON_TILE = `path('${continuousRectPath(48, 48, 11)}')`;

// Each card sticks below the navbar and slides over the one before it. No hover effect on
// purpose: these cards aren't links, so they shouldn't react like one.
function ServiceCard({ service, index }) {
    return (
        <div
            className="sticky top-24 md:top-32 w-full rounded-[34px] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.8)]"
            style={{ zIndex: index + 1 }}
        >
            <ContinuousSurface radius={28} fill="#1c1c1e" />
            <div className="relative p-8 md:p-12">
                <div
                    aria-hidden="true"
                    className="w-12 h-12 flex items-center justify-center bg-[#cced00]/10 text-[#cced00] [&_svg_*]:[vector-effect:non-scaling-stroke]"
                    style={{ clipPath: ICON_TILE }}
                >
                    {service.icon}
                </div>
                <MaskedText
                    as="h3"
                    className="mt-8 text-[28px] md:text-[40px] font-semibold text-white leading-[1.1] tracking-[-0.025em] justify-start"
                >
                    {service.title}
                </MaskedText>
                <p className="mt-4 text-[17px] leading-[1.55] text-white/60 max-w-[34rem]">{service.description}</p>
            </div>
        </div>
    );
}

export default function ServicesPinned() {
    return (
        <section className="relative w-full py-20 lg:py-40 px-6 md:px-12 flex flex-col items-center z-20" aria-labelledby="services-heading">
            <h2 id="services-heading" className="sr-only">What I do</h2>

            <div className="w-full max-w-[1000px] mx-auto flex flex-col gap-6">
                {services.map((service, index) => (
                    <ServiceCard key={service.id} service={service} index={index} />
                ))}
            </div>
        </section>
    );
}
