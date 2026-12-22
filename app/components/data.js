// Single source of truth for all portfolio content.
// Edit text here — the UI picks it up automatically.
// Content synced with résumé (Dec 2026) and GitHub profile.

export const site = {
    name: "Bheema Guguloth",
    shortName: "Bheema",
    initials: "BG",
    role: "Senior Software Developer",
    tagline: "React & Full-Stack Development",
    location: "Hyderabad, Telangana",
    timezone: "Asia/Kolkata",
    available: true,
    availabilityText: "Open to React / Full-Stack roles",
    url: "https://portfolio-bheema.vercel.app",
    resume: "https://drive.google.com/file/d/1vmPK_sx6XhQ-xWwHD2ORurXD9zDNdHbK/view?usp=sharing",
    photo: "/images/profile.webp",
    photoAlt: "/images/bheema1.jpeg",
    experienceBadge: "4+",
    codeBadge: "React · Next · Node",
};

// Search-engine + link-preview text (used by app/layout.js and app/opengraph-image.js).
// After changing this, re-check shared links with LinkedIn Post Inspector / opengraph.xyz.
export const seo = {
    title: "Bheema Guguloth | Senior Full-Stack Developer (React, Next.js, Node.js)",
    description:
        "Senior Software Developer with 4+ years building full-stack web, mobile & desktop products. Solo builder of SalesBeez (10K+ downloads) and Vyma HRMS SaaS.",
    ogHeadline: "Senior Full-Stack Developer",
    ogTagline: "Built SalesBeez (10K+ downloads) & Vyma HRMS SaaS solo, end to end.",
    ogChips: ["React", "Next.js", "Node.js", "TypeScript"],
    keywords: [
        "Bheema Guguloth", "Bheema", "Bheema developer", "Full-stack developer", "Senior software developer",
        "React developer", "Next.js developer", "Node.js developer", "TypeScript",
        "React Native", "Capacitor", "Tauri", "SaaS developer", "Hyderabad",
    ],
};

export const social = {
    email: "bheemudug@gmail.com",
    phone: "+91 9000133416",
    linkedin: "https://www.linkedin.com/in/bheema-guguloth-290089202/",
    github: "https://github.com/bheema-284",
};

export const navLinks = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
];

export const hero = {
    greeting: "Hi, I'm Bheema",
    headline: ["I build full-stack products", "for web, mobile & TV."],
    summary:
        "Senior Software Developer with 4+ years building responsive web and mobile apps with React, Next.js, TypeScript and Node.js, from OTT platforms to real-estate CRMs and business platforms, shipped all the way to production.",
    // Small proof row under the hero buttons
    proof: [
        { value: "4+", label: "years shipping" },
        { value: "10K+", label: "app downloads" },
        { value: "2", label: "products built solo" },
    ],
};

export const stats = [
    { value: 4, decimals: 0, suffix: "+", label: "Years building software" },
    { value: 15, decimals: 0, suffix: "+", label: "Production projects" },
    { value: 78, decimals: 0, suffix: "", label: "Public GitHub repos" },
    { value: 3, decimals: 0, suffix: "", label: "Platforms: web, mobile, TV" },
];

export const about = {
    paragraphs: [
        "I'm a full-stack developer who enjoys turning complex business workflows into interfaces that feel simple. I've shipped OTT platforms, real-estate products, CRM/CMS systems, job portals and business applications: frontend, backend, database and deployment.",
        "At Bmax Projects in Hyderabad I single-handedly built SalesBeez, an e-commerce platform with 10K+ Android downloads, and Vyma HRMS, a multi-tenant, subscription-based HR SaaS with web, Android and Tauri desktop apps, from scratch: frontend, backend, database, mobile apps and VPS deployment. Before that I spent close to three years at Travelxp building web and Android TV experiences for a global travel OTT platform.",
    ],
    domains: ["OTT & Streaming", "Real Estate", "CRM / CMS", "Business Platforms", "Job Portals", "HR SaaS & Payroll", "Catering & Delivery"],
};

export const marquee = [
    "React", "Next.js", "TypeScript", "Node.js", "Express", "MySQL", "MongoDB", "PostgreSQL",
    "Capacitor", "Tauri", "React Native", "Tailwind CSS", "Redux Toolkit", "REST APIs", "JWT",
    "Hostinger VPS", "Nginx", "PM2", "Vercel", "Git", "Figma", "JIRA",
];

