# Yash Chaniyara · Portfolio

Portfolio of Yash Chaniyara, a full-stack developer at FewTone in Ahmedabad. It covers the
marketplace and directory products built there (Anokhi Reet, Zoset, Explore AI Tools, Bricks) and
earlier freelance websites, each with its own case study.

**Live site:** [yash.plyxs.in](https://yash.plyxs.in)  
**Apple-style preview:** [yash.plyxs.in/2](https://yash.plyxs.in/2)  
**Resume:** [Yash_Chaniyara_Resume.pdf](https://yash.plyxs.in/Yash_Chaniyara_Resume.pdf)  
**Contact:** [LinkedIn](https://www.linkedin.com/in/yashkumar-chaniyara-80252b253/) · [yash.chaniyara@icloud.com](mailto:yash.chaniyara@icloud.com)

## Built with

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- Tailwind CSS 4
- Framer Motion for animation, Lenis for smooth scrolling (classic site)
- lucide-react icons, Geist fonts
- npm workspaces and [Turborepo](https://turborepo.com)
- Hosted on Vercel

## How the repository is laid out

A monorepo holding two separate Next.js sites, so changes to one can't reach the other:

| Folder | What it is | URL |
| --- | --- | --- |
| `apps/web` | The classic site: hero video, light/dark switch, custom cursor | [yash.plyxs.in](https://yash.plyxs.in) |
| `apps/apple` | The Apple-style version, not indexed by search engines | [yash.plyxs.in/2](https://yash.plyxs.in/2) |
| `packages/shared` | The project data both sites show (`src/projects.js`) | — |

Each app has its own layout, CSS, components and `public/` folder. The only thing they share is the
project data.

```
apps/
  web/src/
    app/                     Classic site pages, sitemap.js, robots.js, manifest.js
    components/ui/           Sections, navbar, preloader, cursor, theme toggle
    components/case-study/   Pieces of the /work/<slug> case studies
    components/bits/         Small effects: hero video, masked text, continuous corners
    lib/site.js              Site URL, contact links and other site-wide constants
  apple/src/
    app/                     Apple-style pages and apple.css (served under /2)
    components/apple/        Nav, footer, animations, page text (content.js)
packages/
  shared/src/projects.js     Every project, used by both sites
```

## Pages

**Classic site (`apps/web`)**

| Page | What's on it |
| --- | --- |
| [`/`](https://yash.plyxs.in) | Hero video, about, services, selected projects, experience and contact |
| [`/work`](https://yash.plyxs.in/work) | Every project, filterable by FewTone and freelance |
| `/work/<slug>` | A case study: the brief, key numbers, what was built, problems solved, user flows, the stack layer by layer, and the next project |
| [`/about`](https://yash.plyxs.in/about) | Contact details, experience at FewTone, skills and education |
| `/stack` | Every tool, grouped by layer, linked to the projects that use it |
| `/contact` | Email, WhatsApp, phone, LinkedIn, GitHub, local time and the resume |

It also has a loading screen, a custom cursor, a grain overlay and a light/dark switch.

**Apple-style preview (`apps/apple`, under `/2`)**

The sections follow apple.com rather than copying the classic site.

| Page | What's on it |
| --- | --- |
| [`/2`](https://yash.plyxs.in/2) | Product tiles in each project's colours, a "Get the highlights" carousel, "Why work with me", and a compare preview |
| [`/2/work`](https://yash.plyxs.in/2/work) | Every project as a product card, with a segmented filter |
| `/2/work/<slug>` | A product page with a sticky local nav: overview, highlights, features, how it works, problems solved |
| `/2/work/<slug>/specs` | Tech Specs for the project, layer by layer |
| `/2/compare` | Pick projects and compare them side by side |
| [`/2/about`](https://yash.plyxs.in/2/about) | Background, the product lineup, skills, education and interests |

## Projects on the site

| Project | What it is | Link |
| --- | --- | --- |
| Anokhi Reet | Clothing rental marketplace (web, iOS, Android) | [anokhireet.in](https://anokhireet.in) |
| Zoset | Resale marketplace for pre-owned traditional outfits | Not public yet |
| Explore AI Tools | Directory of AI tools on Cloudflare Workers and D1 | [exploreaitool.com](https://www.exploreaitool.com) |
| Bricks | AI news app for iOS and Android, with a website | [bricks.fewtone.com](https://bricks.fewtone.com) |
| PVM BCA College | College website (freelance) | [pvm-bca-college.vercel.app](https://pvm-bca-college.vercel.app/) |
| Vrundavan Computer Class | Coaching class website (freelance) | [vrundavancomputerclass.vercel.app](https://vrundavancomputerclass.vercel.app) |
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

`npm run dev` starts both sites: the classic one at [localhost:3000](http://localhost:3000) and the
Apple-style version at [localhost:3001/2](http://localhost:3001/2). While both are running,
[localhost:3000/2](http://localhost:3000/2) shows the Apple version through the classic site, as
on the live domain.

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
- The Apple-style version is `noindex`, and its canonical URLs point at the matching pages of the
  classic site, so search engines only index one copy.
- The site is also served at [yash-chaniyara.vercel.app](https://yash-chaniyara.vercel.app); its
  canonical URLs point search engines at yash.plyxs.in.
- The domain is written in four places: `apps/web/src/lib/site.js`, `apps/web/src/app/layout.js`,
  `apps/web/src/app/robots.js` and `apps/apple/src/app/layout.js`. Change all four if it moves.

## How /2 works

The Apple version is built with `basePath: '/2'`, so all its pages and files live under `/2`. The
classic site passes every `/2` request on to it (a Next.js
[multi-zone](https://nextjs.org/docs/app/guides/multi-zones) rewrite in `apps/web/next.config.mjs`),
reading the Apple site's address from the `APPLE_ORIGIN` environment variable at build time. Without
`APPLE_ORIGIN`, the classic site works as usual and `/2` returns a 404.

Inside `apps/apple`, `next/link` adds the `/2` by itself, so page links are written without it
(`href="/work"`). Images and plain `<a>` links to files need it written out: use `asset('/path')`
from `src/components/apple/content.js`.

## Deploying on Vercel

Two Vercel projects, both connected to this repository:

1. **The existing project** (yash.plyxs.in): Settings → Build and Deployment → Root Directory: `apps/web`.
   Add the environment variable `APPLE_ORIGIN` = the Apple project's address
   (for example `https://yash-apple.vercel.app`), then redeploy.
2. **A new project** for the Apple version: Root Directory `apps/apple`. Its own address redirects to `/2`.
