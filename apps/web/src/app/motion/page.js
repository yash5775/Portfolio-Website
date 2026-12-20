import HeroVideo from '@/components/bits/HeroVideo';
import Overlay from '@/components/ui/Overlay';
import { pagePath } from '@/lib/site';

export const metadata = {
  alternates: { canonical: pagePath() },
  openGraph: {
    title: 'Yash Chaniyara | Full-Stack Developer',
    description: 'Full-stack developer at FewTone in Ahmedabad, primary developer of three marketplace and directory products. Strongest on the backend: PostgreSQL, payments and Cloudflare Workers.',
    url: pagePath(),
    siteName: 'Yash Chaniyara',
    locale: 'en_US',
    type: 'website',
  },
};

export default function Home() {
  return (
    <main className="relative w-full max-w-[100vw] min-h-screen bg-hero" style={{ overflowX: 'clip' }}>
      {/* Replaced 3D Scene with Video */}
      <HeroVideo />

      {/* Foreground Content */}
      <Overlay />
    </main>
  );
}
