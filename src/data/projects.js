// Single source for every project shown on the site.
// `featured` projects appear in the home page "Selected Works" strip.

export const projects = [
    {
        id: "01",
        title: "Anokhi Reet",
        category: "Clothing Rental Marketplace",
        type: "FewTone",
        featured: true,
        image: "/projects/anokhi-reet.jpg",
        alt: "Anokhi Reet website on a laptop and phone",
        link: "https://anokhireet.in",
        description: "A marketplace for renting traditional outfits, with a web app, iOS and Android apps, an admin dashboard and a shop-owner portal. Primary developer (~2,950 of ~3,550 commits): built in-chat rental booking, the vendor marketplace and device analytics, co-built free booking trackers for mehndi, nail and makeup artists, and shipped 25 store releases.",
        techStack: ["Next.js", "TypeScript", "Capacitor", "Supabase", "Cloudflare Workers", "R2", "Firebase", "Razorpay"],
        apps: "Customer web app · iOS & Android apps · Admin dashboard · Shop-owner portal & mobile app",
        // Resume bullets, shown on the About page.
        highlights: [
            "Primary developer (~2,950 of ~3,550 commits) across all apps; shipped 25 App Store and Google Play releases.",
            "Built in-chat rental booking: offer, confirm, pickup, return and deposit, with Google Maps handover points.",
            "Built the vendor marketplace (~180 profiles), with cron jobs syncing Google ratings and Instagram reels.",
            "Migrated to Cloudflare Workers before Vercel's ISR write cap ran out, with a 5% → 50% → 100% canary rollout and zero 5xx errors.",
            "Built device and session tracking across web, iOS and Android (13K+ devices), with an admin analytics tab.",
            "Rewrote 210 RLS policies across 133 tables to check auth once per query, clearing 118 performance warnings."
        ]
    },
    {
        id: "02",
        title: "Zoset",
        category: "Resale Marketplace",
        type: "FewTone",
        featured: true,
        image: "/projects/zoset.jpg",
        alt: "Zoset logo with its four promises: curated listings, secure payments, tracked delivery, no hidden charges",
        hideLink: true,
        description: "A web and mobile marketplace for buying and selling pre-owned traditional outfits. Wrote 875 of 930 commits in a Turborepo monorepo: escrow-style orders with Razorpay, WhatsApp OTP login, realtime chat and pgvector search.",
        techStack: ["Next.js", "TypeScript", "Turborepo", "Capacitor", "Supabase", "pgvector", "Firebase", "Razorpay"],
        highlights: [
            "Wrote 875 of 930 commits in a Turborepo monorepo (2 Next.js apps, 4 shared packages) for web and mobile.",
            "Built an escrow-style order flow: Razorpay checkout, seller confirmation, shipping, delivery proof and payout.",
            "Built WhatsApp OTP login (Auth hook → Deno Edge Function → Meta API), realtime chat and pgvector search.",
            "Built view analytics: batched client events rolled up every minute by pg_cron using FOR UPDATE SKIP LOCKED."
        ]
    },
    {
        id: "03",
        title: "Explore AI Tools",
        category: "AI Tools Directory",
        type: "FewTone",
        featured: true,
        image: "/projects/explore-ai-tools.jpg",
        alt: "Explore AI Tools website on a laptop and phone",
        link: "https://www.exploreaitool.com",
        description: "A directory for finding and comparing AI tools by task, category and price. Sole developer: built the public site and a 27-page admin on Cloudflare Workers, and took it from first commit to production in one week.",
        techStack: ["Astro", "React", "TypeScript", "Cloudflare Workers", "D1", "Drizzle ORM", "Firebase Auth"],
        client: true,
        highlights: [
            "Sole developer of the public site and a 27-page admin on Cloudflare Workers and D1; first commit to production in one week, with scripted staging and production deploys and rollback.",
            "Designed an edge page cache (Worker memory + Cloudflare cache) that clears only the page groups whose data changed, so admin edits go live without a redeploy; added rate limiting and bot-filtered analytics."
        ]
    },
    {
        id: "04",
        title: "Bricks",
        category: "AI News App",
        type: "FewTone",
        featured: true,
        image: "/projects/bricks.jpg",
        alt: "Bricks website on a laptop and phone",
        link: "https://bricks.fewtone.com",
        description: "An iOS and Android app for daily AI news, with a directory of AI tools. Built the AI tools feature end to end (44 of 55 commits): the Supabase schema, the app's AI tools tab, the admin pages that run it, and the whole Next.js website.",
        techStack: ["React Native", "Expo", "TypeScript", "Supabase", "React", "Vite", "Next.js", "Tailwind CSS"],
        // Checked against the code diffs in ArpitGoriya/bricks-app, Bricks-admin-app and bricks_website.
        highlights: [
            "Designed the AI tools schema in Supabase: tools, sections and categories with mapping tables, RLS policies, and a table that logs affiliate clicks and promo-code copies.",
            "Built the app's AI tools tab as server-driven UI: admins choose each section's layout (one of five) and which card details show, with category filters, search and one-tap promo-code copy.",
            "Redesigned the app's navigation: a header toggle and separate Saved and Profile screens became five swipeable tabs, with scroll-to-top on tab re-tap and a custom Lottie pull-to-refresh with haptics.",
            "Built the admin that drives both the app and the website: pages for tools, sections and categories, image uploads to Supabase Storage, app and web visibility switches, and a click and copy stats panel.",
            "Built the Next.js website on my own (all 17 commits): nine section layouts set from the admin, server-rendered category pages and search."
        ]
    },
    {
        id: "05",
        title: "PVM BCA College",
        category: "College Website",
        type: "Freelance",
        image: "/pvm-bca-college.jpg",
        alt: "PVM BCA College website",
        link: "https://pvm-bca-college.vercel.app/",
        description: "A full-stack college website built with React and Firebase, featuring a custom admin dashboard, dynamic content management, and a responsive UI.",
        techStack: ["React", "Firebase", "Tailwind CSS", "Framer Motion"]
    },
    {
        id: "06",
        title: "Vrundavan Computer Class",
        category: "Coaching Website",
        type: "Freelance",
        image: "/vrundavan-computer-class.jpg",
        alt: "Vrundavan Computer Class website",
        link: "https://vrundavancomputerclass.vercel.app",
        description: "A dynamic coaching-class website built with React and Firebase, featuring a custom admin dashboard, structured course management, and a fully responsive custom UI.",
        techStack: ["React", "JavaScript", "Vite", "Tailwind CSS", "Firebase (Firestore, Storage)", "Vercel"]
    },
    {
        id: "07",
        title: "KARAM PET – Strap Industries",
        category: "Business Website",
        type: "Freelance",
        image: "/karam-pet-strap-industries.jpg",
        alt: "KARAM PET Strap Industries website",
        link: "https://karam-pet-strap-industries-1992.vercel.app/",
        description: "Developed a high-performance corporate website for a manufacturing company using Next.js (TypeScript), featuring a responsive design, structured product catalog, and SEO-optimized server-side rendering.",
        techStack: ["Next.js", "TypeScript", "Firebase (Auth, Storage)", "CSS Modules", "Vercel"]
    }
];

export const featuredProjects = projects.filter((project) => project.featured);

export const projectTabs = ["All", "FewTone", "Freelance"];
