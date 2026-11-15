# Instructions for AI agents

## Project

This repository contains the live Yarra Valley Bonsai Society website: a static Astro site in TypeScript, hosted on Vercel and sourced from GitHub. Keep it lightweight and portable. Do not add a database, application server, or Next.js.

The production Vercel project is connected to GitHub. Changes merged or pushed to its production branch can publish to the live site automatically. The user's preferred routine content workflow is for the club administrator to edit in GitHub and commit directly to `main`. GitHub branch protection or repository rules may block this; do not change those settings without an explicit request. For AI code or layout changes, use a review branch and pull request when practical. Do not push to the production branch, merge a pull request, change Vercel settings, alter DNS, or retire Ghost unless the user explicitly asks.

## Preserve club content and identity

- Use the recovered logo at `public/images/yvbs-logo-2026.png` and its derived browser icons. Do not redraw or replace the club logo.
- Preserve the restrained Forest palette and current responsive, accessible design unless the user requests a redesign.
- Do not invent club facts, dates, meeting details, historical material, PDFs, or external-link destinations. Flag factual changes for review.
- Exclude the unrelated promotional spam identified in `docs/site-audit.md`; do not restore it when editing event content.
- Preserve the existing Google Calendar and Google Form embeds unless asked to change them.
- The homepage has one replaceable monthly news item, not a blog archive. It is stored in `src/content/homepage/current.md`; preserve its YAML frontmatter and edit the Markdown body as requested.

## Content and assets

- Newsletters: metadata in `src/content/newsletters/`; PDFs in `public/documents/newsletters/`. Keep each metadata `file` path exactly matched to its PDF. Do not remove historical documents.
- Tree Profiles: records in `src/content/tree-profiles/`; PDFs in `public/documents/tree-profiles/`.
- Events: records in `src/content/events/`; photographs in `public/images/events/`.
- Membership and syllabus PDFs live in their corresponding subdirectories under `public/documents/`.
- The active seasonal homepage image and CSS colors are configured in `src/config/seasonal-theme.ts`.
- Do not change files under `backups/` unless explicitly asked. Treat backups as source material, not deployable content.

## Editing workflow

- For routine administrator homepage or newsletter updates, follow `docs/github-content-guide.md`; direct commits to `main` are intended and publish through Vercel. Keep changes limited to the relevant content files and assets.
- Treat `docs/site-audit.md`, `docs/migration-checklist.md`, `docs/content-editing.md`, and `docs/deployment.md` as project context. When these documents conflict with the user's latest explicit information, update the affected documentation as part of the requested work and state what changed.
- Pages CMS configuration in `.pages.yml` is not validated for the club's account. Do not describe it as ready or depend on it without testing and reporting that status.
- Do not stage, commit, push, merge, publish, or deploy on the AI agent's behalf unless the user explicitly requests that action. A push to the production branch triggers a live deployment.

## Local development and verification

```sh
npm install
npm run dev
npm run build
```

Use the project's existing Astro setup and dependencies. Run `npm run build` when implementation work needs build verification; report the actual result and any warnings. Do not add dependencies or tests unless they are needed for the requested change.
