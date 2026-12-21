import './globals.css';
import './minimal.css';
import ContinuousCorners from '@/components/bits/ContinuousCorners';
import RememberStyle from '@/components/RememberStyle';
import AppleMotion from '@/components/minimal/AppleMotion';
import AppleNav from '@/components/minimal/AppleNav';
import AppleFooter from '@/components/minimal/AppleFooter';
import ContactSection from '@/components/minimal/ContactSection';
import FollowAppearance from '@/components/minimal/FollowAppearance';
import RevealScript from '@/components/minimal/RevealScript';

const siteTitle = 'Yash Chaniyara | Full-Stack Developer';
const siteDescription = 'Full-stack developer at FewTone in Ahmedabad, primary developer of three marketplace and directory products. Strongest on the backend: PostgreSQL, payments and Cloudflare Workers.';

// Every page of the Minimal style lives under /minimal and sits in this layout, which loads
// Minimal's CSS (globals.css and minimal.css, next to it), its nav and its footer. Opening one of
// these pages makes Minimal the style yash.plyxs.in opens next time (RememberStyle).
// It isn't indexed: search engines keep showing the Motion pages, which each page here names as
// its canonical (motionPathFor in content.js). SF Pro on Apple devices, Geist elsewhere (minimal.css).
export const metadata = {
    title: siteTitle,
    description: siteDescription,
    robots: { index: false, follow: false },
    openGraph: {
        title: siteTitle,
        description: siteDescription,
        siteName: 'Yash Chaniyara',
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: siteTitle,
        description: siteDescription,
    },
};

export const viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#ffffff' },
        { media: '(prefers-color-scheme: dark)', color: '#000000' },
    ],
};

export default function MinimalLayout({ children }) {
    return (
        <>
            <ContinuousCorners />
            <RememberStyle style="minimal" />
            <FollowAppearance />
            <AppleMotion>
                <div className="apple-site">
                    {/* Without JavaScript nothing would fade in, so show everything. */}
                    <noscript>
                        <style>{'.apple-site [data-reveal]{opacity:1 !important;transform:none !important}'}</style>
                    </noscript>
                    <a
                        href="#main"
                        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-14 focus:z-[60] focus:rounded-full focus:bg-(--a-bg) focus:px-4 focus:py-2"
                    >
                        Skip to content
                    </a>
                    <AppleNav />
                    <main id="main">
                        {children}
                        <ContactSection />
                    </main>
                    <AppleFooter />
                    {/* Last, after everything it starts: the page's Reveals, before React loads. */}
                    <RevealScript />
                </div>
            </AppleMotion>
        </>
    );
}
