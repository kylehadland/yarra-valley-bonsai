# Yarra Valley Bonsai Society website

An Astro static website for the Yarra Valley Bonsai Society. Source and content are stored in the private GitHub repository [`kylehadland/yarra-valley-bonsai`](https://github.com/kylehadland/yarra-valley-bonsai), with Vercel connected to build and deploy updates from `main`. The site owner reports the public site is live at [yarravalleybonsai.org.au](https://yarravalleybonsai.org.au).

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

See the [quick GitHub content guide](docs/github-content-guide.md) for browser-based homepage and newsletter updates. The more detailed [content editing notes](docs/content-editing.md) also describe the current Markdown and Pages CMS workflows. Pages CMS remains optional and needs validation with the intended GitHub account.

AI coding agents should read [AGENTS.md](AGENTS.md) before changing the site.

## Project notes

- The recovered 2026 logo is `public/images/yvbs-logo-2026.png`. Browser icons are derived from its bonsai emblem in `public/favicon.png` and `public/favicon.ico`.
- The site uses the Forest color palette. The active homepage hero is the Japanese summer garden image.
- To update the seasonal image or colors, edit `src/config/seasonal-theme.ts`; keep the new image under `public/images/`.
- The restored Google Calendar and Contact Google Form embeds are on their respective pages.
- The archive contains 27 newsletter PDFs, 55 Tree Profile PDFs, two 2026 syllabuses, and the membership application from the supplied Ghost backup.
- The audit and remaining migration decisions are in [docs/site-audit.md](docs/site-audit.md) and [docs/migration-checklist.md](docs/migration-checklist.md).

## GitHub and Vercel

The Vercel project `yarra-valley-bonsai` is connected to the GitHub repository and uses `main` for production builds. Routine homepage and newsletter updates can be committed directly to `main` in GitHub; each commit starts a live Vercel build. See [the deployment notes](docs/deployment.md) for branch access and launch status.

Vercel build settings for this static Astro project are `npm run build` with output directory `dist`. No database, application server, or environment variables are required.
