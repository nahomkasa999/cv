import type { ResumeData } from "@/lib/types";

export const RESUME_DATA: ResumeData = {
  name: "Nahom Kasa",
  initials: "NK",
  location: "Addis Ababa, Ethiopia, EAT",
  locationLink: "https://www.google.com/maps/place/Addis+Ababa",
  about: "Full Stack Developer & UI/UX Designer building AI-integrated applications.",
  summary:
    "Full Stack Developer with experience building SaaS platforms, AI-powered tools, and enterprise applications. Passionate about creating products that solve real problems and delivering clean, maintainable code.",
  avatarUrl: "/myimage.jpeg",
  personalWebsiteUrl: "https://nahoms-cv.vercel.app",
  contact: {
    email: "nahomkasa345@gmail.com",
    tel: "+251929333563",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/nahomkasa999",
        icon: "github",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/nahom-kasa-84bb84325/",
        icon: "linkedin",
      },
      {
        name: "X",
        url: "https://x.com/NahomKasa",
        icon: "x",
      },
    ],
  },
  education: [
    {
      school: "Addis Ababa University (AAU)",
      degree: "B.Sc. in Civil Engineering",
      start: "2024",
      end: "2028",
    },
  ],
  work: [
    {
      company: "Xerolas",
      link: "https://xerolas.com",
      badges: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Hono", "AI"],
      title: "Founder & Full Stack Developer",
      start: "Jan 2026",
      end: null,
      description:
        "Built the entire product from start to finish — a two-sided marketplace for Ethiopian university students to buy and sell past exam papers.",
      highlights: [
        "Identified the problem: students waste hours searching Telegram groups for exam papers",
        "Designed and built the full platform: authentication, file upload, payment integration, search, and dashboard",
        "Architected with Next.js 16, Hono API, Prisma ORM, and Cloudflare R2 for storage",
        "Grew the platform to 70 active users and revenue is now being generated",
      ],
    },
    {
      company: "Digital Merkato",
      link: "https://digitalmerkato.com.et/",
      badges: ["React", "TypeScript", "Tailwind CSS", "ERP", "Financial Systems"],
      title: "Frontend Developer",
      start: "Jun 2026",
      end: null,
      description:
        "Built 2 ERP modules for their internal system — Financial Management and Fiscal Year/Period Management.",
      highlights: [
        "Problem: They needed an ERP system to manage their growing business operations",
        "Solution: Built Financial Management module (fixed assets, variable costs, depreciation tracking)",
        "Implemented Fiscal Year and Period Management for accurate financial reporting",
        "Collaborated with backend team to ensure data integrity across modules",
      ],
    },
    {
      company: "Future Interns",
      link: "#",
      badges: ["UI/UX Research", "Figma", "User Testing"],
      title: "UI/UX Researcher",
      start: "Mar 2026",
      end: "Apr 2026",
      description:
        "Conducted UI/UX research and completed tasks related to user interface design and UX research.",
      highlights: [
        "Performed user research and usability testing",
        "Created wireframes and prototypes in Figma",
        "Analyzed user feedback to improve design decisions",
      ],
    },
    {
      company: "AY Automate",
      link: "#",
      badges: ["Next.js", "Hono.js", "TypeScript", "Turborepo", "Tailwind CSS"],
      title: "Full-stack Developer",
      start: "Aug 2025",
      end: "Nov 2025",
      description:
        "Client needed a website to find customers — I built the entire product as their product engineer.",
      highlights: [
        "Problem: AY Automate needed a professional website to attract clients for their AI automation agency",
        "Solution: Built their complete agency website from scratch as their product engineer",
        "Implemented AI Story Studio SaaS platform with Gemini AI for content generation",
        "Integrated Stripe for payments and Supabase for authentication",
        "Built automated PDF generation engine for story export",
      ],
    },
  ],
  skills: [
    {
      category: "Frontend",
      items: [
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js 16",
        "Tailwind CSS",
        "Shadcn UI",
        "Framer Motion",
        "TanStack Query",
        "Zustand",
      ],
    },
    {
      category: "Backend",
      items: [
        "Node.js",
        "Hono.js",
        "Prisma ORM",
        "REST API",
        "Python",
        "Better Auth",
        "Clerk",
      ],
    },
    {
      category: "Databases & Storage",
      items: [
        "SQL (PostgreSQL, MySQL)",
        "NoSQL (MongoDB)",
        "Supabase",
        "Pinecone",
        "Redis",
      ],
    },
    {
      category: "DevOps & Tools",
      items: ["Docker", "Vercel", "Turborepo", "Git/GitHub", "Stripe", "Chapa"],
    },
    {
      category: "AI & Automation",
      items: ["AI/LLMs", "Gemini API", "n8n", "MCP"],
    },
    {
      category: "Design",
      items: ["Figma"],
    },
  ],
  projects: [
    {
      title: "Contract Engineering Assistant",
      techStack: [
        "Next.js 16",
        "TypeScript",
        "Hono",
        "Neon Postgres",
        "pgvector",
        "Gemini",
        "Trigger.dev",
      ],
      description:
        "AI assistant for contract engineers on large construction projects — turns hours of digging through hundred-page contracts and months of letters into a cited reply draft. It can process large documents: contracts of hundreds of pages, split by phase and lot. Generic AI hallucinates clause numbers and invents citations, which is dangerous when a letter is a legal position, so every draft is grounded in retrieved evidence only. Ingestion uses the PDF text layer where present and OCR otherwise, with per-page confidence — low-confidence pages are flagged for human review, never silently passed through — then clause-aware chunking by Clause/Article/Section with page numbers preserved. Retrieval narrows by contract and lot first, then exact reference, exact clause, thread history, keyword overlap, and pgvector similarity, so a draft can only cite its own contract. Every draft passes a citation gate: any unresolved citation blocks it as needs-review, never ready. Evaluated on a golden set of real letters (20+ cases, ≥90% required-source recall target). Built price-sensitive, with monthly pilot budgets for OCR and embedding tokens that stop jobs instead of overspending. Live on Vercel.",
      link: {
        label: "contract-engineering.vercel.app",
        href: "https://contract-engineering.vercel.app",
      },
    },
    {
      title: "EthioERP",
      techStack: ["Next.js 16", "Hono", "Better Auth", "Prisma", "TanStack Query", "Zustand"],
      description:
        "Multi-tenant ERP system — solved the problem of managing Ethiopian businesses with dual calendar support (Ethiopian & Gregorian), inventory, and HR.",
      link: {
        label: "erp-rho-nine.vercel.app",
        href: "https://erp-rho-nine.vercel.app",
      },
    },
    {
      title: "Nazarians Worship Ministry",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      description:
        "Church website — solved the problem of managing worship ministry events, sermon archives, and community engagement in one place.",
      link: {
        label: "nazarians-worship-ministry.vercel.app",
        href: "https://nazarians-worship-ministry.vercel.app",
      },
    },
    {
      title: "Sena",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      description:
        "Student Learning Management Platform built to help my younger brother with his studies — manage courses, assignments, and academic progress.",
      link: {
        label: "sena-rosy.vercel.app",
        href: "https://sena-rosy.vercel.app",
      },
    },
    {
      title: "Prekly",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
      description:
        "Web application project — built with a team to solve specific user needs using modern web technologies.",
      link: {
        label: "github.com",
        href: "https://github.com/nahomkasa999",
      },
    },
    {
      title: "Technical Blog",
      techStack: ["GitBook", "Technical Writing"],
      description:
        "Technical blog posts — sharing knowledge about software development, AI trends, and engineering insights to help other developers.",
      link: {
        label: "naz.gitbook.io",
        href: "https://naz.gitbook.io",
      },
    },
  ],
} as const;
