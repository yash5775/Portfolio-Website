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
        techStack: ["Next.js", "TypeScript", "Capacitor", "Supabase", "Cloudflare Workers", "Razorpay"]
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
        techStack: ["Next.js", "TypeScript", "Turborepo", "Capacitor", "Supabase", "pgvector"]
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
        techStack: ["Astro", "TypeScript", "Cloudflare Workers", "D1", "Drizzle"]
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
        description: "An iOS and Android app that delivers daily AI news and insights. Built the AI tools feature across the Expo app, the Vite admin and the Supabase schema, and built the Next.js website on my own.",
        techStack: ["Expo", "React Native", "Vite", "Supabase", "Next.js"]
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
