import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://yash.plyxs.in";
const siteTitle = "Yash Chaniyara | Full-Stack Developer";
const siteDescription = "Full-stack developer at FewTone in Ahmedabad, primary developer of three marketplace and directory products. Strongest on the backend: PostgreSQL, payments and Cloudflare Workers.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  // Pages set a short title ("About"); the template adds the name. Case studies set their own.
  title: { default: siteTitle, template: '%s | Yash Chaniyara' },
  description: siteDescription,
  applicationName: 'Yash Chaniyara',
  authors: [{ name: 'Yash Chaniyara', url: siteUrl }],
  creator: 'Yash Chaniyara',
  // Each page sets its own canonical address (the same site is also served at
  // yash-chaniyara.vercel.app); a site-wide one here would point every page at the home page.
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
      { url: '/favicon-v3.ico', sizes: 'any' },
      { url: '/icon-v3.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon-v3.png' },
    ],
  },
  formatDetection: { telephone: false },
};

export const viewport = {
  // Browser bar colour, matching the page in each appearance (globals.css).
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#e7e7e7' },
    { media: '(prefers-color-scheme: dark)', color: '#151515' },
  ],
};

// Structured data so search engines can show the profile details. Every page has it; other
// pages point at the person by its @id ("#person") instead of repeating it.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Yash Chaniyara',
      alternateName: 'Yashkumar Chaniyara',
      url: siteUrl,
      image: `${siteUrl}/images/profile-yash-v4.jpg`,
      description: siteDescription,
      jobTitle: 'Full-Stack Developer',
      email: 'mailto:yash.chaniyara@icloud.com',
      worksFor: { '@type': 'Organization', name: 'FewTone' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'LDRP Institute of Technology & Research' },
      address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
      knowsAbout: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Supabase', 'Cloudflare Workers', 'Capacitor', 'React Native', 'Razorpay', 'Astro'],
      sameAs: [
        'https://www.linkedin.com/in/yashkumar-chaniyara-80252b253/',
        'https://github.com/yash5775',
        'https://www.instagram.com/yash_chaniyara__/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Yash Chaniyara',
      description: siteDescription,
      inLanguage: 'en',
      publisher: { '@id': `${siteUrl}/#person` },
    },
  ],
};

import SmoothScroll from "@/components/ui/SmoothScroll";
import Preloader from "@/components/ui/Preloader";
import Cursor from "@/components/ui/Cursor";
import GrainOverlay from "@/components/ui/GrainOverlay";
import ContinuousCorners from "@/components/bits/ContinuousCorners";
import JsonLd from "@/components/JsonLd";

const themeScript = "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the visitor's saved light/dark choice (ThemeToggle.jsx) before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <JsonLd data={personJsonLd} />
        <SmoothScroll>
          <Preloader />
          <Cursor />
          <GrainOverlay />
          <ContinuousCorners />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
