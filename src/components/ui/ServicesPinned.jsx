'use client';

import MaskedText from '../bits/MaskedText';
import { continuousRectPath } from '@/lib/continuousCorners';

/* ---------- Small mock-ups of the work itself ---------- */
// Decorative: each one shows the kind of thing the service produces. They are hidden from screen
// readers, since the card's title and description already say the same in words.

// The canvas a mock-up sits on: a dark panel with a faint dot grid.
function Stage({ children, className = "" }) {
    return (
        <div
            aria-hidden="true"
            className={`relative overflow-hidden rounded-xl border border-white/[0.06] bg-[#121212] flex items-center justify-center p-5 md:p-6 ${className}`}
            style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)", backgroundSize: "14px 14px" }}
        >
            {children}
        </div>
    );
}

function Window({ title, children, className = "" }) {
    return (
        <div className={`rounded-xl border border-white/10 bg-[#0b0b0b] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.9)] overflow-hidden ${className}`}>
            <div className="flex items-center gap-1.5 px-3 h-8 border-b border-white/[0.06]">
                <span className="w-2 h-2 rounded-full bg-white/15" />
                <span className="w-2 h-2 rounded-full bg-white/15" />
                <span className="w-2 h-2 rounded-full bg-white/15" />
                {title && <span className="ml-2 font-mono text-[11px] text-white/45">{title}</span>}
            </div>
            {children}
        </div>
    );
}

// The phone uses Apple's continuous corners; its size is fixed, so the outlines are computed once.
const PHONE_FRAME = `path('${continuousRectPath(84, 172, 15)}')`;
const PHONE_SCREEN = `path('${continuousRectPath(80, 168, 13)}')`;

