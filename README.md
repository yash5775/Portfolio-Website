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
- npm workspaces and [Turborepo](https://turborepo.com)
- Hosted on Vercel

## How the repository is laid out

A monorepo holding the site's two styles as separate Next.js apps, so changes to one can't reach
the other:

| Folder | What it is | URL |
| --- | --- | --- |
| `apps/web` | The Motion style: hero video, light/dark switch, custom cursor. It also serves the domain | [yash.plyxs.in/motion](https://yash.plyxs.in/motion) |
| `apps/apple` | The Minimal style, after apple.com, not indexed by search engines | [yash.plyxs.in/minimal](https://yash.plyxs.in/minimal) |
| `packages/shared` | The project data both sites show (`src/projects.js`) | — |

Each app has its own layout, CSS, components and `public/` folder. The only thing they share is the
project data.

```
apps/
  web/src/
    app/motion/              Motion pages (served under /motion)
    app/                     Root layout, sitemap.js, robots.js, manifest.js, not-found.js
    components/ui/           Sections, navbar, preloader, cursor, theme toggle
    components/case-study/   Pieces of the /motion/work/<slug> case studies
    components/bits/         Small effects: hero video, masked text, continuous corners
    lib/site.js              Site URL, contact links, the styles' paths (pagePath)
  apple/src/
    app/                     Minimal pages and apple.css (served under /minimal)
    components/apple/        Nav, footer, animations, page text (content.js)
packages/
  shared/src/projects.js     Every project, used by both sites
```

## Pages

**Motion (`apps/web`, under `/motion`)**

| Page | What's on it |
| --- | --- |
| [`/motion`](https://yash.plyxs.in/motion) | Hero video, about, services, selected projects, experience and contact |
| [`/motion/work`](https://yash.plyxs.in/motion/work) | Every project, filterable by FewTone and freelance |
| `/motion/work/<slug>` | A case study: the brief, key numbers, what was built, problems solved, user flows, the stack layer by layer, and the next project |
| [`/motion/about`](https://yash.plyxs.in/motion/about) | Contact details, experience at FewTone, skills and education |
| `/motion/stack` | Every tool, grouped by layer, linked to the projects that use it |
| `/motion/contact` | Email, WhatsApp, phone, LinkedIn, GitHub, local time and the resume |

It also has a loading screen, a custom cursor, a grain overlay and a light/dark switch.

**Minimal (`apps/apple`, under `/minimal`)**

The sections follow apple.com rather than copying the Motion style.

| Page | What's on it |
| --- | --- |
| [`/minimal`](https://yash.plyxs.in/minimal) | Product tiles in each project's colours, a "Get the highlights" carousel, "Why work with me", and a compare preview |
| [`/minimal/work`](https://yash.plyxs.in/minimal/work) | Every project as a product card, with a segmented filter |
| `/minimal/work/<slug>` | A product page with a sticky local nav: overview, highlights, features, how it works, problems solved |
| `/minimal/work/<slug>/specs` | Tech Specs for the project, layer by layer |
| `/minimal/compare` | Pick projects and compare them side by side |
| [`/minimal/about`](https://yash.plyxs.in/minimal/about) | Background, the product lineup, skills, education and interests |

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

Everything about a project lives in `packages/shared/src/projects.js`, so both sites, their case
studies and the sitemap pick it up from one place. The comment at the top of that file lists every
field (slug, colours, tagline, role, platforms, overview, metrics, features, challenges, flows and
stack). Leave a list empty when it doesn't apply, and the pages leave that part out. Set
`featured: true` to show it on the home pages.

The project's picture goes in **both** apps' `public/` folders, at the path given in `image`.

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

`npm run dev` starts both apps. Open [localhost:3000](http://localhost:3000), as on the live
domain: Motion is at [localhost:3000/motion](http://localhost:3000/motion), and Minimal at
[localhost:3000/minimal](http://localhost:3000/minimal), passed on to its own dev server
([localhost:3001/minimal](http://localhost:3001/minimal)).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start both sites (`npm run dev:web` or `npm run dev:apple` for one) |
| `npm run build` | Build both for production (`build:web` or `build:apple` for one) |
| `npm run lint` | Run ESLint on both |

`.npmrc` sets `legacy-peer-deps`, which the Lenis package needs to install with React 19.

## SEO

- Every page has its own title, description, canonical URL and Open Graph image; case studies share
  their project's picture.
- Structured data (JSON-LD): Person and WebSite on every page, linking the LinkedIn and GitHub
  profiles, plus ProfilePage, CollectionPage, CreativeWork, ContactPage and BreadcrumbList where
  they fit.
- `apps/web` generates `sitemap.xml`, `robots.txt` and a web app manifest.
- The Minimal style is `noindex`, and its canonical URLs point at the matching Motion pages, so
  search engines only index one copy.
- The site is also served at [yash-chaniyara.vercel.app](https://yash-chaniyara.vercel.app); its
  canonical URLs point search engines at yash.plyxs.in.
- The domain is written in four places: `apps/web/src/lib/site.js`, `apps/web/src/app/layout.js`,
  `apps/web/src/app/robots.js` and `apps/apple/src/app/layout.js`. Change all four if it moves.

## How the two styles work

**Which style opens.** yash.plyxs.in opens the style the visitor opened last, or Motion on a first
visit. A temporary redirect in `apps/web/next.config.mjs` reads the `site-style` cookie, which each
style sets when one of its pages opens (`RememberStyle.jsx` in each app). To make Minimal the first
visit's style, change the last `source: '/'` redirect there.

**Switching.** Each footer has a link to the same page in the other style ("Switch to Minimal",
"Switch to Motion"). Where the other style has no such page, it goes to the nearest one: Motion's
Stack opens Minimal's About, and Minimal's Compare opens Motion's Work.

**Serving.** `apps/web` serves the domain. Its pages live in `src/app/motion`, and links to them are
written with `pagePath('/work')` from `src/lib/site.js`. The resume, icons, `robots.txt` and the
sitemap stay at the root. The Minimal app is built with `basePath: '/minimal'`, and `apps/web`
passes every `/minimal` request on to it (a Next.js
[multi-zone](https://nextjs.org/docs/app/guides/multi-zones) rewrite), reading its address from the
`APPLE_ORIGIN` environment variable at build time. Without `APPLE_ORIGIN`, Motion works as usual and
`/minimal` returns a 404.

Inside `apps/apple`, `next/link` adds the `/minimal` by itself, so page links are written without
it (`href="/work"`). Images and plain `<a>` links to files need it written out: use
`asset('/path')` from `src/components/apple/content.js`.

**Old addresses.** Links from before the styles had names (`/work`, `/work/<slug>`, `/about`,
`/stack`, `/contact`, and everything under `/2`) redirect permanently to their new place.

**Renaming a style.** Its path is written in `apps/web/next.config.mjs`, `apps/web/src/lib/site.js`,
`apps/apple/next.config.mjs` and `apps/apple/src/components/apple/content.js`; Motion's is also the
`src/app/motion` folder name. Keep a redirect from the old name.

## Deploying on Vercel

Two Vercel projects, both connected to this repository:

1. **The existing project** (yash.plyxs.in): Settings → Build and Deployment → Root Directory: `apps/web`.
   Add the environment variable `APPLE_ORIGIN` = the Minimal project's address
   (for example `https://yash-minimal.vercel.app`), then redeploy.
2. **A new project** for the Minimal style: Root Directory `apps/apple`. Its own address redirects
   to `/minimal`.