export const competencies = [
    { icon: "Code", title: "Frontend Engineering", description: "React, Next.js (SSR/SSG), TypeScript, Tailwind CSS, Material UI: reusable, responsive, high-performance UIs." },
    { icon: "Server", title: "Backend & APIs", description: "Node.js, Express, RESTful APIs and JWT authentication, wired end-to-end with frontend modules." },
    { icon: "Smartphone", title: "Mobile, Desktop & TV", description: "Capacitor mobile apps and Tauri desktop apps from a web codebase, plus React Native for Android, iOS and Android TV." },
    { icon: "Database", title: "Databases", description: "MySQL, MongoDB / Mongoose, PostgreSQL (basic) and Firebase: modelling, queries and integration." },
    { icon: "Cloud", title: "Deployment & DevOps", description: "Production deploys on Hostinger VPS with Nginx and PM2, plus Vercel; maintenance and releases." },
    { icon: "Gauge", title: "Performance & Quality", description: "Caching, code-splitting, cross-browser testing and Agile delivery with JIRA, Git and Figma." },
];

export const stack = [
    { group: "Frontend", level: "Expert", items: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "SCSS", "Material UI", "Bootstrap"] },
    { group: "Backend & Databases", level: "Proficient", items: ["Node.js", "Express.js", "REST APIs", "JWT", "MySQL", "MongoDB", "PostgreSQL", "Firebase"] },
    { group: "Mobile & State", level: "Proficient", items: ["Capacitor", "Tauri (desktop)", "React Native", "Android", "Redux Toolkit", "Context API"] },
    { group: "Deployment & Tools", level: "Daily driver", items: ["Hostinger VPS", "Nginx", "PM2", "Vercel", "Git", "Bitbucket", "JIRA", "Figma", "Postman"] },
];

export const experience = [
    {
        role: "Senior Software Developer",
        company: "Bmax Projects Pvt Ltd",
        period: "Sep 2025 – Present",
        location: "Hyderabad",
        current: true,
        description:
            "Single-handedly built SalesBeez (e-commerce) and Vyma HRMS from scratch: web, Android apps, backend, database and production infrastructure.",
        highlights: [
            "Shipped SalesBeez on web and Google Play: 10K+ downloads, 4.4★ rating",
            "Built Vyma HRMS, a multi-tenant, subscription-based HR SaaS with geofenced selfie attendance, leave approvals and automated payroll, on web, Android and a Tauri desktop app",
            "Building reusable, responsive frontend features in React and TypeScript",
            "Developing Node.js backend services and integrating them with a MySQL database",
            "Shipping the mobile app with Capacitor from the shared web codebase",
            "Managing production deployments and maintenance on a Hostinger VPS",
        ],
        tech: ["TypeScript", "React.js", "Node.js", "MySQL", "Capacitor", "Hostinger VPS"],
    },
    {
        role: "Front End Developer",
        company: "Travelxp India Pvt Ltd",
        period: "Aug 2022 – Mar 2025",
        location: "Mumbai",
        description:
            "Built interactive interfaces for the Travelxp web platform and Android TV app, a global travel OTT service.",
        highlights: [
            "Developed web and Android TV UIs with React, Next.js and React Native",
            "Improved performance with caching and code-splitting",
            "Built reusable UI components and resolved cross-browser issues",
            "Worked with backend teams in an Agile / JIRA workflow",
        ],
        tech: ["React.js", "Next.js", "React Native", "OTT", "JIRA"],
    },
    {
        role: "Graduate Apprentice Trainee",
        company: "Power Grid Corporation of India",
        period: "Feb 2018 – Feb 2019",
        location: "Hyderabad",
        description:
            "Supported operational projects and coordinated with departmental stakeholders; gained hands-on exposure to substation construction, estimation and costing.",
        highlights: [],
        tech: ["Stakeholder Coordination", "Estimation & Costing"],
    },
];

