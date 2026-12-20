import { Geist } from 'next/font/google';
import './globals.css';
import './apple.css';
import ContinuousCorners from '@/components/ContinuousCorners';
import RememberStyle from '@/components/RememberStyle';
import AppleMotion from '@/components/apple/AppleMotion';
import AppleNav from '@/components/apple/AppleNav';
import AppleFooter from '@/components/apple/AppleFooter';
import ContactSection from '@/components/apple/ContactSection';
import { asset } from '@/components/apple/content';

// SF Pro on Apple devices; Geist everywhere else (apple.css).
const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const siteTitle = 'Yash Chaniyara | Full-Stack Developer';
const siteDescription = 'Full-stack developer at FewTone in Ahmedabad, primary developer of three marketplace and directory products. Strongest on the backend: PostgreSQL, payments and Cloudflare Workers.';

// The site's Minimal style, next to the Motion style (apps/web), served under /minimal. It isn't
// indexed: search engines keep showing the Motion pages, which each page here names as its
// canonical (motionPathFor in content.js).
export const metadata = {
    metadataBase: new URL('https://yash.plyxs.in'),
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
    icons: {
        icon: [
            { url: asset('/favicon-v3.ico'), sizes: 'any' },
            { url: asset('/icon-v3.png'), type: 'image/png' },
        ],
        apple: [{ url: asset('/apple-icon-v3.png') }],
    },
};

export const viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#ffffff' },
        { media: '(prefers-color-scheme: dark)', color: '#000000' },
    ],
};

// The classic site's light/dark switch saves the visitor's choice; this version has no switch
// of its own but follows that choice (apple.css), applied before the first paint.
const themeScript = "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}";

export default function AppleLayout({ children }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className={`${geistSans.variable} antialiased`} suppressHydrationWarning>
                <ContinuousCorners />
                <RememberStyle style="minimal" />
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
                    </div>
                </AppleMotion>
            </body>
        </html>
    );
}
