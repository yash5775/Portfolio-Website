'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { minimalPathFor, pagePath } from '@/lib/site';
import { ArrowUpRight } from 'lucide-react';

const TimeDisplay = () => {
    const [time, setTime] = useState("");

    useEffect(() => {
        // Always Ahmedabad time, whatever the visitor's own time zone is.
        const updateTime = () => {
            setTime(new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }));
        };
        updateTime();
        const interval = setInterval(updateTime, 10000);
        return () => clearInterval(interval);
    }, []);

    // The time is only known in the browser; keep the space so the layout doesn't jump.
    if (!time) return <span className="opacity-0">00:00 PM</span>;

    return (
        <div className="flex flex-col items-start">
            <p className="text-inverse-ink/92 text-lg font-light tracking-tight">{time} IST (GMT+5:30)</p>
        </div>
    );
};

export default function LargeFooter() {
    const pathname = usePathname();
    return (
        <footer className="relative w-full bg-footer text-inverse-ink pt-20 pb-8 px-6 md:px-12 overflow-hidden z-20 border-t border-inverse-ink/5">

            {/* Soft decorative gradient at top right */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-inverse-ink/5 via-transparent to-transparent opacity-60 pointer-events-none translate-x-1/3 -translate-y-1/3" />

            <div className="w-full max-w-[1400px] mx-auto relative z-10">

                {/* 1. CTA Section - Kept consistent but refined */}
                <div className="mb-20 flex flex-col items-start">
                    <div className="relative inline-flex items-center gap-2 mb-8 group cursor-default">
                        <span className="relative flex h-2 w-2" aria-hidden="true">
                            <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-[#cced00] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#cced00]"></span>
                        </span>
                        <span className="text-inverse-ink/60 text-xs font-mono uppercase tracking-widest group-hover:text-inverse-ink transition-colors">Available for work</span>
                    </div>

                    <h2 className="text-[12vw] md:text-[8rem] font-bold tracking-tighter leading-[0.8] mb-12 text-inverse-ink/93">
                        LET’S <span className="font-serif italic font-light">WORK</span> <br />
                        <span className="text-inverse-ink/16"><span className="font-serif italic font-light">TOGETHER</span>.</span>
                    </h2>

                    <a href="mailto:yash.chaniyara@icloud.com" className="group relative inline-flex items-center justify-center px-10 py-5 bg-inverse-ink/93 text-footer rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl">
                        <span className="relative z-10 font-bold text-xl mr-2">Get in touch</span>
                        <div aria-hidden="true" className="relative z-10 overflow-hidden w-6 h-6 transition-transform group-hover:rotate-45 duration-300">
                            <ArrowUpRight className="w-6 h-6" />
                        </div>
                    </a>
                </div>

                {/* 2. Divider Line */}
                <div className="w-full h-px bg-inverse-ink/10 mb-16" />

                {/* 3. Bottom Layout Grid */}
                <div className="grid grid-cols-2 md:grid-cols-12 gap-y-12 md:gap-y-0 w-full relative">

                    {/* Navigation - Spans 3 cols */}
                    <div className="col-span-1 md:col-span-3 flex flex-col gap-6">
                        <h3 className="text-inverse-ink/58 text-xs uppercase tracking-widest font-mono">Navigation</h3>
                        <div className="flex flex-col gap-4">
                            {[
                                { name: 'Home', href: pagePath() },
                                { name: 'About', href: pagePath('/about') },
                                { name: 'Work', href: pagePath('/work') },
                                { name: 'Compare', href: pagePath('/compare') },
                                { name: 'Stack', href: pagePath('/stack') },
                                { name: 'Resume', href: pagePath('/resume') },
                                { name: 'Contact', href: pagePath('/contact') },
                                // The same page in the site's other style, a separate app: a plain link.
                                { name: 'Switch to Minimal', href: minimalPathFor(pathname), otherStyle: true }
                            ].map((link) => {
                                const LinkTag = link.otherStyle ? 'a' : Link;
                                return (
                                    <LinkTag key={link.name} href={link.href} className="group w-fit">
                                        <span className="text-lg font-light text-inverse-ink/93 relative inline-block">
                                            {link.name}
                                            <span className="absolute bottom-0 left-0 w-0 h-px bg-inverse-ink transition-all duration-300 group-hover:w-full" />
                                        </span>
                                    </LinkTag>
                                );
                            })}
                        </div>
                    </div>

                    {/* Socials - Spans 3 cols */}
                    <div className="col-span-1 md:col-span-3 flex flex-col gap-6">
                        <h3 className="text-inverse-ink/58 text-xs uppercase tracking-widest font-mono">Socials</h3>
                        <div className="flex flex-col gap-4">
                            {[
                                { name: 'LinkedIn', href: 'https://www.linkedin.com/in/yashkumar-chaniyara-80252b253/' },
                                { name: 'WhatsApp', href: 'https://wa.me/918200647176' },
                                { name: 'Instagram', href: 'https://www.instagram.com/yash_chaniyara__/' },
                                { name: 'GitHub', href: 'https://github.com/yash5775' }
                            ].map((link) => (
                                <a key={link.name} href={link.href} target={link.href.startsWith('http') ? "_blank" : undefined} rel={link.href.startsWith('http') ? "noopener noreferrer" : undefined} className="group w-fit">
                                    <span className="text-lg font-light text-inverse-ink/93 relative inline-block">
                                        {link.name}
                                        <span className="absolute bottom-0 left-0 w-0 h-px bg-inverse-ink transition-all duration-300 group-hover:w-full" />
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact - Spans 3 cols */}
                    <div className="col-span-1 md:col-span-3 flex flex-col gap-6">
                        <h3 className="text-inverse-ink/58 text-xs uppercase tracking-widest font-mono">Contact</h3>
                        <div className="flex flex-col gap-4">
                            <p className="text-lg font-light text-inverse-ink/93">Ahmedabad, Gujarat, India</p>
                            <a href="mailto:yash.chaniyara@icloud.com" className="w-fit text-lg font-light text-inverse-ink/93 underline decoration-inverse-ink/20 underline-offset-4 hover:decoration-inverse-ink transition-all">
                                yash.chaniyara@icloud.com
                            </a>
                            <a href="tel:+918200647176" className="w-fit text-lg font-light text-inverse-ink/93 hover:text-inverse-ink/70 transition-colors">
                                +91 82006 47176
                            </a>
                        </div>
                    </div>

                    {/* Local Time - Spans 3 cols */}
                    <div className="col-span-1 md:col-span-3 flex flex-col gap-6">
                        <h3 className="text-inverse-ink/58 text-xs uppercase tracking-widest font-mono">Local Time</h3>
                        <TimeDisplay />
                    </div>

                </div>

                {/* 4. Bottom Elements: Floating N & Watermark */}
                <div className="relative w-full h-auto mt-12 flex items-end justify-between">


                    {/* Watermark: decorative, so not a heading */}
                    <div aria-hidden="true" className="absolute right-0 bottom-[-20px] md:bottom-[-40px] flex items-end z-0 pointer-events-none select-none overflow-hidden">
                        <span className="text-[12px] text-inverse-ink/30 font-mono tracking-widest mr-4 mb-6 md:mb-12 relative z-10" suppressHydrationWarning>© {new Date().getFullYear()} YASH</span>
                        <div className="relative">
                            {/* Main Outline Text */}
                            <div className="text-[150px] md:text-[220px] font-black tracking-tighter text-transparent [-webkit-text-stroke:2px_color-mix(in_srgb,var(--inverse-ink)_6%,transparent)] leading-[0.8]">
                                YASH
                            </div>
                            {/* Subtle Glow/Blur Behind */}
                            <div className="absolute top-0 left-0 text-[150px] md:text-[220px] font-black tracking-tighter text-inverse-ink/[0.02] blur-sm leading-[0.8] scale-[1.02] origin-bottom-right">
                                YASH
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </footer>
    );
}
