# Yash Chaniyara · Portfolio

Portfolio of Yash Chaniyara, a full-stack developer at FewTone in Ahmedabad. It covers the marketplace and directory products built there (Anokhi Reet, Zoset,
Explore AI Tools, Bricks) and earlier freelance websites.

**Live site:** [yash.plyxs.in](https://yash.plyxs.in)  
**Apple-style preview:** [yash.plyxs.in/2](https://yash.plyxs.in/2)  
**Resume:** [Yash_Chaniyara_Resume.pdf](https://yash.plyxs.in/Yash_Chaniyara_Resume.pdf)  
**Contact:** [LinkedIn](https://www.linkedin.com/in/yashkumar-chaniyara-80252b253/) · [yash.chaniyara@icloud.com](mailto:yash.chaniyara@icloud.com)

## Built with

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- Tailwind CSS 4
- Framer Motion for animation, Lenis for smooth scrolling
- lucide-react icons, Geist fonts
- Hosted on Vercel

## Pages

The site has two versions that share the same project data.

**Classic site**

| Page | What's on it |
| --- | --- |
| [`/`](https://yash.plyxs.in) | Hero video, intro, about, services, selected projects, experience and contact |
| [`/work`](https://yash.plyxs.in/work) | Every project, filterable by FewTone and freelance |
| [`/about`](https://yash.plyxs.in/about) | Contact details, experience at FewTone, skills and education |

It also has a loading screen, a custom cursor, a grain overlay and a light/dark switch.

**Apple-style preview (`/2`)**

| Page | What's on it |
| --- | --- |
| [`/2`](https://yash.plyxs.in/2) | Hero, key numbers, selected work, services and experience |
| [`/2/work`](https://yash.plyxs.in/2/work) | Every project, with a segmented filter |
| [`/2/about`](https://yash.plyxs.in/2/about) | Background, experience by project, skills, education and interests |

The `/2` pages are kept out of search results (`noindex`), so search engines only show the classic
site.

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

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000) for the classic site and
[localhost:3000/2](http://localhost:3000/2) for the Apple-style preview.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

`.npmrc` sets `legacy-peer-deps`, which the Lenis package needs to install with React 19.

## Project structure

```
src/
  app/
    page.js, work/, about/   Classic site pages
    2/                       Apple-style preview (its own layout and CSS)
    layout.js                Metadata, Open Graph, structured data, theme script
    sitemap.js, robots.js    Generated sitemap.xml and robots.txt
  components/
    ui/                      Classic site sections, navbar, preloader, cursor, theme toggle
    bits/                    Small effects: hero video, masked text, continuous corners
    apple/                   Apple-style preview: nav, footer, animations, page text (content.js)
  data/
    projects.js              Every project, used by both versions
  lib/                       Continuous-corner and route-scaling helpers
public/                      Images, project mockups, icons and the resume PDF
```

### Adding or editing a project

Every project lives in `src/data/projects.js`, so a change there shows up on both versions. Put
its image in `public/projects/` and set `featured: true` to show it in the home page's selected
work. The rest of the Apple-style text (numbers, services, timeline) is in
`src/components/apple/content.js`.

## SEO

- Title, description, canonical URL and Open Graph image are set in `src/app/layout.js`.
- Person structured data (JSON-LD) links the LinkedIn and GitHub profiles.
- The site is also served at [yash-chaniyara.vercel.app](https://yash-chaniyara.vercel.app); its
  canonical URL points search engines at yash.plyxs.in.
- The domain is written in three places: `src/app/layout.js`, `src/app/sitemap.js` and
  `src/app/robots.js`. Change all three if it moves.
