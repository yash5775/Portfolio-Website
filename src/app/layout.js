import { Geist, Geist_Mono } from 'next/font/google';

// One site in two styles, each with its own layout, CSS and look:
// - Motion (app/motion, under /motion)
// - Minimal (app/minimal, under /minimal)
// This root layout holds only what both share and loads no CSS, so a page carries its own style's
// CSS and nothing of the other's. Links between the styles are plain <a> links, a full page load,
// for the same reason. yash.plyxs.in itself redirects to one of them (next.config.mjs).

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata = {
  metadataBase: new URL('https://yash.plyxs.in'),
  icons: {
    icon: [
      { url: '/favicon-v3.ico', sizes: 'any' },
      { url: '/icon-v3.png', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon-v3.png' }],
  },
};

// Both styles follow the visitor's saved light/dark choice (Motion's ThemeToggle.jsx), applied
// before the first paint.
const themeScript = "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
