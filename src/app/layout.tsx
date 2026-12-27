import type { Metadata } from "next";
import "./globals.css";
import { PORTFOLIO } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${PORTFOLIO.person.shortName} — Full-Stack & AI Engineer`,
  description: PORTFOLIO.person.bioLead,
  icons: {
    icon: [
      { url: "/favicon.svg?v=3", type: "image/svg+xml" },
      { url: "/favicon.ico?v=3", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico?v=3",
  },
  openGraph: {
    title: `${PORTFOLIO.person.shortName} — Full-Stack & AI Engineer`,
    description: PORTFOLIO.person.bioLead,
    type: "website",
  },
};

const themeInitScript = `
(() => {
  try {
    const saved = localStorage.getItem("usman-theme-v2");
    const useDark = saved === "dark";
    document.documentElement.classList.toggle("dark", useDark);
  } catch {
    document.documentElement.classList.remove("dark");
  }
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg?v=3" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.ico?v=3" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Geist+Mono:wght@400;500;600&family=Geist:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-[var(--accent-soft)] selection:text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
