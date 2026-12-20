import Link from 'next/link';
import { pagePath } from '@/lib/site';
import Navbar from '@/components/ui/Navbar';
import MaskedText from '@/components/bits/MaskedText';

export const metadata = {
    title: 'Page not found',
    robots: { index: false },
};

// Any address with no page, including /work/<something> that isn't a project.
export default function NotFound() {
    return (
        <main className="relative w-full min-h-screen bg-page text-ink flex flex-col justify-center px-4 md:px-12 lg:px-20">
            <Navbar />
            <div className="max-w-[1600px] w-full mx-auto py-32">
                <p className="font-mono text-xs md:text-sm uppercase tracking-widest text-accent">404</p>
                <MaskedText
                    as="h1"
                    className="mt-6 text-[clamp(3rem,10vw,8rem)] font-bold leading-[0.95] tracking-tight text-ink"
                    specialWords={['here.']}
                    specialClass="font-serif italic font-light text-accent"
                >
                    Nothing here.
                </MaskedText>
                <p className="mt-8 max-w-xl text-xl text-ink/60">The page you were looking for doesn’t exist, or has moved.</p>
                <div className="mt-10 flex flex-wrap gap-4">
                    <Link href="/" className="px-7 py-3.5 rounded-full bg-[#cced00] text-black font-medium text-lg hover:scale-105 transition-transform">Go home</Link>
                    <Link href={pagePath('/work')} className="px-7 py-3.5 rounded-full border border-ink/20 text-ink font-medium text-lg hover:border-ink transition-colors">See the work</Link>
                </div>
            </div>
        </main>
    );
}
