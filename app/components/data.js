// Single source of truth for all portfolio content.
// Edit text here — the UI picks it up automatically.

export const site = {
    name: "Bheemudu Guguloth",
    shortName: "Bheema",
    initials: "BG",
    role: "Senior Software Developer",
    tagline: "MERN Stack · React Native · Next.js",
    location: "Hyderabad, India",
    timezone: "Asia/Kolkata",
    available: true,
    availabilityText: "Open to Frontend / MERN roles",
    url: "https://portfolio-bheema.vercel.app",
    resume: "https://drive.google.com/file/d/1rXk4hwM5mX_a3pwod-lY9l0LTtifovsq/view?usp=sharing",
    photo: "/images/picture1.png",
    photoAlt: "/images/bheema1.jpeg",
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
    greeting: "Hi, I'm Bheemudu",
    headline: ["I build fast, scalable", "products for web, mobile & TV."],
    summary:
        "Senior Software Developer with 3.5+ years shipping OTT platforms, real-estate CRMs and enterprise dashboards using React, Next.js, React Native, Node.js and MongoDB.",
};

export const stats = [
    { value: 3.5, decimals: 1, suffix: "+", label: "Years experience" },
    { value: 15, decimals: 0, suffix: "+", label: "Production projects" },
    { value: 4, decimals: 0, suffix: "", label: "Platforms: web, iOS, Android, TV" },
    { value: 3, decimals: 0, suffix: "", label: "Companies" },
];

export const about = {
    paragraphs: [
        "I'm a results-driven developer who loves turning complex business workflows into interfaces that feel simple. I've delivered OTT platforms with video playback, subscriptions and booking engines, real-estate portals, CRM/CMS systems and role-based enterprise dashboards.",
        "Today I lead frontend development at Real Beez Projects in Hyderabad. Before that I spent close to three years at Travelxp building their B2C website, CMS/CRM, Android TV app and React Native mobile app.",
    ],
    domains: ["OTT & Streaming", "Real Estate", "CRM / CMS", "HR & Payroll", "Sales Dashboards", "Job Boards", "Catering & Delivery"],
};

export const marquee = [
    "React", "Next.js", "React Native", "Node.js", "Express", "MongoDB", "Tailwind CSS",
    "Redux Toolkit", "Context API", "PostgreSQL", "Firebase", "Framer Motion", "REST APIs",
    "JWT", "Socket.io", "Git", "Figma", "JIRA", "Vercel",
];

export const competencies = [
    { icon: "Code", title: "Frontend Engineering", description: "React, Next.js (SSR/SSG), Tailwind CSS, Material UI: responsive, accessible, high-performance UIs." },
    { icon: "Server", title: "Backend & APIs", description: "Node.js, Express, RESTful APIs, JWT auth, MongoDB / Mongoose, role-based access." },
    { icon: "Smartphone", title: "Mobile & TV", description: "React Native for iOS, Android and Android TV, plus Flutter basics, all from one codebase." },
    { icon: "Database", title: "Data Modeling", description: "MongoDB, PostgreSQL (basic), Firebase: schema design, aggregation and query optimisation." },
    { icon: "Gauge", title: "Performance", description: "Code-splitting, memoisation, image optimisation and reusable component libraries." },
    { icon: "Workflow", title: "Delivery & Tooling", description: "Agile/Scrum, Git, Bitbucket, JIRA, Figma, Postman, CI/CD on Vercel, code reviews." },
];

