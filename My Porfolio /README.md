# Harshita Mittal

A single-page portfolio. Next.js, TypeScript, and Tailwind, exported as a static site and hosted for free on GitHub Pages.

Fonts are Fraunces and IBM Plex Sans. Both are open source and self-hosted at build time by `next/font`, so the live site does not call a paid font service.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Local development does not use a base path. The GitHub Pages build sets `GITHUB_PAGES=true`, which prefixes assets with `/portfolio`.

## Build

```bash
npm run build
```

The static files are written to `out/`.

## Deploy on GitHub Pages

The live site is the `gh-pages` branch, served for free by GitHub Pages. Build with the Pages base path, then publish the `out/` folder as the root of `gh-pages`. `public/.nojekyll` is copied into that folder so GitHub does not skip the `_next` assets.

```bash
GITHUB_PAGES=true npm run build
```

Live site: https://harshita03052001.github.io/portfolio/

All editable copy lives in [`src/content.ts`](src/content.ts).

## Still open

- PsychoLogs URL for “The Psychology Behind the Chilling Case of Jeffrey Dahmer” (2023). The title is plain text until a link is added in `src/content.ts`.
- PsychoLogs URL for “Understanding ADHD in Women: Symptoms and Recognition” (2023). Same treatment.
