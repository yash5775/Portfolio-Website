import './apple.css';
import AppleMotion from '@/components/apple/AppleMotion';
import AppleNav from '@/components/apple/AppleNav';
import AppleFooter from '@/components/apple/AppleFooter';
import ContactSection from '@/components/apple/ContactSection';

// The Apple-style version of the site, a preview next to the classic one. It isn't indexed:
// search engines keep showing the classic pages.
export const metadata = {
    robots: { index: false, follow: false },
};

export const viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#ffffff' },
        { media: '(prefers-color-scheme: dark)', color: '#000000' },
    ],
};

export default function AppleLayout({ children }) {
    return (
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
    );
}
