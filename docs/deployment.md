# GitHub and Vercel deployment

The intended host for this Astro site is Vercel. The private GitHub repository is in the site maintainer's personal account; the club administrator should be invited as a collaborator. The current Ghost website and its DNS must remain in place until the club approves the migration and production cutover.

The website source and content are pushed to `main` in `kylehadland/yarra-valley-bonsai`. A separate Vercel project named `yarra-valley-bonsai` is connected to that repository with `main` as its production branch. Its initial deployment is at [yarra-valley-bonsai.vercel.app](https://yarra-valley-bonsai.vercel.app); no custom domain is attached. The first Git-triggered build and a pull request preview still need verification. The existing Vercel project serving `kylehadland.com.au`, Ghost, and DNS have not been changed.

## Repository and access

- The private repository `kylehadland/yarra-valley-bonsai` is created, and its initial site commit is on `main`.
- Protect `main` and add the club administrator using his own GitHub account; grant write access so he can create branches and pull requests.
- Protect `main` and require pull requests before merging. Review each proposed change before it reaches production.
- Confirm the intended commit author identity for future commits.
- Keep GitHub account recovery details and two-factor authentication enabled for both maintainers.

## Vercel project configuration

Import the GitHub repository into the maintainer's Vercel account and set:

| Setting | Value |
| --- | --- |
| Framework preset | Astro (auto-detected) |
| Root directory | Repository root |
| Build command | `npm run build` |
| Output directory | `dist` |
| Production branch | `main` |

Astro is configured as a static site. Its static output can be deployed without the Vercel adapter; the adapter is only needed if the site later uses server rendering or specific Vercel runtime features. No environment variables are currently required. Review Vercel plan limits and collaborator access in the account before enabling the integration.

With Git integration enabled, commits to `main` create production deployments, and pull requests can receive preview deployments. Use preview URLs to review site changes before merging.

## Launch sequence

1. Review the source, content, URLs, PDFs and outstanding migration checklist items.
2. The private GitHub repository and `main` branch are set up with the initial site commit.
3. The GitHub repository is connected to the separate `yarra-valley-bonsai` Vercel project, with `main` selected as production branch. Verify a Git-triggered build and confirm Astro settings (`npm run build`, output `dist`).
4. Invite the club administrator to GitHub, protect `main`, and test a pull request preview on mobile and desktop. Check navigation, migrated downloads, Google embeds, redirects, accessibility and approved content.
5. Validate the proposed Pages CMS configuration, if using a browser editor. Test homepage editing and PDF uploads with the intended administrator. Direct GitHub editing remains available for Markdown content.
6. Record the current authoritative DNS records and mail records with the domain registrar/DNS provider. Add the custom domain to the Bonsai Vercel project only after club approval; use the exact DNS records shown by Vercel.
7. After explicit club approval, change only the necessary website DNS records. Preserve email and unrelated records, verify the apex and `www` hostnames, HTTPS and key paths, and keep Ghost hosting active during the agreed rollback period.
8. Retire Ghost only after the club accepts the new site and the rollback period has ended.

Do not change nameservers as part of a routine web cutover. Keep DNS with its current provider unless a separate, approved migration is planned. Do not point the public domain at Vercel before approval.

## Rollback

Before cutover, save a copy of the current web DNS records and note their TTLs. If the new site fails after cutover:

1. Restore the prior web A, AAAA or CNAME records at the existing DNS provider, without changing MX, TXT or other mail records.
2. Confirm the Ghost site responds again at the public domain; allow for DNS caching and propagation.
3. Keep Ghost hosting running while Vercel is diagnosed. The Vercel deployment can remain available at its generated URL.
4. If a code change caused the problem, revert it through GitHub and review the resulting Vercel deployment.
5. Recheck the homepage, key links, downloads, embeds, HTTPS and both domain variants after recovery.

For this static site, a database or application server is not required. PDFs currently live in the repository; monitor repository growth if the document archive expands substantially.
