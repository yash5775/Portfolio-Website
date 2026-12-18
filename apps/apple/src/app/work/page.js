import Reveal from '@/components/apple/Reveal';
import WorkBrowser from '@/components/apple/WorkBrowser';

export const metadata = {
    title: 'Projects | Yash Chaniyara',
    description: 'Marketplace and directory products built at FewTone (Anokhi Reet, Zoset, Explore AI Tools, Bricks), plus earlier freelance websites.',
    alternates: { canonical: '/work' },
};

export default function AppleWork() {
    return (
        <section className="pb-[100px] pt-[104px] md:pb-[140px] md:pt-[128px]">
            <div className="mx-auto max-w-[1200px] px-3 md:px-[22px]">
                <Reveal className="max-w-[760px] px-[10px] md:px-0">
                    <h1 className="a-hero">Work.</h1>
                    <p className="a-subhead mt-4 text-(--a-text-2)">
                        Marketplace and directory products I build at FewTone, plus earlier freelance websites for a college, a coaching class and a manufacturer.
                    </p>
                </Reveal>
                <div className="mt-10 md:mt-12">
                    <WorkBrowser />
                </div>
            </div>
        </section>
    );
}
