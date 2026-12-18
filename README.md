# Yash Chaniyara — portfolio

A monorepo (npm workspaces + [Turborepo](https://turborepo.com)) holding two separate Next.js sites,
so changes to one can't reach the other:

| Folder | What it is | URL |
| --- | --- | --- |
| `apps/web` | The original site: hero video, light/dark switch, custom cursor | [yash.plyxs.in](https://yash.plyxs.in) |
| `apps/apple` | The Apple-style version, not indexed by search engines | [yash.plyxs.in/2](https://yash.plyxs.in/2) |
| `packages/shared` | The project list both sites show (`src/projects.js`) | — |

Each app has its own layout, CSS, components and `public/` folder. The only thing they share is the
project data, so a new project goes in `packages/shared/src/projects.js` once, and its picture goes
in both apps' `public/` folders.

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
