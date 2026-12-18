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
  title: siteTitle,
  description: siteDescription,
  // The same site is also served at yash-chaniyara.vercel.app; this points search engines at the main domain.
  alternates: { canonical: '/' },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: '/',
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
};

export const viewport = {
  // Browser bar colour, matching the page in each appearance (globals.css).
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#e7e7e7' },
    { media: '(prefers-color-scheme: dark)', color: '#151515' },
  ],
};

// Structured data so search engines can show the profile details.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yash Chaniyara',
  alternateName: 'Yashkumar Chaniyara',
  url: siteUrl,
  jobTitle: 'Full-Stack Developer',
  worksFor: { '@type': 'Organization', name: 'FewTone' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'LDRP Institute of Technology & Research' },
  address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
  sameAs: [
    'https://www.linkedin.com/in/yashkumar-chaniyara-80252b253/',
    'https://github.com/yash5775',
  ],
};

import SmoothScroll from "@/components/ui/SmoothScroll";
import Preloader from "@/components/ui/Preloader";
import Cursor from "@/components/ui/Cursor";
import GrainOverlay from "@/components/ui/GrainOverlay";
import ContinuousCorners from "@/components/bits/ContinuousCorners";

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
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