function FullStackMock() {
    return (
        <div className="relative w-full max-w-[340px] h-[196px]">
            <Window className="absolute left-0 top-0 w-[86%] h-[172px]">
                <div className="p-3">
                    <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-[3px] bg-[#cced00]" />
                        <span className="h-1.5 w-10 rounded-full bg-white/15" />
                        <span className="ml-auto h-1.5 w-6 rounded-full bg-white/10" />
                        <span className="h-1.5 w-6 rounded-full bg-white/10" />
                    </div>
                    <div className="mt-4 h-2.5 w-3/4 rounded-full bg-white/20" />
                    <div className="mt-2 h-2 w-1/2 rounded-full bg-white/10" />
                    <div className="mt-3 h-4 w-14 rounded-full bg-[#cced00]" />
                    <div className="mt-4 grid grid-cols-3 gap-2 w-[72%]">
                        <span className="h-9 rounded-md bg-white/[0.06]" />
                        <span className="h-9 rounded-md bg-white/[0.06]" />
                        <span className="h-9 rounded-md bg-white/[0.06]" />
                    </div>
                </div>
            </Window>
            <div className="absolute right-0 bottom-0 w-[84px] h-[172px] bg-white/25 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.9)]" style={{ clipPath: PHONE_FRAME }}>
                <div className="absolute left-[2px] top-[2px] w-[80px] h-[168px] bg-[#0b0b0b] px-2.5 pt-7" style={{ clipPath: PHONE_SCREEN }}>
                    <span className="absolute left-1/2 -translate-x-1/2 top-2 h-[7px] w-[26px] rounded-full bg-black ring-1 ring-white/10" />
                    <div className="h-2 w-3/4 rounded-full bg-white/20" />
                    <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/10" />
                    <div className="mt-3 h-3.5 w-10 rounded-full bg-[#cced00]" />
                    <div className="mt-3 h-10 rounded-md bg-white/[0.06]" />
                    <div className="mt-1.5 h-10 rounded-md bg-white/[0.06]" />
                </div>
            </div>
        </div>
    );
}

// k: keyword, s: string, i: identifier, p: punctuation
const TOKEN = { k: "text-[#cced00]", s: "text-[#e7e7e7]", i: "text-white/75", p: "text-white/40" };
const SQL = [
    [["k", "alter table "], ["i", "orders"]],
    [["k", "  enable row level security"], ["p", ";"]],
    [],
    [["k", "create policy "], ["s", '"own orders"']],
    [["k", "  on "], ["i", "orders "], ["k", "for select"]],
    [["k", "  using "], ["p", "("], ["i", "auth.uid"], ["p", "() = "], ["i", "buyer_id"], ["p", ");"]],
];

function PostgresMock() {
    return (
        <Window title="policies.sql" className="w-full max-w-[360px]">
            <pre className="px-3 py-3 font-mono text-[11px] sm:text-[12px] leading-[1.7] overflow-hidden">
                {SQL.map((line, n) => (
                    <div key={n} className="flex">
                        <span className="w-6 shrink-0 text-white/20 select-none">{n + 1}</span>
                        <span>
                            {line.map(([type, text], t) => (
                                <span key={t} className={TOKEN[type]}>{text}</span>
                            ))}
                        </span>
                    </div>
                ))}
            </pre>
            <div className="flex items-center gap-2 px-3 h-8 border-t border-white/[0.06] font-mono text-[10.5px] text-white/45">
                <span className="w-1.5 h-1.5 rounded-full bg-[#cced00]" />
                RLS on
                <span className="ml-auto">pgvector · pg_cron · Realtime</span>
            </div>
        </Window>
    );
}

const ORDER_STEPS = [
    "Signed in with WhatsApp OTP",
    "Booked in chat",
    "Paid with Razorpay",
    "Held in escrow",
    "Payout released to seller",
];

function PaymentsMock() {
    return (
        <div className="w-full max-w-[300px] rounded-xl border border-white/10 bg-[#0b0b0b] p-4 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.9)]">
            <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-white/85">Rental order</span>
                <span className="rounded-full bg-[#cced00]/15 px-2 py-0.5 text-[11px] text-[#cced00]">Escrow</span>
            </div>
            <ol className="mt-4 space-y-2.5">
                {ORDER_STEPS.map((step, n) => {
                    const current = n === ORDER_STEPS.length - 1;
                    return (
                        <li key={step} className="relative flex items-center gap-3 text-[12px]">
                            {!current && <span className="absolute left-[7px] top-4 h-[calc(100%-4px)] w-px bg-white/10" />}
                            {current ? (
                                <span className="relative w-[15px] h-[15px] rounded-full bg-[#cced00] ring-4 ring-[#cced00]/15" />
                            ) : (
                                <span className="relative w-[15px] h-[15px] rounded-full border border-white/20 flex items-center justify-center">
                                    <svg viewBox="0 0 10 10" className="w-2 h-2"><path d="M2 5.2 4.2 7.4 8 3" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </span>
                            )}
                            <span className={current ? "text-white" : "text-white/55"}>{step}</span>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

const DEPLOY_LOG = [
    "Built Worker",
    "Canary rollout healthy",
    "Promoted to all traffic",
    "Purged changed pages only",
];

function EdgeMock() {
    return (
        <Window title="deploy" className="w-full max-w-[340px]">
            <div className="px-3 py-3 font-mono text-[11px] sm:text-[12px] leading-[1.75]">
                <div><span className="text-[#cced00]">$</span> <span className="text-white/85">npm run deploy</span></div>
                {DEPLOY_LOG.map((line) => (
                    <div key={line}><span className="text-[#cced00]">✓</span> <span className="text-white/60">{line}</span></div>
                ))}
                <div className="text-white/40">
                    &nbsp; Rollback ready <span className="inline-block w-[7px] h-[13px] align-[-2px] bg-[#cced00]" />
                </div>
            </div>
            <div className="flex items-center gap-2 px-3 h-8 border-t border-white/[0.06] font-mono text-[10.5px] text-white/45">
                <span className="w-1.5 h-1.5 rounded-full bg-[#cced00]" />
                Workers · D1 · R2
            </div>
        </Window>
    );
}

/* ---------- Content ---------- */
const services = [
    {
        id: "01",
        title: "Full-Stack Product Development",
        specialWords: ["Full-Stack"],
        description: "Web apps in Next.js, React and Astro, shipped to iOS and Android with Capacitor and React Native, from the first schema to the store release.",
        Mock: FullStackMock,
    },
    {
        id: "02",
        title: "PostgreSQL & Supabase Backends",
        specialWords: ["PostgreSQL"],
        description: "Schemas, row-level security, Edge Functions, Realtime chat, pgvector search and pg_cron jobs, written to stay fast as the tables grow.",
        Mock: PostgresMock,
    },
    {
        id: "03",
        title: "Payments & Marketplace Flows",
        specialWords: ["Payments"],
        description: "Razorpay checkout, escrow-style orders with seller payouts, in-chat rental booking and WhatsApp OTP login.",
        Mock: PaymentsMock,
    },
    {
        id: "04",
        title: "Cloudflare & the Edge",
        specialWords: ["Edge"],
        description: "Workers, D1 and R2, edge page caching that clears only what changed, canary rollouts, and scripted deploys with rollback.",
        Mock: EdgeMock,
    },
];

// Alternating wide and narrow tiles, so the grid doesn't read as four equal boxes.
const SPAN = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

// The tiles aren't links, so they have no hover effect.
export default function ServicesPinned() {
    return (
        <section className="relative w-full py-20 lg:py-40 px-6 md:px-12 flex flex-col items-center z-20" aria-labelledby="services-heading">
            <h2 id="services-heading" className="sr-only">What I do</h2>

            <div className="w-full max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-4">
                {services.map(({ id, title, specialWords, description, Mock }, index) => (
                    <div key={id} className={`${SPAN[index]} flex flex-col bg-[#0c0c0c] border border-white/10 rounded-3xl p-3`}>
                        <Stage className="h-[250px] md:h-[270px]">
                            <Mock />
                        </Stage>
                        <div className="p-5 md:p-6">
                            <MaskedText
                                as="h3"
                                className="text-2xl md:text-[1.75rem] font-medium text-white leading-tight tracking-[-0.02em] justify-start"
                                specialWords={specialWords}
                                specialClass="font-serif italic"
                            >
                                {title}
                            </MaskedText>
                            <p className="mt-3 text-base text-white/55 leading-relaxed">{description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
