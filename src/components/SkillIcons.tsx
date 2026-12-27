import type { SkillIconKey } from "@/data/portfolio";

export function SkillLogo({ icon, className = "w-5 h-5" }: { icon: SkillIconKey; className?: string }) {
  switch (icon) {
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" />
          <path d="M6.5 11.2h5.2M9.1 11.2v6.6M17.7 12.6c-.4-.9-1.2-1.4-2.3-1.4-1.3 0-2.2.7-2.2 1.7 0 2.1 4.6 1.2 4.6 3.5 0 1.2-1 1.9-2.5 1.9-1.3 0-2.2-.5-2.7-1.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" />
          <path d="M11 11v5.1c0 1.3-.7 2-1.9 2-.9 0-1.5-.4-1.9-1.1M17.8 12.5c-.4-.8-1.1-1.3-2.1-1.3-1.2 0-2 .6-2 1.6 0 2 4.2 1.2 4.2 3.4 0 1.2-.9 1.9-2.4 1.9-1.2 0-2.1-.5-2.5-1.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 3c-3.3 0-3.1 1.4-3.1 1.4V7h3.2v.8H7.6S5 7.5 5 11.2s2.2 3.6 2.2 3.6h1.3v-1.8s-.1-2.2 2.2-2.2h3.7s2.1 0 2.1-2V5.3S16.8 3 12 3Z" fill="currentColor" fillOpacity="0.88" />
          <path d="M12 21c3.3 0 3.1-1.4 3.1-1.4V17h-3.2v-.8h4.5s2.6.3 2.6-3.4-2.2-3.6-2.2-3.6h-1.3V11s.1 2.2-2.2 2.2H9.6s-2.1 0-2.1 2v3.5S7.2 21 12 21Z" fill="currentColor" fillOpacity="0.45" />
          <circle cx="10.2" cy="5.5" r="0.9" fill="var(--surface)" />
          <circle cx="13.8" cy="18.5" r="0.9" fill="var(--surface)" />
        </svg>
      );
    case "cpp":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" />
          <path d="M11.6 9.3a3.2 3.2 0 1 0 0 5.4M14 12h2.4M15.2 10.8v2.4M17.3 12h2.2M18.4 10.9v2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <polygon points="12,2.2 20.5,7.1 20.5,16.9 12,21.8 3.5,16.9 3.5,7.1" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.6" />
          <path d="M9.5 15.2V8.8l5 6.4V8.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M3.5 15.5c.8-4.5 3.1-7 5.5-7s3.4 2.2 3.4 4.2H4.2c.4 2 2 3.2 4.2 3.2 1.3 0 2.3-.5 3.1-1.3M14.2 9.2l5.6 6.8M19.8 9.2l-5.6 6.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" />
          <path d="M13 5.8 7.8 13h4l-.8 5.2L16.2 11h-4l.8-5.2Z" fill="currentColor" />
        </svg>
      );
    case "graphql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <polygon points="12,3.5 19.4,7.8 19.4,16.2 12,20.5 4.6,16.2 4.6,7.8" stroke="currentColor" strokeWidth="1.3" />
          <polygon points="12,3.5 19.4,16.2 4.6,16.2" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="12" cy="3.5" r="1.6" fill="currentColor" />
          <circle cx="19.4" cy="7.8" r="1.6" fill="currentColor" />
          <circle cx="19.4" cy="16.2" r="1.6" fill="currentColor" />
          <circle cx="12" cy="20.5" r="1.6" fill="currentColor" />
          <circle cx="4.6" cy="16.2" r="1.6" fill="currentColor" />
          <circle cx="4.6" cy="7.8" r="1.6" fill="currentColor" />
        </svg>
      );
    case "rabbitmq":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M5 4h2.8v6h2.4V4H13v6h4.5A2.5 2.5 0 0 1 20 12.5v5A2.5 2.5 0 0 1 17.5 20H7.5A2.5 2.5 0 0 1 5 17.5V4Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="13.5" y="13.5" width="3" height="3" rx="0.8" fill="currentColor" />
        </svg>
      );
    case "langgraph":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="5.5" cy="12" r="2.3" fill="currentColor" />
          <circle cx="12.5" cy="6.5" r="2.3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12.5" cy="17.5" r="2.3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="19" cy="12" r="2.3" fill="currentColor" />
          <path d="M7.6 10.6 10.5 8M7.6 13.4 10.5 16M14.6 8l2.5 2.5M14.6 16l2.5-2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "langchain":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M9.5 14.5 6.8 17.2a3.2 3.2 0 0 1-4.5-4.5l2.7-2.7a3.2 3.2 0 0 1 4.5 0M14.5 9.5l2.7-2.7a3.2 3.2 0 0 1 4.5 4.5L19 14a3.2 3.2 0 0 1-4.5 0M8.8 15.2l6.4-6.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "rag":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="3.5" width="11" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7 8h5M7 11h5M7 14h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="16.8" cy="16.8" r="3.4" fill="var(--surface)" stroke="currentColor" strokeWidth="1.6" />
          <path d="M19.3 19.3 21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "evals":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 3 4.5 6.2v5.4c0 4.6 3.2 8.4 7.5 9.6 4.3-1.2 7.5-5 7.5-9.6V6.2L12 3Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="m9 12.2 2 2 4.2-4.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7" ry="2.8" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 6.2v11.6C5 19.3 8.1 20.6 12 20.6s7-1.3 7-2.8V6.2M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 3c3.5 3.6 5.2 6.8 5.2 10.2 0 3.2-2.1 5.6-5.2 6.8-3.1-1.2-5.2-3.6-5.2-6.8C6.8 9.8 8.5 6.6 12 3Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M12 7v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "redis":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <polygon points="12,3.5 20.5,7.5 12,11.5 3.5,7.5" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M3.5 12 12 16l8.5-4M3.5 16.5 12 20.5l8.5-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.35" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.35" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.35" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8.5 15.8V8.5l8.8 10.7M15.5 8.5v4.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "shadcn":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M18.5 5.5 5.5 18.5M19 12.5 12.5 19" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="9" width="2.8" height="2.6" rx="0.4" fill="currentColor" />
          <rect x="9.6" y="9" width="2.8" height="2.6" rx="0.4" fill="currentColor" />
          <rect x="13.2" y="9" width="2.8" height="2.6" rx="0.4" fill="currentColor" />
          <rect x="9.6" y="5.6" width="2.8" height="2.6" rx="0.4" fill="currentColor" />
          <path d="M3 13h14.5c1.5 0 2.5-.6 3.2-1.5.5 1.1.4 2.4-.3 3.4C19 17.5 15.7 19 11.2 19 6.3 19 3 16.5 3 13Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M7.5 13.5a3.5 3.5 0 0 1 .4-6.9A4.8 4.8 0 0 1 17 8a3.2 3.2 0 0 1 .5 6.3H7.5Z" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4.8 17.5c4.2 2.4 10.2 2.4 14.4 0M17.2 16.6l2.3.8-.8 2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "githubactions":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="10,8.2 16.5,12 10,15.8" fill="currentColor" />
        </svg>
      );
    case "linux":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="15" rx="2.8" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" />
          <path d="m7.5 9.5 3 2.5-3 2.5M12.5 14.5h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="7" cy="18" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="17" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7 8.2v7.6M9.2 6.8C13 7.5 14.8 9 15.6 10.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}
