import Reveal from './Reveal';
import { EMAIL, PHONE_DISPLAY, PHONE_LINK, WHATSAPP } from './content';

// Closes every page, above the footer. The nav's "Contact" link scrolls here.
export default function ContactSection() {
    return (
        // tabIndex -1: the nav's Contact link moves keyboard focus here (AppleNav.jsx).
        <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="bg-(--a-bg-alt) py-[100px] text-center outline-none md:py-[140px]">
            <Reveal className="mx-auto max-w-[980px] px-[22px]">
                <h2 id="contact-heading" className="a-headline">Let’s build something.</h2>
                <p className="a-subhead mx-auto mt-4 max-w-[560px] text-(--a-text-2)">
                    Available for work. Based in Ahmedabad, India, on IST (GMT+5:30).
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <a href={`mailto:${EMAIL}`} className="a-btn">Email me</a>
                    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="a-btn-secondary">
                        Message on WhatsApp
                        <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                </div>
                <p className="a-caption mt-8 text-(--a-text-2)">
                    <a href={`mailto:${EMAIL}`} className="a-link">{EMAIL}</a>
                    <span aria-hidden="true"> · </span>
                    <a href={PHONE_LINK} className="a-link">{PHONE_DISPLAY}</a>
                </p>
            </Reveal>
        </section>
    );
}
