# Yash Chaniyara — portfolio

The portfolio of Yash Chaniyara, a full-stack developer at FewTone in Ahmedabad. It shows the
marketplace and directory products he builds (Anokhi Reet, Zoset, Explore AI Tools, Bricks) and
earlier freelance websites, each with its own case study.

**Live:** [yash.plyxs.in](https://yash.plyxs.in) · Apple-style version: [yash.plyxs.in/2](https://yash.plyxs.in/2)

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4, Framer Motion and Lenis, in a
monorepo (npm workspaces + [Turborepo](https://turborepo.com)) that holds two separate sites, so
changes to one can't reach the other:

| Folder | What it is | URL |
| --- | --- | --- |
| `apps/web` | The original site: hero video, light/dark switch, custom cursor | [yash.plyxs.in](https://yash.plyxs.in) |
| `apps/apple` | The Apple-style version, not indexed by search engines | [yash.plyxs.in/2](https://yash.plyxs.in/2) |
| `packages/shared` | The project data both sites show (`src/projects.js`) | — |

Each app has its own layout, CSS, components and `public/` folder. The only thing they share is the
project data.

## Pages

**Original site (`apps/web`)**

| Page | What's on it |
| --- | --- |
| `/` | Hero video, about, services, selected projects, experience and contact |
| `/work` | Every project, filterable by FewTone and freelance |
| `/work/<slug>` | A case study: the brief, key numbers, what was built, problems solved, user flows, the stack layer by layer, and the next project |
| `/about` | Background, experience, skills and education |
| `/stack` | Every tool, grouped by layer, linked to the projects that use it |
| `/contact` | Email, WhatsApp, phone, LinkedIn, GitHub, local time and the resume |

**Apple-style site (`apps/apple`, under `/2`)**

The sections follow apple.com rather than copying the original site.

| Page | What's on it |
| --- | --- |
| `/2` | Product tiles in each project's colours, a "Get the highlights" carousel, "Why work with me", and a compare preview |
| `/2/work` | Every project as a product card |
| `/2/work/<slug>` | A product page with a sticky local nav: overview, highlights, features, how it works, problems solved |
| `/2/work/<slug>/specs` | Tech Specs for the project, layer by layer |
| `/2/compare` | Pick projects and compare them side by side |
| `/2/about` | Background, the product lineup, skills and education |

## Adding or editing a project

Everything about a project lives in `packages/shared/src/projects.js`, so both sites, their case
studies and the sitemap pick it up from one place. The comment at the top of that file lists every
field (slug, colours, tagline, role, platforms, overview, metrics, features, challenges, flows and
stack). Leave a list empty when it doesn't apply, and the pages leave that part out.

The project's picture goes in **both** apps' `public/` folders, at the path given in `image`.

## Getting started

```bash
npm install
npm run dev
```

`npm run dev` starts both sites: the original at [localhost:3000](http://localhost:3000) and the Apple
version at [localhost:3001/2](http://localhost:3001/2). While both are running,
[localhost:3000/2](http://localhost:3000/2) shows the Apple version through the original site, as
on the live domain.

To work on one site only: `npm run dev:web` or `npm run dev:apple`.
`npm run build` builds both; `npm run lint` lints both.

## SEO

- Every page has its own title, description, canonical URL and Open Graph image; case studies share
  their project's picture.
- Structured data (JSON-LD): Person and WebSite on every page, plus ProfilePage, CollectionPage,
  CreativeWork, ContactPage and BreadcrumbList where they fit.
- `apps/web` generates `sitemap.xml`, `robots.txt` and a web app manifest. Its site URL is set in
  `apps/web/src/lib/site.js`.
- The Apple version is `noindex`, and its canonical URLs point at the matching pages of the
  original site, so search engines only index one copy.

## How /2 works

The Apple version is built with `basePath: '/2'`, so all its pages and files live under `/2`. The
original site passes every `/2` request on to it (a Next.js
[multi-zone](https://nextjs.org/docs/app/guides/multi-zones) rewrite in `apps/web/next.config.mjs`),
reading the Apple site's address from the `APPLE_ORIGIN` environment variable at build time. Without
`APPLE_ORIGIN`, the original site works as usual and `/2` returns a 404.

Inside `apps/apple`, `next/link` adds the `/2` by itself, so page links are written without it
(`href="/work"`). Images and plain `<a>` links to files need it written out: use `asset('/path')`
from `src/components/apple/content.js`.

## Deploying on Vercel

Two Vercel projects, both connected to this repository:

1. **The existing project** (yash.plyxs.in): Settings → Build and Deployment → Root Directory: `apps/web`.
   Add the environment variable `APPLE_ORIGIN` = the Apple project's address
   (for example `https://yash-apple.vercel.app`), then redeploy.
2. **A new project** for the Apple version: Root Directory `apps/apple`. Its own address redirects to `/2`.
