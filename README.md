# Yarra Valley Bonsai Society website prototype

Local Astro proof of concept for replacing the club’s Ghost website with a static site. The intended source host is GitHub and the intended deployment host is Vercel. The live site, DNS, hosting and production content have not been changed. See [the deployment guide](docs/deployment.md) before setting up accounts or launching.

## Requirements

- Node.js 20.3.0 or newer (Node 22 LTS recommended); npm is included with Node.
- macOS or Linux.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Astro, normally `http://localhost:4321`. Create a production build with `npm run build`; preview it with `npm run preview`.

Content is file-backed: the one current homepage update is in `src/content/homepage/current.md`; replace its Markdown body each month rather than adding a new dated story. Newsletter metadata is in `src/content/newsletters/`. Documents belong in the matching `public/documents/` folders. Missing source binaries and outstanding migration items are recorded in `docs/site-audit.md`.

The recovered 2026 club logo is at `public/images/yvbs-logo-2026.png`. The site uses the club’s Forest palette. The homepage has a full-width image from the club’s 2023 exhibition. The original Google Calendar and contact form embeds have been restored from the Ghost backup. The 27 linked newsletter PDFs and 55 linked Tree Profile PDFs from the backup are stored under `public/documents/` and listed from structured metadata.

To change the seasonal background image and colors, edit `src/config/seasonal-theme.ts`. Put the new image in `public/images/`, update its path and the color values in that file, then run `npm run build` before redeploying.
