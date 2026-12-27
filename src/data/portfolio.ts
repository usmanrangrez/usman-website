export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  year: string;
  role: string;
  stack: string[];
  githubUrl?: string;
  demoUrl?: string;
  badgeLabel?: string;
  previewType: "devguard" | "parkandcharge" | "stockflow" | "k8s";
  summary: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  context: string;
  location: string;
  period: string;
  stack: string[];
  bullets: string[];
}

export type SkillIconKey =
  | "typescript"
  | "javascript"
  | "python"
  | "cpp"
  | "nodejs"
  | "express"
  | "fastapi"
  | "graphql"
  | "rabbitmq"
  | "langgraph"
  | "langchain"
  | "rag"
  | "evals"
  | "postgresql"
  | "mongodb"
  | "redis"
  | "react"
  | "nextjs"
  | "shadcn"
  | "docker"
  | "aws"
  | "githubactions"
  | "linux"
  | "git";

export interface SkillItem {
  name: string;
  icon: SkillIconKey;
  category: "Languages" | "Backend" | "AI" | "Databases" | "Frontend" | "Cloud";
  accent: string;
}

export interface SocialItem {
  label: string;
  handle: string;
  href: string;
  icon: "github" | "linkedin" | "book" | "award" | "cpu";
}

export interface HighlightPillar {
  id: string;
  eyebrow: string;
  title: string;
  detail: string;
  tags: string[];
}

