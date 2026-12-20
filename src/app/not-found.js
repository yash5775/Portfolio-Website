// Any address with no page, in either style. It sits outside both style layouts and must not
// import either style's CSS: CSS imported here would be loaded on every page of the site. So it
// carries its few styles inline, in Motion's greys, following the visitor's light/dark choice
// like the rest of the site.

export const metadata = {
    title: 'Page not found | Yash Chaniyara',
    robots: { index: false },
};

const styles = `
body { margin: 0; }
.nf { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; box-sizing: border-box;
  padding: 96px 24px; background: #151515; color: #ffffff; font-family: var(--font-geist-sans), system-ui, sans-serif; }
.nf-inner { width: 100%; max-width: 1100px; margin: 0 auto; }
.nf-code { margin: 0; font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 14px; letter-spacing: 0.1em; color: #cced00; }
.nf h1 { margin: 24px 0 0; font-size: clamp(3rem, 10vw, 8rem); line-height: 0.95; letter-spacing: -0.03em; }
.nf-text { margin: 32px 0 0; max-width: 36rem; font-size: 20px; line-height: 1.5; opacity: 0.6; }
.nf-links { margin-top: 40px; display: flex; flex-wrap: wrap; gap: 16px; }
.nf-links a { padding: 14px 28px; border-radius: 999px; font-size: 18px; font-weight: 500; text-decoration: none; }
.nf-primary { background: #cced00; color: #000000; }
.nf-secondary { border: 1px solid currentColor; color: inherit; }
@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) .nf { background: #e7e7e7; color: #000000; }
  :root:not([data-theme="dark"]) .nf-code { color: #536300; }
}
:root[data-theme="light"] .nf { background: #e7e7e7; color: #000000; }
:root[data-theme="light"] .nf-code { color: #536300; }
`;

export default function NotFound() {
    return (
        <main className="nf">
            <style>{styles}</style>
            <div className="nf-inner">
                <p className="nf-code">404</p>
                <h1>Nothing here.</h1>
                <p className="nf-text">The page you were looking for doesn’t exist, or has moved.</p>
                {/* Plain links: a full page load into whichever style they open. */}
                <div className="nf-links">
                    <a href="/" className="nf-primary">Go home</a>
                    <a href="/motion/work" className="nf-secondary">See the work</a>
                </div>
            </div>
        </main>
    );
}
