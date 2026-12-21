// Single source for every project shown in both styles of the site (Motion and Minimal), including
// the pages each style builds at /motion/work/[slug] and /minimal/work/[slug].
// `image` is a path in the public folder.
// FewTone `description`s match the one-line descriptions on the resume.
// `featured` projects appear on the home pages.
// `group` is the kind of website, shorter than `category`: Minimal's Work page has one picture per
// group at the top. Reuse an existing group's exact name, or a new one adds a picture there.
//
// Everything below comes from the resume and the work itself: no invented numbers. When a
// project has no figure for something (hosting, payments...), leave the list empty and the
// pages show it as not applicable.
//
// Case-study fields:
//   slug        the URL: /work/<slug>
//   color       the background of the project's picture, used behind it on the case study;
//               onColor says whether text on it should be 'light' or 'dark'
//   shelf       optional: the two-tone card on Minimal's Work shelf, as the Apple Store's "The
//               latest": a light `top`, a `band` of colour below it starting `line` of the way
//               down the picture, and `picture`, the devices on a transparent background so they
//               sit across the line: cut out of `image` (scripts/cutout.py), or Bricks' phones
//               drawn from the app's own screenshots (scripts/phone-mockup). Each card's line is
//               picked for its picture and differs from its neighbours', as the store's do.
//               Text on it is dark.
//   tagline     one line under the title
//   role, org   what I did, and for whom
//   platforms   where it runs
//   overview    paragraphs: what it is, and my part in it
//   metrics     key numbers, { value, label }
//   features    what I built, { title, body }
//   challenges  problems and how they were solved: { title, problem, solution, result, stat? }
//   flows       step-by-step diagrams, { title, steps }
//   stack       the tech by layer; keys are the ones in `stackLayers` below

