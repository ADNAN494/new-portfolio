// ──────────────────────────────────────────────
// Edit everything about yourself in this one file.
// ──────────────────────────────────────────────

export const profile = {
  name: "Arsalan Ahmed",
  role: "MERN Stack Developer",
  years: "3+",
  location: "Islamabad, Pakistan",
  email: "hello@arsalan.dev",
  tagline:
    "I design and ship full-stack products with MongoDB, Express, React and Node — fast APIs, clean interfaces, and code your next developer will thank you for.",
  resumeUrl: "#",
  socials: [
    { label: "GitHub", href: "https://github.com/yourname" },
    { label: "LinkedIn", href: "https://linkedin.com/in/yourname" },
    { label: "Twitter / X", href: "https://x.com/yourname" },
  ],
};

export const stats = [
  { value: "3+", label: "Years experience" },
  { value: "24", label: "Projects shipped" },
  { value: "12", label: "Happy clients" },
  { value: "99.9%", label: "Uptime maintained" },
];

export const marquee = [
  "MongoDB", "Express.js", "React", "Node.js", "Next.js", "TypeScript",
  "Redux Toolkit", "Tailwind CSS", "REST APIs", "GraphQL", "Docker",
  "AWS", "Socket.io", "Jest", "CI/CD", "Mongoose",
];

export const pillars = [
  {
    letter: "M",
    name: "MongoDB",
    blurb: "Schema design, aggregation pipelines, indexing strategies and Atlas deployments.",
    items: ["Mongoose ODM", "Aggregation", "Indexing & perf", "Atlas / Replica sets"],
  },
  {
    letter: "E",
    name: "Express",
    blurb: "REST APIs hardened with auth, validation, rate limiting and clean middleware layers.",
    items: ["JWT / OAuth", "Middleware design", "Validation (Zod/Joi)", "Error handling"],
  },
  {
    letter: "R",
    name: "React",
    blurb: "Component systems, state management and pixel-level UI with smooth motion.",
    items: ["Next.js / SSR", "Redux / Zustand", "Framer Motion", "Tailwind CSS"],
  },
  {
    letter: "N",
    name: "Node.js",
    blurb: "Event-driven services, realtime features, queues, testing and deployment.",
    items: ["Socket.io", "BullMQ / Redis", "Jest / Supertest", "Docker & CI/CD"],
  },
];

export const experience = [
  {
    period: "2025 — Present",
    role: "MERN Stack Developer",
    company: "TechNova Solutions",
    points: [
      "Lead full-stack development on a SaaS dashboard serving 40k+ monthly users.",
      "Cut API response times by 60% with aggregation pipelines and Redis caching.",
      "Mentor two junior developers and own the code-review process.",
    ],
    tags: ["Next.js", "Node", "MongoDB", "Redis", "AWS"],
  },
  {
    period: "2024 — 2025",
    role: "Full-Stack Developer",
    company: "PixelCraft Studio",
    points: [
      "Built and shipped 8 client products end-to-end, from Figma to production.",
      "Introduced a shared component library that cut UI build time by ~40%.",
      "Added realtime order tracking with Socket.io for an e-commerce client.",
    ],
    tags: ["React", "Express", "Socket.io", "Tailwind"],
  },
  {
    period: "2023 — 2024",
    role: "Junior MERN Developer",
    company: "DevSpark Agency",
    points: [
      "Developed REST APIs and React features across 5 client projects.",
      "Wrote integration tests that raised coverage from 20% to 75%.",
      "Migrated a legacy jQuery app to React, halving page-load time.",
    ],
    tags: ["React", "Node", "MongoDB", "Jest"],
  },
];

export const projects = [
  {
    title: "Cartly — E-commerce Platform",
    description:
      "Multi-vendor storefront with realtime inventory, Stripe payments and an admin analytics dashboard. Handles 10k+ daily sessions.",
    tags: ["Next.js", "Express", "MongoDB", "Stripe", "Redis"],
    accent: "#E89B5A",
    href: "#",
    repo: "#",
    art: "cart",
  },
  {
    title: "Synq — Team Chat & Boards",
    description:
      "Slack-style realtime chat with kanban boards, presence indicators and file sharing, built on Socket.io rooms.",
    tags: ["React", "Socket.io", "Node", "MongoDB"],
    accent: "#6FE3C1",
    href: "#",
    repo: "#",
    art: "chat",
  },
  {
    title: "Trackfolio — Finance Tracker",
    description:
      "Personal finance app with budget goals, recurring transactions and charts powered by Mongo aggregation pipelines.",
    tags: ["MERN", "Recharts", "JWT", "Docker"],
    accent: "#9D8CFF",
    href: "#",
    repo: "#",
    art: "chart",
  },
  {
    title: "DevBoard — Job Board API",
    description:
      "Public REST + GraphQL API for developer jobs with rate limiting, full-text search and a documented OpenAPI spec.",
    tags: ["Node", "GraphQL", "MongoDB Atlas", "CI/CD"],
    accent: "#F2C14E",
    href: "#",
    repo: "#",
    art: "api",
  },
];