// Optional fields: leave `link` / `github` / `android` null and the button is hidden.
// `ios: "soon"` shows an "iOS coming soon" tag. `stats` shows small badges.
// Several repos are private, so their code links are hidden.
export const projects = [
    {
        title: "SalesBeez – E-commerce Platform",
        category: "Solo build · Web + Android",
        description:
            "Online shopping platform for groceries, daily essentials, electronics and more, with rewards, franchises and a dark-store ordering flow. I built it solo from scratch: frontend, backend, database, mobile app, deployment and ongoing maintenance.",
        tech: ["TypeScript", "React", "Node.js", "MySQL", "Capacitor", "Hostinger VPS"],
        stats: ["10K+ downloads", "4.4★ on Google Play"],
        link: "https://www.salesbeez.in/",
        android: "https://play.google.com/store/apps/details?id=com.salesbeez.app",
        ios: "soon",
        github: null,
        image: "/images/salesbeez.png",
    },
    {
        title: "Vyma HRMS – Multi-tenant SaaS",
        category: "Solo build · Web + Android + Desktop",
        description:
            "Subscription-based HRMS SaaS: any company can sign up, pick a plan and run its workforce with geofenced GPS clock-in, selfie verification, multi-tier leave approvals, automated payroll and payslips, and HR analytics. I built it solo end to end: frontend, backend, database, the Android app, a Tauri desktop app, and ongoing maintenance.",
        tech: ["React", "Node.js", "Multi-tenant SaaS", "Subscriptions", "Capacitor", "Tauri", "GPS Geofencing"],
        stats: ["Multi-tenant SaaS", "Web · Android · Desktop"],
        link: "https://employer.salesbeez.in/",
        android: "https://play.google.com/store/apps/details?id=com.vyma.hrms",
        ios: "soon",
        github: null,
        image: "/images/vyma-hrms.png",
    },
    {
        title: "Real Beez – Real Estate CRM",
        category: "Full-stack · Enterprise",
        description:
            "CRM supporting real-estate workflows, including the CMS/CRM, the main website and a Flutter mobile app. I built the frontend, backend, database and server.",
        tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind", "Flutter"],
        link: "https://deal-beez.com",
        github: "https://github.com/bheema-284/realbeez-backend",
        image: "/images/realbeez.png",
    },
    {
        title: "Alpha Realty – Refer & Earn",
        category: "Real estate · Referrals",
        description:
            "Referral platform where users discover premium properties and earn rewards by connecting friends and family with their dream homes.",
        tech: ["Next.js", "Tailwind CSS", "Context API", "MongoDB"],
        link: "https://alphareality-ten.vercel.app/",
        github: null,
        image: "/images/alpharealty.png",
    },
    {
        title: "Caterly Dude – Catering & Delivery",
        category: "Multi-role platform",
        description:
            "Catering for weddings, birthdays and corporate events with role-based dashboards for customers, caterers, waiters and delivery partners, plus order tracking and push notifications.",
        tech: ["Next.js", "Node.js", "MongoDB", "Socket.io", "Tailwind"],
        link: "https://caterly-brown.vercel.app/",
        github: null,
        image: "/images/caterlydude.png",
    },
    {
        title: "Real Estate Job Portal",
        category: "Job board · Analytics",
        description:
            "Job portal for the real-estate domain with auth, dashboard, jobs, candidate profiles, analytics, tasks and settings.",
        tech: ["Next.js", "Tailwind CSS", "Context API", "MongoDB"],
        link: null, // previous deployment (realestatejobs-delta.vercel.app) no longer exists
        github: null,
        image: "/images/dashboard.jpg",
    },
];

export const education = [
    { degree: "Full-Stack Development (MERN)", institution: "Masai School, Bangalore", period: "2021 – 2022", note: "MERN Stack certification" },
    { degree: "Finishing School Program", institution: "NAC, Hyderabad", period: "2019", note: "Engineer" },
    { degree: "B.E., Civil Engineering", institution: "BGTI, Hyderabad", period: "2013 – 2017", note: "First Class" },
];

export const awards = [
    "Recognised for best performance in React.js at Masai School",
    "Delivered 15+ production-grade projects across Travelxp and the Beez product suite",
    "Mentored junior developers and led code reviews",
];

export const contact = {
    title: "Let's build something great together.",
    description:
        "I'm open to React / Full-Stack roles. Have an opening, a referral or a project in mind? My inbox is always open, and I reply within 24 hours.",
};