export const projects = [
    {
        id: "01",
        slug: "anokhi-reet",
        title: "Anokhi Reet",
        category: "Clothing Rental Marketplace",
        group: "Marketplaces",
        type: "FewTone",
        featured: true,
        image: "/projects/anokhi-reet.jpg",
        alt: "Anokhi Reet website on a laptop and phone",
        link: "https://anokhireet.in",
        description: "Rent traditional outfits from local shops, on web, iOS and Android, with an admin dashboard and a shop-owner app.",
        techStack: ["Next.js", "TypeScript", "Capacitor", "Supabase", "Cloudflare Workers", "R2", "Firebase", "Razorpay"],
        // Resume bullets, shown on the About page.
        highlights: [
            "Primary developer (~2,950 of ~3,550 commits) across all apps; shipped 25 App Store and Google Play releases.",
            "Built in-chat rental booking: offer, confirm, pickup, return and deposit, with Google Maps handover points.",
            "Built the vendor marketplace (~180 profiles), with cron jobs syncing Google ratings and Instagram reels.",
            "Migrated to Cloudflare Workers before Vercel's ISR write cap ran out, with a 5% → 50% → 100% canary rollout and zero 5xx errors.",
            "Built device and session tracking across web, iOS and Android (13K+ devices), with an admin analytics tab.",
            "Rewrote 210 RLS policies across 133 tables to check auth once per query, clearing 118 performance warnings."
        ],
        color: "#6e0f15",
        onColor: "light",
        shelf: { top: "#f2d8db", band: "#6e0f15", line: 0.68, picture: "/projects/anokhi-reet-cutout.webp" }, // line low: the dark band behind the foot of the laptop and phone
        tagline: "Traditional outfits, rented from local shops.",
        role: "Primary developer",
        org: "FewTone",
        period: "2026",
        platforms: ["Web", "iOS", "Android", "Admin dashboard", "Shop-owner app"],
        overview: [
            "Anokhi Reet is a marketplace for renting traditional outfits from local shops. It runs on the web and as iOS and Android apps, alongside an admin dashboard and a shop-owner app.",
            "I’ve been its primary developer since its first commit, writing about 2,950 of its ~3,550 commits across all of these apps, and I’ve shipped 25 releases to the App Store and Google Play."
        ],
        metrics: [
            { value: "25", label: "App Store and Google Play releases" },
            { value: "~2,950", label: "of ~3,550 commits written by me" },
            { value: "13K+", label: "devices tracked across web, iOS and Android" },
            { value: "~180", label: "shop profiles in the marketplace" },
            { value: "0", label: "5xx errors while moving to Cloudflare Workers" },
            { value: "210", label: "RLS policies rewritten across 133 tables" }
        ],
        features: [
            { title: "Booking, inside the chat", body: "Customer and shop agree a rental in the chat itself: offer, confirm, pickup, return and deposit, with handover points on Google Maps." },
            { title: "A marketplace of local shops", body: "About 180 shop profiles, kept current by cron jobs that sync each shop’s Google ratings and Instagram reels." },
            { title: "Every device, accounted for", body: "Device and session tracking across web, iOS and Android, more than 13,000 devices so far, with an analytics tab in the admin." },
            { title: "Shipped to the stores", body: "Built in Next.js and TypeScript, wrapped with Capacitor for iOS and Android, and released 25 times to the App Store and Google Play." }
        ],
        challenges: [
            {
                title: "Moved to the edge. Zero errors.",
                problem: "The site was close to running out of Vercel’s ISR write cap.",
                solution: "I moved it to Cloudflare Workers before the limit was reached, with a canary rollout: 5% of traffic, then 50%, then 100%.",
                result: "Not a single 5xx error during the move.",
                stat: { value: "0", label: "5xx errors" }
            },
            {
                title: "Security that keeps up with the tables.",
                problem: "Row-level security policies re-ran their auth check row by row, and the database flagged 118 performance warnings.",
                solution: "I rewrote 210 policies across 133 tables so that each checks auth once per query.",
                result: "All 118 warnings cleared.",
                stat: { value: "118", label: "warnings cleared" }
            }
        ],
        flows: [
            { title: "A rental, from chat to deposit", steps: ["Offer", "Confirm", "Pickup", "Return", "Deposit"] },
            { title: "The move to Cloudflare Workers", steps: ["5% of traffic", "50% of traffic", "100% of traffic"] }
        ],
        stack: {
            frontend: ["Next.js", "TypeScript"],
            mobile: ["Capacitor"],
            backend: ["Supabase (PostgreSQL, row-level security)"],
            hosting: ["Cloudflare Workers", "Cloudflare R2"],
            payments: ["Razorpay"],
            services: ["Firebase", "Google Maps"]
        }
    },
    {
        id: "02",
        slug: "zoset",
        title: "Zoset",
        category: "Resale Marketplace",
        group: "Marketplaces",
        type: "FewTone",
        featured: true,
        image: "/projects/zoset.jpg",
        alt: "Zoset logo with its four promises: curated listings, secure payments, tracked delivery, no hidden charges",
        hideLink: true,
        description: "Buy and resell pre-owned traditional outfits, with payment released to the seller only after delivery.",
        techStack: ["Next.js", "TypeScript", "Turborepo", "Capacitor", "Supabase", "pgvector", "Firebase", "Razorpay"],
        highlights: [
            "Wrote 875 of 930 commits in a Turborepo monorepo (2 Next.js apps, 4 shared packages) for web and mobile.",
            "Built an escrow-style order flow: Razorpay checkout, seller confirmation, shipping, delivery proof and payout.",
            "Built WhatsApp OTP login (Auth hook → Deno Edge Function → Meta API), realtime chat and pgvector search.",
            "Built view analytics: batched client events rolled up every minute by pg_cron using FOR UPDATE SKIP LOCKED."
        ],
        color: "#f1ece8",
        onColor: "dark",
        shelf: { top: "#f2e6dc", band: "#d9bfa9", line: 0.525, picture: "/projects/zoset-cutout.webp" }, // line in the gap under the wordmark, its tagline and dash, above the row of chips
        tagline: "Pre-owned traditional outfits, paid out on delivery.",
        role: "Primary developer",
        org: "FewTone",
        period: "2026",
        platforms: ["Web", "iOS", "Android"],
        overview: [
            "Zoset is a marketplace for buying and reselling pre-owned traditional outfits. The buyer pays at checkout, but the seller is paid only after the outfit has been delivered.",
            "I wrote 875 of its 930 commits, in a Turborepo monorepo of two Next.js apps and four shared packages that serve the web and mobile."
        ],
        metrics: [
            { value: "875", label: "of 930 commits written by me" },
            { value: "2", label: "Next.js apps in one Turborepo" },
            { value: "4", label: "shared packages" },
            { value: "1 min", label: "between view-analytics roll-ups" }
        ],
        features: [
            { title: "Escrow-style orders", body: "Razorpay checkout, seller confirmation, shipping, delivery proof and payout, so the money moves only when the outfit does." },
            { title: "Sign in with WhatsApp", body: "One-time codes over WhatsApp: a Supabase Auth hook calls a Deno Edge Function, which sends the code through Meta’s API." },
            { title: "Realtime chat", body: "Chat built into the app, updating in real time." },
            { title: "Search with pgvector", body: "Search runs on pgvector, inside the same PostgreSQL database as everything else." },
            { title: "View analytics", body: "The app sends view events in batches, and pg_cron rolls them up every minute using FOR UPDATE SKIP LOCKED, so two runs never count the same rows." }
        ],
        challenges: [
            {
                title: "Trust, built into checkout.",
                problem: "Buying second-hand from a stranger takes trust on both sides.",
                solution: "An escrow-style flow holds the payment from Razorpay checkout until there is proof of delivery, then pays the seller out.",
                result: "The seller is paid only once the outfit has arrived."
            },
            {
                title: "Counting views, without the load.",
                problem: "Writing every view to the database the moment it happens adds a write for every view.",
                solution: "The app sends views in batches, and a pg_cron job rolls them up every minute with FOR UPDATE SKIP LOCKED.",
                result: "Analytics are current to the minute, and overlapping runs never double-count.",
                stat: { value: "1 min", label: "roll-ups" }
            }
        ],
        flows: [
            { title: "An order, from checkout to payout", steps: ["Razorpay checkout", "Seller confirms", "Shipping", "Delivery proof", "Payout"] },
            { title: "Signing in with WhatsApp", steps: ["Supabase Auth hook", "Deno Edge Function", "Meta WhatsApp API"] }
        ],
        stack: {
            frontend: ["Next.js", "TypeScript", "Turborepo"],
            mobile: ["Capacitor"],
            backend: ["Supabase (PostgreSQL, Auth, Realtime)", "Deno Edge Functions", "pgvector", "pg_cron"],
            hosting: [],
            payments: ["Razorpay"],
            services: ["Firebase", "WhatsApp API"]
        }
    },
    {
        id: "03",
        slug: "explore-ai-tools",
        title: "Explore AI Tools",
        category: "AI Tools Directory",
        group: "AI Apps",
        type: "FewTone",
        featured: true,
        image: "/projects/explore-ai-tools.jpg",
        alt: "Explore AI Tools website on a laptop and phone",
        link: "https://www.exploreaitool.com",
        description: "A directory to find and compare AI tools by task, category and price.",
        techStack: ["Astro", "React", "TypeScript", "Cloudflare Workers", "D1", "Drizzle ORM", "Firebase Auth"],
        client: true,
        highlights: [
            "Sole developer of the public site and a 27-page admin on Cloudflare Workers and D1; first commit to production in one week, with scripted staging and production deploys and rollback.",
            "Designed an edge page cache (Worker memory + Cloudflare cache) that clears only the page groups whose data changed, so admin edits go live without a redeploy; added rate limiting and bot-filtered analytics."
        ],
        color: "#a7b5ff",
        onColor: "dark",
        shelf: { top: "#e1e6ff", band: "#a7b5ff", line: 0.34, picture: "/projects/explore-ai-tools-cutout.webp" }, // line high: the band rises behind most of the laptop
        tagline: "Find the right AI tool for the job.",
        role: "Sole developer",
        org: "Client project at FewTone",
        period: "2026",
        platforms: ["Web", "Admin (27 pages)"],
        overview: [
            "Explore AI Tools is a directory for finding and comparing AI tools by task, category and price, built at FewTone for a client.",
            "I was the only developer on both the public site and its 27-page admin, which run on Cloudflare Workers and D1. It went from first commit to production in one week, with scripted staging and production deploys and rollback."
        ],
        metrics: [
            { value: "1 week", label: "from first commit to production" },
            { value: "27", label: "pages in the admin" },
            { value: "0", label: "redeploys needed to publish an edit" }
        ],
        features: [
            { title: "An edge page cache", body: "Pages are cached in Worker memory and in Cloudflare’s cache. An admin edit clears only the page groups whose data changed, so it goes live without a redeploy." },
            { title: "A 27-page admin", body: "The directory is managed from its own admin, also on Cloudflare Workers and D1, using Drizzle ORM." },
            { title: "Deploys with a way back", body: "Staging and production deploys are scripted, and each one can be rolled back." },
            { title: "Protected and measured", body: "Rate limiting, and analytics that filter out bots." }
        ],
        challenges: [
            {
                title: "Fast pages. Instant edits.",
                problem: "Cached pages are fast, but an admin edit has to show up straight away, without a redeploy.",
                solution: "I designed a cache in Worker memory and Cloudflare’s cache that clears only the page groups whose data changed.",
                result: "Edits go live at once, and every other page stays cached.",
                stat: { value: "0", label: "redeploys per edit" }
            },
            {
                title: "Live in a week.",
                problem: "A new directory and its admin, starting from an empty repository.",
                solution: "Astro on Cloudflare Workers and D1, with staging and production deploys scripted from the start.",
                result: "First commit to production in one week.",
                stat: { value: "1 week", label: "to production" }
            }
        ],
        flows: [
            { title: "Publishing an edit", steps: ["Edit in the admin", "Saved to D1", "Changed page groups cleared", "Live, no redeploy"] },
            { title: "Where a page comes from", steps: ["Worker memory", "Cloudflare cache", "Rendered from D1"] }
        ],
        stack: {
            frontend: ["Astro", "React", "TypeScript"],
            mobile: [],
            backend: ["Cloudflare D1", "Drizzle ORM"],
            hosting: ["Cloudflare Workers"],
            payments: [],
            services: ["Firebase Auth"]
        }
    },
    {
        id: "04",
        slug: "bricks",
        title: "Bricks",
        category: "AI News App",
        group: "AI Apps",
        type: "FewTone",
        featured: true,
        image: "/projects/bricks.jpg",
        alt: "Bricks website on a laptop and phone",
        link: "https://bricks.fewtone.com",
        description: "An iOS and Android app for daily AI news and a directory of AI tools, with a companion website.",
        techStack: ["React Native", "Expo", "TypeScript", "Supabase", "React", "Vite", "Next.js", "Tailwind CSS"],
        // Checked against the code diffs in ArpitGoriya/bricks-app, Bricks-admin-app and bricks_website.
        highlights: [
            "Designed the AI tools schema in Supabase: tools, sections and categories with mapping tables, RLS policies, and a table that logs affiliate clicks and promo-code copies.",
            "Built the app's AI tools tab as server-driven UI: admins choose each section's layout (one of five) and which card details show, with category filters, search and one-tap promo-code copy.",
            "Redesigned the app's navigation: a header toggle and separate Saved and Profile screens became five swipeable tabs, with scroll-to-top on tab re-tap and a custom Lottie pull-to-refresh with haptics.",
            "Built the admin that drives both the app and the website: pages for tools, sections and categories, image uploads to Supabase Storage, app and web visibility switches, and a click and copy stats panel.",
            "Built the Next.js website on my own (all 17 commits): nine section layouts set from the admin, server-rendered category pages and search."
        ],
        color: "#1d4ed7",
        onColor: "light",
        shelf: { top: "#d5dffa", band: "#1d4ed7", line: 0.78, picture: "/projects/bricks-phones.webp" }, // line lowest: a strip of blue behind the foot of the phones
        tagline: "Daily AI news, and the tools to try next.",
        role: "Developer: AI tools, admin and website",
        org: "FewTone",
        period: "2026",
        platforms: ["iOS", "Android", "Web", "Admin"],
        overview: [
            "Bricks is an iOS and Android app for daily AI news and a directory of AI tools, with a companion website.",
            "I designed the AI tools part of its Supabase schema, built the app’s AI tools tab and its new navigation, built the admin that drives both the app and the website, and built the Next.js website on my own."
        ],
        metrics: [
            { value: "5", label: "swipeable tabs in the new navigation" },
            { value: "5", label: "layouts an admin can pick for each section" },
            { value: "9", label: "section layouts on the website" },
            { value: "17/17", label: "website commits written by me" }
        ],
        features: [
            { title: "A tools tab the admin can redesign", body: "The AI tools tab is server-driven: admins choose each section’s layout, one of five, and which details its cards show. It has category filters, search and one-tap promo-code copy." },
            { title: "Five swipeable tabs", body: "A header toggle and separate Saved and Profile screens became five swipeable tabs, with scroll-to-top on a second tap and a custom Lottie pull-to-refresh with haptics." },
            { title: "One admin for app and web", body: "Pages for tools, sections and categories, image uploads to Supabase Storage, switches for what shows in the app and on the web, and a panel of click and copy stats." },
            { title: "The website", body: "A Next.js site with nine section layouts set from the admin, server-rendered category pages and search." },
            { title: "The schema underneath", body: "Tools, sections and categories with mapping tables and RLS policies, plus a table that logs affiliate clicks and promo-code copies." }
        ],
        challenges: [
            {
                title: "Change the app. Skip the release.",
                problem: "Rearranging a tab in a store app usually means shipping a new release.",
                solution: "I built the tools tab as server-driven UI: the admin sets each section’s layout and card details, and the app draws what it’s told.",
                result: "The tools tab is rearranged from the admin, not from a release.",
                stat: { value: "5", label: "layouts to choose from" }
            }
        ],
        flows: [
            { title: "One admin, two places", steps: ["Admin", "Supabase", "iOS and Android app", "Website"] }
        ],
        stack: {
            frontend: ["Next.js", "React", "Vite", "Tailwind CSS", "TypeScript"],
            mobile: ["React Native", "Expo", "Lottie"],
            backend: ["Supabase (PostgreSQL, Storage)"],
            hosting: [],
            payments: [],
            services: []
        }
    },
    {
        id: "05",
        slug: "pvm-bca-college",
        title: "PVM BCA College",
        category: "College Website",
        group: "Education",
        type: "Freelance",
        image: "/pvm-bca-college.jpg",
        alt: "PVM BCA College website",
        link: "https://www.bcakeshod.com",
        description: "A full-stack college website built with React and Firebase, featuring a custom admin dashboard, dynamic content management, and a responsive UI.",
        techStack: ["React", "Firebase", "Tailwind CSS", "Framer Motion"],
        color: "#d9d9d9",
        onColor: "dark",
        tagline: "A college website, with its own admin.",
        role: "Freelance developer",
        org: "Freelance",
        platforms: ["Web", "Admin dashboard"],
        overview: [
            "A full-stack website for PVM BCA College, built with React and Firebase.",
            "Its content is managed from a custom admin dashboard, and the layout responds to phones, tablets and desktops."
        ],
        metrics: [],
        features: [
            { title: "Custom admin dashboard", body: "A dashboard built for this college’s site, not a generic CMS." },
            { title: "Content from the database", body: "Pages draw their content from Firebase, so it changes without touching the code." },
            { title: "Responsive, with motion", body: "Laid out for phones, tablets and desktops, with animation from Framer Motion." }
        ],
        challenges: [],
        flows: [
            { title: "Updating the site", steps: ["Admin dashboard", "Firebase", "Live website"] }
        ],
        stack: {
            frontend: ["React", "Tailwind CSS", "Framer Motion"],
            mobile: [],
            backend: ["Firebase"],
            hosting: [],
            payments: [],
            services: []
        }
    },
    {
        id: "06",
        slug: "vrundavan-computer-class",
        title: "Vrundavan Computer Class",
        category: "Coaching Website",
        group: "Education",
        type: "Freelance",
        image: "/vrundavan-computer-class.jpg",
        alt: "Vrundavan Computer Class website",
        link: "https://vckguj.com",
        description: "A dynamic coaching-class website built with React and Firebase, featuring a custom admin dashboard, structured course management, and a fully responsive custom UI.",
        techStack: ["React", "JavaScript", "Vite", "Tailwind CSS", "Firebase (Firestore, Storage)", "Vercel"],
        color: "#e9e9e9",
        onColor: "dark",
        tagline: "A coaching-class website, with its courses in one place.",
        role: "Freelance developer",
        org: "Freelance",
        platforms: ["Web", "Admin dashboard"],
        overview: [
            "A website for Vrundavan Computer Class, a coaching class, built with React and Firebase.",
            "Courses are managed from a custom admin dashboard, and the custom design is fully responsive."
        ],
        metrics: [],
        features: [
            { title: "Structured course management", body: "Courses are organised and edited from the admin dashboard, and stored in Firestore." },
            { title: "Custom admin dashboard", body: "Built for the class, with images kept in Firebase Storage." },
            { title: "Fully responsive", body: "A custom design for phones, tablets and desktops, deployed on Vercel." }
        ],
        challenges: [],
        flows: [
            { title: "Adding a course", steps: ["Admin dashboard", "Firestore and Storage", "Live website"] }
        ],
        stack: {
            frontend: ["React", "JavaScript", "Vite", "Tailwind CSS"],
            mobile: [],
            backend: ["Firebase (Firestore, Storage)"],
            hosting: ["Vercel"],
            payments: [],
            services: []
        }
    },
    {
        id: "07",
        slug: "karam-pet-strap-industries",
        title: "KARAM PET – Strap Industries",
        category: "Business Website",
        group: "Business",
        type: "Freelance",
        image: "/karam-pet-strap-industries.jpg",
        alt: "KARAM PET Strap Industries website",
        link: "https://karam-pet-strap-industries-1992.vercel.app/",
        description: "Developed a high-performance corporate website for a manufacturing company using Next.js (TypeScript), featuring a responsive design, structured product catalog, and SEO-optimized server-side rendering.",
        techStack: ["Next.js", "TypeScript", "Firebase (Auth, Storage)", "CSS Modules", "Vercel"],
        color: "#050505",
        onColor: "light",
        tagline: "A fast corporate website for a strap manufacturer.",
        role: "Freelance developer",
        org: "Freelance",
        platforms: ["Web"],
        overview: [
            "A corporate website for KARAM PET – Strap Industries, a manufacturing company, built in Next.js and TypeScript.",
            "It has a structured product catalog, a responsive design, and server-side rendering set up for search engines."
        ],
        metrics: [],
        features: [
            { title: "Structured product catalog", body: "The company’s products, organised in one consistent structure." },
            { title: "Rendered on the server", body: "Pages render on the server, so search engines read the full content." },
            { title: "Responsive design", body: "Built with CSS Modules for phones, tablets and desktops." }
        ],
        challenges: [],
        flows: [],
        stack: {
            frontend: ["Next.js", "TypeScript", "CSS Modules"],
            mobile: [],
            backend: ["Firebase (Auth, Storage)"],
            hosting: ["Vercel"],
            payments: [],
            services: []
        }
    }
];

export const featuredProjects = projects.filter((project) => project.featured);

export const projectTabs = ["All", "FewTone", "Freelance"];

// The layers of `stack`, in the order the pages list them.
export const stackLayers = [
    { key: "frontend", label: "Frontend" },
    { key: "mobile", label: "Mobile" },
    { key: "backend", label: "Backend and data" },
    { key: "hosting", label: "Hosting" },
    { key: "payments", label: "Payments" },
    { key: "services", label: "Other services" }
];

// The figures above are from the resume of this date.
export const figuresAsOf = "December 2026";

export const getProject = (slug) => projects.find((project) => project.slug === slug);

// The projects either side, wrapping round, for "next project" links.
export function getNeighbours(slug) {
    const index = projects.findIndex((project) => project.slug === slug);
    const count = projects.length;
    return {
        previous: projects[(index - 1 + count) % count],
        next: projects[(index + 1) % count]
    };
}

// The project's site without https:// and www., for link text: "anokhireet.in".
export const displayLink = (link) => link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Live link, unless the project hides it (Zoset isn't public yet).
export const liveLink = (project) => (project.link && !project.hideLink ? project.link : null);