export const PORTFOLIO = {
  person: {
    name: "Usman Showkat Rangrez",
    shortName: "Usman Rangrez",
    firstName: "Usman",
    monogram: "U",
    avatarSrc: "/avatar.jpg",
    titles: [
      "Full-Stack & AI Engineer",
      "Fintech, Cloud & Applied AI",
      "Backend & Microservices Builder",
    ],
    location: "Dortmund, Germany",
    availability: "M.Sc. Digital Transformation (CS) · FH Dortmund · Available as Werkstudent",
    statusLabel: "OPEN FOR WERKSTUDENT",
    email: "usmaanrangrez@gmail.com",
    phone: "+49 15213911329",
    website: "https://usmanrangrez.dev",
    githubUsername: "usmanrangrez",
    githubUrl: "https://github.com/usmanrangrez",
    linkedinUrl: "https://linkedin.com/in/usmanrangrez",
    ieeePaperUrl: "https://ieeexplore.ieee.org/document/10581124",
    bioLead:
      "Software engineer in Dortmund merging fintech backends, cloud systems, and applied AI into resilient full-stack software.",
    bioDetail:
      "Previously engineered lending microservices and zero-downtime database migrations at New Street Technologies. Currently pursuing my M.Sc. in Digital Transformation (Computer Science) at FH Dortmund, exploring how AI and cloud architecture modernize financial and enterprise systems.",
    languages: [
      { name: "English", level: "C1" },
      { name: "German", level: "A2 certified · B1 in progress" },
    ],
  },

  socials: [
    {
      label: "GitHub",
      handle: "@usmanrangrez",
      href: "https://github.com/usmanrangrez",
      icon: "github",
    },
    {
      label: "LinkedIn",
      handle: "/in/usmanrangrez",
      href: "https://linkedin.com/in/usmanrangrez",
      icon: "linkedin",
    },
    {
      label: "AI Engineering Notes",
      handle: "30-chapter handbook",
      href: "https://usmanrangrez.github.io/ai-engineering-notes/",
      icon: "book",
    },
    {
      label: "IEEE Xplore Paper",
      handle: "AI Cyber-Defense · 2024",
      href: "https://ieeexplore.ieee.org/document/10581124",
      icon: "award",
    },
    {
      label: "Runtime Internals",
      handle: "Interactive visual guide · JS, Node, Python, Java & Go",
      href: "https://usmanrangrez.github.io/runtime-internals",
      icon: "cpu",
    },
  ] as SocialItem[],

  projects: [
    {
      id: "devguard",
      name: "DevGuard",
      tagline: "AI pull request security & company-policy auditor",
      year: "2026",
      role: "Creator · Full-Stack & Agentic AI",
      stack: ["Python", "LangGraph", "RAG", "FastAPI", "React", "Pydantic"],
      githubUrl: "https://github.com/usmanrangrez/DevGuard",
      demoUrl: "https://dev-guard-ecru.vercel.app",
      previewType: "devguard",
      summary:
        "Autonomous PR review workbench running parallel OWASP security and policy RAG audits with SSE streaming, page-level PDF citations, and human-in-the-loop approval.",
      highlights: [
        "Executes parallel security_audit and policy_rag_audit LangGraph nodes with SSE live progress streaming and SQLite checkpointing.",
        "Prevents hallucinations by citing exact file, page, and rule IDs from uploaded policy PDFs and validating every LLM output with Pydantic schemas.",
        "Pauses at a LangGraph interrupt() gate so engineers can approve, edit, or reject findings in a React 19 interface before publishing.",
      ],
    },
    {
      id: "parkandcharge",
      name: "ParkandCharge",
      tagline: "Resilient EV-charging microservices with Eureka & Circuit Breaker",
      year: "2026",
      role: "Microservices & Full-Stack · FH Dortmund",
      stack: ["Node.js", "Express", "Eureka", "Circuit Breaker", "PostgreSQL", "React"],
      githubUrl: "https://github.com/usmanrangrez/ParkandCharge",
      previewType: "parkandcharge",
      summary:
        "Smart-city EV charging platform built with 5 Node.js/Express microservices, Spring Cloud Netflix Eureka service discovery, centralized config, and Opossum circuit breakers.",
      highlights: [
        "Implemented Spring Cloud Netflix Eureka service discovery and a centralized Config Service coordinating 5 domain services (user, station, booking, session, offer).",
        "Wrapped inter-service HTTP calls with Opossum Circuit Breaker timeouts, thresholds, and fallback logic to prevent cascading failures.",
        "Built schema-per-service PostgreSQL persistence (Sequelize), JWT/RBAC auth, Docker Compose orchestration, and a React + Leaflet map UI.",
      ],
    },
    {
      id: "stockflow",
      name: "StockFlow",
      tagline: "Full-stack inventory, RBAC & Redis-backed stock backend",
      year: "2025",
      role: "Backend & Full-Stack Engineer",
      stack: ["Node.js", "Express 5", "PostgreSQL", "Redis", "JWT", "PDFKit"],
      githubUrl: "https://github.com/usmanrangrez/StockFlow/tree/develop",
      previewType: "stockflow",
      summary:
        "Operational inventory management system handling multi-role RBAC (Admin/Salesman/Viewer), warehouses, SKU/carton tracking, stock & payment ledgers, and PDF reports.",
      highlights: [
        "Built a modular Express 5 + PostgreSQL API with Redis caching, Joi validation, Helmet security headers, and rate limiting.",
        "Modeled relational company, dealer, warehouse, product-variant, and payment transaction workflows.",
        "Added automated PDFKit reporting and structured Winston/Morgan observability.",
      ],
    },
    {
      id: "k8s-autoscaling",
      name: "K8s Autoscaling",
      tagline: "Auto-scaling FastAPI + OpenCV service benchmarked with Locust",
      year: "2025",
      role: "University Lab · FH Dortmund",
      stack: ["Python", "FastAPI", "OpenCV", "Docker", "HPA", "Locust"],
      badgeLabel: "FH Lab",
      previewType: "k8s",
      summary:
        "FH Dortmund cloud lab deploying an OpenCV ArUco marker detection FastAPI service behind NGINX Ingress with Horizontal Pod Autoscaler (2→10 pods).",
      highlights: [
        "Configured CPU/memory resource limits, NGINX Ingress routing, and Horizontal Pod Autoscaler scaling between 2 and 10 pods.",
        "Ran Locust load benchmarks comparing dynamic autoscaling against fixed replicas — achieving noticeably faster responses and fewer errors under traffic bursts.",
      ],
    },
  ] as ProjectItem[],

  experience: [
    {
      id: "nst-dev",
      company: "New Street Technologies",
      role: "Software Developer",
      context: "Fintech lending platform",
      location: "Bengaluru, India",
      period: "12/2024 – 05/2025",
      stack: ["Node.js", "Express.js", "Python", "FastAPI", "PostgreSQL", "RabbitMQ", "AWS"],
      bullets: [
        "Built the RabbitMQ messaging layer powering the transition from a monolith to microservices and owned the loan lifecycle services.",
        "Led the MongoDB → PostgreSQL migration from research and prototype to production: redesigned documents into relational schemas, wrote batch pipelines, and cut over with zero downtime.",
        "Built an on-the-fly national ID (Aadhaar) masking service using worker threads without ever storing raw documents on disk, and migrated legacy file storage to AWS S3 / MinIO.",
        "Encrypted personal data at rest with pgcrypto to satisfy banking regulations and resolved critical ISO 27001 security audit findings.",
      ],
    },
    {
      id: "nst-intern",
      company: "New Street Technologies",
      role: "Software Developer Intern",
      context: "Fintech lending platform",
      location: "Bengaluru, India",
      period: "02/2024 – 11/2024",
      stack: ["Node.js", "Python", "React", "Material UI", "MongoDB", "PostgreSQL"],
      bullets: [
        "Built the credit-check microservice storing each partner bank's credit rules in PostgreSQL, evaluating applicants and routing eligible customers to loan approval.",
        "Built the e-signature backend core and webhook processing pipeline in Python.",
        "Rebuilt report generation: large MongoDB aggregation pipelines stream chunked PDF, CSV, and JSON exports straight to the React dashboard for much faster response times.",
        "Automated daily disbursement reports via cron jobs delivered to finance officers by email and partner-bank SMS gateways; wrote tests, structured logging, and resolved live production issues.",
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      school: "FH Dortmund (University of Applied Sciences)",
      degree: "M.Sc. Digital Transformation (Computer Science)",
      period: "09/2025 – present",
      meta: "Grade 1.8 · Dortmund, Germany",
    },
    {
      school: "SRM Institute of Science and Technology",
      degree: "B.Tech. Computer Science",
      period: "09/2020 – 05/2024",
      meta: "Grade 1.4 (German scale) · Chennai, India",
    },
  ],

  awards: [
    {
      title: "Runner-up, JPMorgan Chase Hackathon",
      meta: "Engineering & Rapid Prototyping",
    },
    {
      title: "Published IEEE Xplore Paper (ISCS 2024)",
      meta: "Cyber-Attack Defense System Enhanced by Artificial Intelligence",
      href: "https://ieeexplore.ieee.org/document/10581124",
    },
  ],

  highlights: [
    {
      id: "migrations",
      eyebrow: "FINTECH & CLOUD",
      title: "Zero-Downtime DB & Microservices",
      detail:
        "Moved live lending workloads from MongoDB to PostgreSQL with zero downtime, engineered RabbitMQ microservice messaging, and shipped containerized cloud services on AWS.",
      tags: ["PostgreSQL", "RabbitMQ", "AWS"],
    },
    {
      id: "security",
      eyebrow: "BANKING SECURITY",
      title: "ISO 27001 & Stateless PII Masking",
      detail:
        "Built worker-thread Aadhaar masking that never writes raw IDs to disk, encrypted sensitive fields at rest with pgcrypto, and fixed critical security audit findings.",
      tags: ["pgcrypto", "AWS S3", "ISO 27001"],
    },
    {
      id: "ai-systems",
      eyebrow: "PRODUCTION AI",
      title: "Anti-Hallucination & LLM Evals",
      detail:
        "Controls LLM hallucinations with page-cited RAG, strict Pydantic output schemas, LLM evals to verify accuracy, and human-in-the-loop approval before anything ships.",
      tags: ["LLM Evals", "RAG", "LangGraph", "Pydantic"],
    },
  ] as HighlightPillar[],

  skills: [
    { name: "TypeScript", icon: "typescript", category: "Languages", accent: "#3178c6" },
    { name: "JavaScript", icon: "javascript", category: "Languages", accent: "#f7df1e" },
    { name: "Python", icon: "python", category: "Languages", accent: "#3776ab" },
    { name: "C++", icon: "cpp", category: "Languages", accent: "#659ad2" },
    { name: "Node.js", icon: "nodejs", category: "Backend", accent: "#5fa04e" },
    { name: "Express.js", icon: "express", category: "Backend", accent: "#d4cfc7" },
    { name: "FastAPI", icon: "fastapi", category: "Backend", accent: "#009688" },
    { name: "GraphQL", icon: "graphql", category: "Backend", accent: "#e10098" },
    { name: "RabbitMQ", icon: "rabbitmq", category: "Backend", accent: "#ff6600" },
    { name: "LangGraph", icon: "langgraph", category: "AI", accent: "#a855f7" },
    { name: "LangChain", icon: "langchain", category: "AI", accent: "#34d399" },
    { name: "RAG & MCP", icon: "rag", category: "AI", accent: "#c084fc" },
    { name: "LLM Evals", icon: "evals", category: "AI", accent: "#f472b6" },
    { name: "PostgreSQL", icon: "postgresql", category: "Databases", accent: "#4169e1" },
    { name: "MongoDB", icon: "mongodb", category: "Databases", accent: "#47a248" },
    { name: "Redis", icon: "redis", category: "Databases", accent: "#dc382d" },
    { name: "React", icon: "react", category: "Frontend", accent: "#61dafb" },
    { name: "Next.js", icon: "nextjs", category: "Frontend", accent: "#f4efe8" },
    { name: "shadcn/ui", icon: "shadcn", category: "Frontend", accent: "#d9b88c" },
    { name: "Docker", icon: "docker", category: "Cloud", accent: "#2496ed" },
    { name: "AWS (EC2/S3)", icon: "aws", category: "Cloud", accent: "#ff9900" },
    { name: "GitHub Actions", icon: "githubactions", category: "Cloud", accent: "#2088ff" },
    { name: "Linux", icon: "linux", category: "Cloud", accent: "#f59e0b" },
    { name: "Git", icon: "git", category: "Cloud", accent: "#f05032" },
  ] as SkillItem[],

  aiPresets: [
    "Give me a 30-second recruiter summary of Usman",
    "How does DevGuard prevent AI hallucinations?",
    "Tell me about ParkandCharge & fintech microservices",
    "Is he available for a Werkstudent role in Germany?",
  ],

  quote: {
    text: "Where finance, cloud, and applied AI meet — reliability is the feature.",
    attribution: "Engineering Note · Dortmund",
  },
} as const;

export type PortfolioData = typeof PORTFOLIO;
