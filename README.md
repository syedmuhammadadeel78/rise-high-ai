# Rise High AI

A premium, one-page website for an AI automation studio. The site explains business
outcomes clearly, presents local MDX case studies, and helps visitors book a consultation.

## What is included

- Next.js 14 App Router with strict TypeScript
- Responsive Tailwind CSS design system
- Lightweight procedural React Three Fiber hero
- GSAP and Framer Motion interactions with reduced-motion support
- Local MDX project content parsed with Gray Matter
- Project modals with workflows, benefits, galleries, and media placeholders
- Local RISE AI assistant with predefined answers (no API or backend)
- Metadata, Open Graph, JSON-LD, robots, and sitemap
- Static export for GitHub Pages or standard shared hosting

## Installation

Install Node.js 20 or newer, then run:

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
```

The production build is exported to the `out/` directory.

Sora and Manrope are self-hosted from `app/fonts/`, so production builds do not depend
on Google Fonts being available.

## Editing content

General contact links and the website URL are in `data/site.ts`. Solution cards are in
`data/solutions.ts`. Founder biography, experience, skills, technology, and portrait path
are in `data/about.ts`. The local assistant responses are in `data/assistant.ts`.

Replace these starter values before publishing:

- Website URL
- Email address
- LinkedIn page
- Google Form link

## Adding a project

1. Duplicate a file in `content/projects/`.
2. Give it a unique filename and `slug`.
3. Update every frontmatter field.
4. Add the referenced images and video under `public/`.
5. Run `npm run build` to validate the content.

Each project supports:

```yaml
title:
subtitle:
order:
slug:
description:
cover:
video:
images:
tech:
github:
demo:
year:
problem:
solution:
workflow:
benefits:
```

The text below the frontmatter is available for future long-form project content.

## Replacing images

Add optimized WebP, AVIF, PNG, JPG, or SVG files to `public/images/`. Update the paths in
the relevant project MDX file. Keep project covers at least 1600 px wide and use descriptive
alternative text when adding new image components.

## Replacing videos

Add compressed MP4 files to `public/videos/` and update the `video` field in the relevant
project. Keep videos short, muted where appropriate, and ideally below 8 MB. The current
interface uses lightweight poster placeholders until real client footage is available.

## Deploying to GitHub

Create an empty GitHub repository, then connect and push this local repository:

```bash
git remote add origin https://github.com/YOUR-USERNAME/rise-high-ai.git
git branch -M main
git push -u origin main
```

For GitHub Pages, deploy the generated `out/` directory with a Pages workflow. If the
repository is served from a subpath, set `basePath` and `assetPrefix` in `next.config.mjs`.

## Deploying to Hostinger

1. Run `npm run build`.
2. Open Hostinger File Manager for the target domain.
3. Upload the **contents** of `out/` into `public_html/`.
4. Confirm `index.html` is directly inside `public_html/`.
5. Enable HTTPS and clear the Hostinger cache.

No Node.js server, database, or environment variables are required for the static site.

## Architecture

```text
app/                 Page, metadata, robots, sitemap
components/layout/   Navigation and footer
components/sections/ One-page business sections
components/three/    Procedural AI network
components/ui/       Reusable visual primitives
content/projects/    Editable MDX case studies
data/                Site, solution, and assistant content
lib/                 Local project loader
public/images/       Website and project imagery
public/videos/       Project video files
types/               Shared TypeScript types
```

## License

Private commercial project. All rights reserved.
