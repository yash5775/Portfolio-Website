# Yash Chaniyara · Portfolio

Portfolio of Yash Chaniyara, a full-stack developer at FewTone in Ahmedabad. It covers the
marketplace and directory products built there (Anokhi Reet, Zoset, Explore AI Tools, Bricks) and
earlier freelance websites, each with its own case study.

**Live site:** [yash.plyxs.in](https://yash.plyxs.in), in two styles: [Motion](https://yash.plyxs.in/motion) and [Minimal](https://yash.plyxs.in/minimal)  
**Resume:** [Yash_Chaniyara_Resume.pdf](https://yash.plyxs.in/Yash_Chaniyara_Resume.pdf)  
**Contact:** [LinkedIn](https://www.linkedin.com/in/yashkumar-chaniyara-80252b253/) · [yash.chaniyara@icloud.com](mailto:yash.chaniyara@icloud.com)

## Built with

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- Tailwind CSS 4
- Framer Motion for animation, Lenis for smooth scrolling (Motion style)
- lucide-react icons, Geist fonts
- Hosted on Vercel

## How the code is laid out

One Next.js app, one site, in two styles:

| Style | What it is | URL |
| --- | --- | --- |
| Motion | Hero video, light/dark switch, custom cursor, grain | [yash.plyxs.in/motion](https://yash.plyxs.in/motion) |
| Minimal | After apple.com, not indexed by search engines | [yash.plyxs.in/minimal](https://yash.plyxs.in/minimal) |

Each style has its own layout, CSS and components, so a change to one can't reach the other. They
share the project data, the `public/` folder and the root layout.

```
src/
  app/
    layout.js                Root layout: <html>, fonts, icons, light/dark script. No CSS
    motion/                  Motion pages, layout.js and globals.css (served under /motion)
    minimal/                 Minimal pages, layout.js, globals.css and minimal.css (under /minimal)
    not-found.js             404 page for both styles, with its own inline styles
    sitemap.js, robots.js, manifest.js
  components/
    ui/, bits/, case-study/  Motion: sections, navbar, preloader, cursor, small effects
    minimal/                 Minimal: nav, footer, animations, page text (content.js)
    RememberStyle.jsx        Remembers which style the visitor opened last
  data/projects.js           Every project, used by both styles
  lib/site.js                Site URL, contact links, Motion's paths (pagePath)
public/                      Images, project mockups, icons, the hero video and the resume PDF
```

## Pages

**Motion (under `/motion`)**

| Page | What's on it |
| --- | --- |
| [`/motion`](https://yash.plyxs.in/motion) | Hero video, about, services, selected projects, experience and contact |
| [`/motion/work`](https://yash.plyxs.in/motion/work) | Every project, filterable by FewTone and freelance |
| `/motion/work/<slug>` | A case study: the brief, key numbers, what was built, problems solved, user flows, the stack layer by layer, and the next project |
| [`/motion/about`](https://yash.plyxs.in/motion/about) | Contact details, experience at FewTone, skills and education |
| `/motion/compare` | Pick three projects and compare them side by side, from the platforms down to the database |
| `/motion/stack` | Every tool, grouped by layer, linked to the projects that use it |
| `/motion/resume` | The resume as a page, word for word, with the PDF to download |
| `/motion/contact` | Email, WhatsApp, phone, LinkedIn, GitHub, local time and the resume |

It also has a loading screen, a custom cursor, a grain overlay and a light/dark switch.

**Minimal (under `/minimal`)**

The sections follow apple.com rather than copying the Motion style.

| Page | What's on it |
| --- | --- |
| [`/minimal`](https://yash.plyxs.in/minimal) | Product tiles in each project's colours, a "Get the highlights" carousel, "Why work with me", and a compare preview |
| [`/minimal/work`](https://yash.plyxs.in/minimal/work) | Every project as a product card, with a segmented filter |
| `/minimal/work/<slug>` | A product page with a sticky local nav: overview, highlights, features, how it works, problems solved |
| `/minimal/work/<slug>/specs` | Tech Specs for the project, layer by layer |
| `/minimal/compare` | Pick projects and compare them side by side |
| `/minimal/stack` | Every tool, grouped by layer, linked to the projects that use it |
| [`/minimal/about`](https://yash.plyxs.in/minimal/about) | Background, the product lineup, skills, education and interests |
| `/minimal/resume` | The resume as a page, laid out like Tech Specs, with the PDF to download |

## Projects on the site

| Project | What it is | Link |
| --- | --- | --- |
| Anokhi Reet | Clothing rental marketplace (web, iOS, Android) | [anokhireet.in](https://anokhireet.in) |
| Zoset | Resale marketplace for pre-owned traditional outfits | Not public yet |
| Explore AI Tools | Directory of AI tools on Cloudflare Workers and D1 | [exploreaitool.com](https://www.exploreaitool.com) |
| Bricks | AI news app for iOS and Android, with a website | [bricks.fewtone.com](https://bricks.fewtone.com) |
| PVM BCA College | College website (freelance) | [bcakeshod.com](https://www.bcakeshod.com) |
| Vrundavan Computer Class | Coaching class website (freelance) | [vckguj.com](https://vckguj.com) |
| KARAM PET Strap Industries | Manufacturing company website (freelance) | [karam-pet-strap-industries-1992.vercel.app](https://karam-pet-strap-industries-1992.vercel.app/) |

### Adding or editing a project

Everything about a project lives in `src/data/projects.js`, so both styles, their project pages
and the sitemap pick it up from one place. The comment at the top of that file lists every
field (slug, colours, tagline, role, platforms, overview, metrics, features, challenges, flows and
stack). Leave a list empty when it doesn't apply, and the pages leave that part out. Set
`featured: true` to show it on the home pages.

The project's picture goes in `public/`, at the path given in `image`.

### Updating the resume

The Resume pages read `src/data/resume.js`, the PDF word for word. When the PDF in `public/`
changes, change that file to match.

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000): Motion is at
[localhost:3000/motion](http://localhost:3000/motion) and Minimal at
[localhost:3000/minimal](http://localhost:3000/minimal).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

`.npmrc` sets `legacy-peer-deps`, which the Lenis package needs to install with React 19.

## SEO

- Every page has its own title, description, canonical URL and Open Graph image; case studies share
  their project's picture.
- Structured data (JSON-LD): Person and WebSite on every page, linking the LinkedIn and GitHub
  profiles, plus ProfilePage, CollectionPage, CreativeWork, ContactPage and BreadcrumbList where
  they fit.
- `src/app` generates `sitemap.xml` (Motion's pages), `robots.txt` and a web app manifest.
- The Minimal style is `noindex`, and its canonical URLs point at the matching Motion pages, so
  search engines only index one copy.
- The site is also served at [yash-chaniyara.vercel.app](https://yash-chaniyara.vercel.app); its
  canonical URLs point search engines at yash.plyxs.in.
- The domain is written in four places: `src/lib/site.js`, `src/app/layout.js`,
  `src/app/motion/layout.js` and `src/app/robots.js`. Change all four if it moves.

## How the two styles work

**Which style opens.** yash.plyxs.in opens the style the visitor opened last, or Motion on a first
visit. A temporary redirect in `next.config.mjs` reads the `site-style` cookie, which each style's
layout sets when one of its pages opens (`RememberStyle.jsx`). To make Minimal the first visit's
style, change the last `source: '/'` redirect there.

**Switching.** Each footer has a link to the same page in the other style ("Switch to Minimal",
"Switch to Motion"). Where the other style has no such page, it goes to the nearest one: Motion's
Contact opens Minimal's contact section, and a project's Tech Specs in Minimal open its case study
in Motion.

**Keeping the styles apart.** The root layout loads no CSS; each style's layout loads its own. So
a page carries only its style's CSS. For the same reason, links between the styles are plain `<a>`
links (a full page load), never `next/link`, and `app/not-found.js` keeps its styles inline: CSS
imported there would load on every page.

**Paths.** Motion's links are written with `pagePath('/work')` from `src/lib/site.js`, Minimal's with
`minimalPath('/work')` from `src/components/minimal/content.js`. The resume, icons, `robots.txt` and
the sitemap stay at the root.

**Old addresses.** Links from before the styles had names (`/work`, `/work/<slug>`, `/about`,
`/stack`, `/contact`, and everything under `/2`) redirect permanently to their new place.

**Renaming a style.** Its path is its folder name in `src/app`, and is also written in
`next.config.mjs`, `src/lib/site.js` and `src/components/minimal/content.js`. Keep a redirect from the
old name.

## Deploying on Vercel

One Vercel project, connected to this repository, builds the whole site from the repository root
with the default Next.js settings. Every push to `main` deploys to yash.plyxs.in.
