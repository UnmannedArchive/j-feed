// Single source of truth for site content.
// Replace the TODOs with real values as they come in.

export const SITE = {
  name: "Joseph",
  fullName: "Joseph Solomon",
  tagline: "Developer and builder studying at USC.",
  // TODO: set to production domain once pointed
  url: "https://portfolio-joseph-solomon-projects.vercel.app",
  location: "Los Angeles, CA",
  // TODO: replace with real address
  email: "your@email.com",
  resumeHref: "/resume.pdf",
  availability: {
    label: "Open to Summer 2026 internships",
    active: true,
  },
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Work", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export type Project = {
  title: string;
  description: string;
  tags: string[];
  year: string;
  liveHref?: string;
  repoHref?: string;
  /** Relative path under /public, e.g. /projects/one.webp */
  image?: string;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    title: "Project One",
    description:
      "A full-stack web application with real-time data, authentication, and a clean UI. Shipped to hundreds of weekly users.",
    tags: ["Next.js", "TypeScript", "Tailwind", "PostgreSQL"],
    year: "2025",
    // TODO: add real links and a screenshot at /public/projects/one.webp
    liveHref: "#",
    repoHref: "#",
    featured: true,
  },
  {
    title: "Project Two",
    description:
      "A mobile-first tool to streamline workflows. Built during a 36-hour hackathon sprint and took 2nd place.",
    tags: ["React", "Node.js", "Firebase"],
    year: "2025",
    liveHref: "#",
    repoHref: "#",
  },
  {
    title: "Project Three",
    description:
      "An AI-powered app using LLMs to deliver intelligent insights. Exploration in agentic UX patterns.",
    tags: ["Python", "OpenAI", "FastAPI", "React"],
    year: "2024",
    liveHref: "#",
    repoHref: "#",
  },
];

export type Experience = {
  role: string;
  company: string;
  companyHref?: string;
  period: string;
  description: string;
};

export const EXPERIENCE: Experience[] = [
  {
    role: "Software Engineer Intern",
    company: "Company Name",
    period: "Summer 2025",
    description:
      "Worked on core product features, shipping code to thousands of users. Collaborated with cross-functional teams to improve platform reliability.",
    // TODO: companyHref
  },
  {
    role: "Member",
    company: "LavaLab",
    companyHref: "https://lavalab.co",
    period: "2024 — Present",
    description:
      "USC's premier product and startup incubator. Worked on interdisciplinary teams to ship products from ideation to launch.",
  },
];

export const SKILLS: { category: string; items: string[] }[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    category: "Frameworks",
    items: ["React", "Next.js", "Node.js", "FastAPI"],
  },
  {
    category: "Tools",
    items: ["Tailwind CSS", "PostgreSQL", "Firebase", "Git", "Vercel"],
  },
  {
    category: "Design",
    items: ["Figma", "Framer", "Prototyping"],
  },
];

export const NOW = [
  "Building side projects at the intersection of AI and everyday tools.",
  "Learning systems design and low-level performance.",
  "Reading: Designing Data-Intensive Applications.",
];

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail" | "twitter";
};

export const SOCIAL_LINKS: SocialLink[] = [
  // TODO: replace with real handles
  { label: "Email", href: "mailto:your@email.com", icon: "mail" },
  { label: "GitHub", href: "https://github.com/", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/", icon: "linkedin" },
];
