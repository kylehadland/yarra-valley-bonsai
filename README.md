# Yarra Valley Bonsai Society website

An Astro static website for the Yarra Valley Bonsai Society. Source and content are stored in the private GitHub repository [`kylehadland/yarra-valley-bonsai`](https://github.com/kylehadland/yarra-valley-bonsai), with Vercel connected to build and deploy updates from `main`. The public domain and existing Ghost site remain separate until the club approves a migration.

## Run locally

Requirements: Node.js 20.3 or newer (Node 22 LTS recommended) and npm. Works on Linux and macOS.

```sh
npm install
npm run dev
```

Open the local URL printed by Astro, normally `http://localhost:4321`. Run `npm run build` to check a production build locally and `npm run preview` to view that build.

## Content editing

- **Monthly homepage news:** replace the Markdown text in `src/content/homepage/current.md` and update its date. The page displays one current update; it does not create a news archive.
- **Newsletters:** add or edit metadata in `src/content/newsletters/` and put the corresponding PDF in `public/documents/newsletters/`. The archive is generated from these entries and sorted by publication date.
- **Other resources:** PDFs are kept in `public/documents/`; Tree Profile entries are in `src/content/tree-profiles/`.
- **Event galleries:** structured records are in `src/content/events/`, with photographs in `public/images/events/`.

See [content editing](docs/content-editing.md) for the current Markdown and Pages CMS workflows. Pages CMS is optional and still needs validation with the intended GitHub account.

## Project notes

- The recovered 2026 logo is `public/images/yvbs-logo-2026.png`. Browser icons are derived from its bonsai emblem in `public/favicon.png` and `public/favicon.ico`.
- The site uses the Forest color palette. The active homepage hero is the Japanese summer garden image.
- To update the seasonal image or colors, edit `src/config/seasonal-theme.ts`; keep the new image under `public/images/`.
- The restored Google Calendar and Contact Google Form embeds are on their respective pages.
- The archive contains 27 newsletter PDFs, 55 Tree Profile PDFs, two 2026 syllabuses, and the membership application from the supplied Ghost backup.
- The audit and remaining migration decisions are in [docs/site-audit.md](docs/site-audit.md) and [docs/migration-checklist.md](docs/migration-checklist.md).

## GitHub and Vercel

The Vercel project `yarra-valley-bonsai` is connected to the GitHub repository and uses `main` for production builds. Push reviewed changes through GitHub; Vercel handles the build. The current Vercel URL and remaining preview checks are recorded in [docs/deployment.md](docs/deployment.md). No custom domain is attached, and this project has not changed production DNS or the Ghost installation.

Vercel build settings for this static Astro project are `npm run build` with output directory `dist`. No database, application server, or environment variables are required.
