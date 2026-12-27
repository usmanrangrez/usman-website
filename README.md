# Usman Showkat Rangrez — Portfolio (`usmanrangrez.dev`)

Personal portfolio built with Next.js (App Router), React 19, TypeScript, and Tailwind CSS v4, featuring a `680px` dotted-rail editorial layout, `⌘K` command palette, radial theme toggle, cached circular GitHub contribution matrix, and a Gemini-powered **Ask AI About Me** assistant grounded on [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Local Development

```bash
npm install
cp .env.example .env.local   # add GEMINI_API_KEY for live Gemini 2.5 Flash replies
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tests & Build

```bash
npm test
npm run build
```

## Deploying to Vercel

1. Import this repository in Vercel (Next.js preset is auto-detected).
2. Add `GEMINI_API_KEY` under **Project Settings → Environment Variables**.
3. Attach `usmanrangrez.dev` under **Project Settings → Domains**.