export const stack = [
    { group: "Frontend", level: "Expert", items: ["React.js", "Next.js", "Tailwind CSS", "Redux", "Context API", "Material UI", "Bootstrap"] },
    { group: "Backend & DB", level: "Proficient", items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs", "JWT", "PostgreSQL"] },
    { group: "Mobile", level: "Proficient", items: ["React Native", "Android TV", "iOS", "Android", "Flutter (basic)"] },
    { group: "Tools", level: "Daily driver", items: ["Git", "GitHub", "Bitbucket", "JIRA", "Figma", "Postman", "Vercel"] },
];

export const experience = [
    {
        role: "Senior Software Developer",
        company: "Real Beez Projects Pvt Ltd",
        period: "Sep 2025 – Present",
        location: "Hyderabad",
        current: true,
        description:
            "Leading frontend development for real-estate CRM and dashboard products. Building scalable React / Next.js apps with role-based access, integrating REST APIs and optimising performance.",
        highlights: [
            "Built the Real Beez CRM end-to-end: frontend, backend, database and server",
            "Shipped Sales Beez with Google OAuth and a hierarchical product-approval flow",
            "Delivered a role-based HR portal (attendance, leave, AR, payroll)",
        ],
        tech: ["React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS", "Team Leadership"],
    },
    {
        role: "Front End Developer",
        company: "Travelxp India Pvt Ltd",
        period: "Aug 2022 – Mar 2025",
        location: "Mumbai",
        description:
            "Developed and optimised frontend solutions across CMS/CRM, the Travelxp B2C website, an Android TV app and a React Native mobile app for a global travel OTT platform.",
        highlights: [
            "Built video playback, subscription and booking-engine modules",
            "Created reusable component libraries that sped up delivery across teams",
            "Shipped cross-platform mobile and TV apps from a shared React Native codebase",
        ],
        tech: ["React", "Next.js", "React Native", "Node.js", "MongoDB", "Context API"],
    },
    {
        role: "Graduate Apprentice Trainee",
        company: "Power Grid Corporation of India",
        period: "2021 – 2022",
        location: "Hyderabad",
        description:
            "Contributed to operational projects and stakeholder meetings; gained foundations in substation construction, estimation and costing.",
        highlights: [],
        tech: ["Project Coordination", "Estimation", "Collaboration"],
    },
];

export const projects = [
    {
        title: "Real Beez – Real Estate CRM",
        category: "Full-stack · Enterprise",
        description:
            "Enterprise CRM for real-estate agents. I built the frontend, backend, database and server, including the complete CMS/CRM, the main website and part of the Flutter app.",
        tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind", "Flutter"],
        link: "https://deal-beez.com",
        github: "https://github.com/bheema-284/realbeez",
        image: "/images/realbeez.png",
        featured: true,
    },
    {
        title: "Sales Beez – Sales Platform",
        category: "Full-stack · Dashboard",
        description:
            "Sales-performance platform with Google + email auth, an e-commerce storefront and a hierarchical approval system: admins add products, super-admins approve them.",
        tech: ["Next.js", "Chart.js", "Node.js", "PostgreSQL", "Google OAuth"],
        link: "https://sales.real-beez.com/",
        github: "https://github.com/bheema-284/salesbeez",
        image: "/images/salesbeez.png",
        featured: true,
    },
    {
        title: "Caterly Dude – Catering & Delivery",
        category: "Multi-role platform",
        description:
            "Catering for weddings, birthdays and corporate events with role-based dashboards for customers, caterers, waiters and delivery partners, plus live order tracking and push notifications.",
        tech: ["Next.js", "Node.js", "MongoDB", "Socket.io", "Tailwind"],
        link: "https://caterly-brown.vercel.app/",
        github: "https://github.com/bheema-284/caterly",
        image: "/images/caterlydude.png",
    },
    {
        title: "HR Dashboard",
        category: "Admin · Manager · Employee",
        description:
            "Role-based HR portal: attendance, leave and attendance-regularisation requests with manager approvals, payroll, employee directory and performance reviews.",
        tech: ["React", "Redux Toolkit", "Node.js", "MongoDB", "Tailwind"],
        link: "https://employer.real-beez.com/",
        github: "https://github.com/bheema-284/realbeez",
        image: "/images/hr.png",
    },
    {
        title: "Alpha Realty – Refer & Earn",
        category: "Real estate · Referrals",
        description:
            "Referral platform where users discover premium properties and earn rewards by connecting friends and family with their dream homes.",
        tech: ["Next.js", "Tailwind CSS", "Context API", "MongoDB"],
        link: "https://alphareality-ten.vercel.app/",
        github: "https://github.com/bheema-284/alphareality",
        image: "/images/alpharealty.png",
    },
    {
        title: "Real Estate Job Portal",
        category: "Job board · Analytics",
        description:
            "Responsive job board for the real-estate industry with auth, dashboard, jobs, candidate profiles, analytics, tasks and settings.",
        tech: ["Next.js", "Tailwind CSS", "Context API", "MongoDB"],
        link: "https://realestatejobs-delta.vercel.app/",
        github: "https://github.com/bheema-284/realestatejobs",
        image: "/images/dashboard.jpg",
    },
];

export const education = [
    { degree: "Full-Stack Web Development", institution: "Masai School, Bangalore", period: "2021 – 2022", note: "MERN Stack certification" },
    { degree: "Finishing School Program", institution: "NAC, Hyderabad", period: "2019", note: "Engineering" },
    { degree: "B.Tech, Civil Engineering", institution: "BGTI, Hyderabad", period: "2013 – 2017", note: "First Class" },
];

export const awards = [
    "Recognised for best performance in React.js at Masai School",
    "Delivered 15+ production-grade projects for Travelxp and Real Beez",
    "Mentored junior developers and led code reviews",
];

export const contact = {
    title: "Let's build something great together.",
    description:
        "I'm actively looking for MERN / Frontend roles. Have an opening, a referral or a project in mind? My inbox is always open, and I reply within 24 hours.",
};
