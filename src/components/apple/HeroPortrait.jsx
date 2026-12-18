import Image from 'next/image';
import Arrive from './Arrive';

// The page's one scroll moment: the portrait grows to full size as it rises into view and
// shrinks back with the scroll. The animation is CSS tied to the scroll position (apple.css,
// "Hero portrait"), so no script runs while scrolling. It fades in last in the hero sequence.
export default function HeroPortrait() {
    return (
        <Arrive step={3} className="mx-auto mt-14 max-w-[1200px] px-3 md:mt-20 md:px-[22px]">
            <div className="a-hero-portrait-track">
                <div className="a-hero-portrait a-tile corner-continuous relative aspect-[4/5] overflow-hidden bg-(--a-tile) sm:aspect-[16/10] lg:aspect-[16/9]">
                    <Image
                        src="/images/profile-yash-v4.jpg"
                        alt="Yash Chaniyara sitting on a white chair, black and white portrait"
                        fill
                        priority
                        sizes="(max-width: 1200px) 100vw, 1200px"
                        className="object-cover object-[53%_50%]"
                    />
                </div>
            </div>
        </Arrive>
    );
}
