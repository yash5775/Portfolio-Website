// Facts about the site and how to reach me, used by more than one page.
// The Minimal style keeps its own copy (apps/apple/src/components/apple/content.js).

export const SITE_URL = 'https://yash.plyxs.in';
export const SITE_NAME = 'Yash Chaniyara';
export const EMAIL = 'yash.chaniyara@icloud.com';
export const PHONE_DISPLAY = '+91 82006 47176';
export const PHONE_LINK = 'tel:+918200647176';
export const WHATSAPP = 'https://wa.me/918200647176';
export const LINKEDIN = 'https://www.linkedin.com/in/yashkumar-chaniyara-80252b253/';
export const GITHUB = 'https://github.com/yash5775';
export const INSTAGRAM = 'https://www.instagram.com/yash_chaniyara__/';
export const RESUME_URL = '/Yash_Chaniyara_Resume.pdf';

// The site comes in two styles, each under its own name: this one, Motion (app/motion), and
// Minimal (apps/apple, which next.config.mjs passes /minimal on to). yash.plyxs.in itself opens
// the style the visitor last opened (RememberStyle.jsx), or Motion.
export const MOTION_PATH = '/motion';
export const MINIMAL_PATH = '/minimal';

// A page of this style: pagePath('/work') is '/motion/work'.
export const pagePath = (path = '/') => (path === '/' ? MOTION_PATH : `${MOTION_PATH}${path}`);

// The case study of a project.
export const projectPath = (project) => pagePath(`/work/${project.slug}`);

// The same page in the Minimal style, for the switch in the footer. Stack and Contact have no
// page there: the skills are on its About page, and its contact details end every page.
export function minimalPathFor(pathname) {
    const path = pathname.startsWith(MOTION_PATH) ? pathname.slice(MOTION_PATH.length) : pathname;
    if (path === '/stack') return `${MINIMAL_PATH}/about`;
    if (path === '/contact') return `${MINIMAL_PATH}#contact`;
    if (/^\/(work(\/[\w-]+)?|about)$/.test(path)) return `${MINIMAL_PATH}${path}`;
    return MINIMAL_PATH;
}
