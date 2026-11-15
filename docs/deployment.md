# GitHub and Vercel

## Current status

The site owner reports that the public site is live at [yarravalleybonsai.org.au](https://yarravalleybonsai.org.au). The private GitHub repository is [`kylehadland/yarra-valley-bonsai`](https://github.com/kylehadland/yarra-valley-bonsai), and the Vercel project `yarra-valley-bonsai` builds from its `main` branch. The owner reports that GitHub changes trigger Vercel builds. These notes record the owner's report; check the GitHub and Vercel dashboards before changing account, project, or domain settings.

## Publishing content changes

- Routine homepage news and newsletter updates are intended to be edited in GitHub and committed directly to `main` by the club administrator.
- Commits to `main` trigger a production build and can change the live site. See [the GitHub content guide](github-content-guide.md) for exact steps.
- Direct commits require repository write access and no applicable rule that requires pull requests or blocks that account from updating `main`. If GitHub does not offer a direct commit, a repository administrator must adjust the relevant branch protection rule or ruleset. Do not change those settings without the owner's request.
- Use a review branch and pull request for larger code or design changes when practical. Vercel may provide a preview deployment for pull requests if that feature is enabled.

## Vercel settings

The project is a static Astro site:

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Root directory | Repository root |
| Build command | `npm run build` |
| Output directory | `dist` |
| Production branch | `main` |

No database, application server, adapter, or environment variables are required for the current site. Do not change the Vercel project configuration unless the owner asks.

## Domain, DNS, and Ghost

The site is live, so changes to DNS, the Vercel domain assignment, or Ghost can affect production availability. Do not change DNS records, nameservers, Vercel domain settings, or Ghost hosting unless the owner explicitly asks. Before an approved infrastructure change, check the current Vercel and registrar state directly, preserve mail records, and record a rollback path.

## Recovery

If a production build or content update causes a problem:

1. Identify the commit and deployment in GitHub and Vercel.
2. Revert the offending commit through GitHub or restore the last known-good Vercel deployment, according to the owner's direction.
3. Confirm the homepage, navigation, downloads, Google Calendar, Contact form, HTTPS, and custom domain.
4. Keep any remaining Ghost service available until the owner confirms it is no longer needed.
