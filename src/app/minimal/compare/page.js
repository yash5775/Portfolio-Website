import Arrive from '@/components/minimal/Arrive';
import CompareBrowser from '@/components/minimal/CompareBrowser';
import { Breadcrumb } from '@/components/minimal/bits';
import { minimalPath, motionPathFor } from '@/components/minimal/content';
import { figuresAsOf } from '@/data/projects';

const title = 'Compare projects | Yash Chaniyara';
const description = 'Compare Yash Chaniyara’s projects side by side: platforms, role, and the tech in every layer.';
// A page's own openGraph replaces the site's share image, so name it again.
const images = [{ url: '/opengraph-image.png', alt: 'Yash Chaniyara, full-stack developer' }];

export const metadata = {
    title,
    description,
    // The Motion style has no compare page; its Work page is the nearest.
    alternates: { canonical: motionPathFor('/compare') },
    openGraph: { title, description, images, siteName: 'Yash Chaniyara', locale: 'en_US', type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images },
};

export default function ComparePage() {
    return (
        <>
            <section className="pb-[100px] pt-[104px] md:pb-[140px] md:pt-[128px]">
                <div className="mx-auto max-w-[1200px] px-[22px]">
                    <Arrive className="mx-auto max-w-[760px] text-center">
                        <h1 className="a-hero">Compare projects.</h1>
                        <p className="a-subhead mt-4 text-(--a-text-2)">
                            Choose projects to see them side by side, from the platforms down to the database.
                        </p>
                    </Arrive>
                    <Arrive step={1} className="mt-12 md:mt-16">
                        <CompareBrowser />
                        <p className="a-small mt-8 text-(--a-text-2)">Figures as of {figuresAsOf}.</p>
                    </Arrive>
                </div>
            </section>
            <Breadcrumb
                trail={[
                    { title: 'Home', href: minimalPath() },
                    { title: 'Compare' },
                ]}
            />
        </>
    );
}
