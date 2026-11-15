# Content editing

## Monthly homepage update

The homepage has one current update, not a growing post archive. It is stored in `src/content/homepage/current.md`. Keep the `title` as “Latest News”, change the `updated` date, and replace the Markdown paragraphs below the frontmatter with the new month’s update. The page renders that single file as the main homepage text. There is no second historical copy to maintain.

The administrator can edit the file in GitHub and commit directly to `main`. Each commit to the production branch starts a Vercel build, so the change becomes live after that build finishes. The optional Pages CMS configuration is not yet validated for the club account.

For a direct GitHub edit, open `src/content/homepage/current.md`, leave the `---` frontmatter structure intact, update the date, and replace the text underneath. Separate paragraphs with a blank line. Headings, links, and emphasis can use standard Markdown. See [the quick GitHub content guide](github-content-guide.md) for browser steps.

Newsletter entries use the `newsletters` collection. Each entry has a title, publication date, PDF attachment and optional description. When the browser CMS workflow is validated, add an entry, upload its PDF, enter the title and date, then save. The archive sorts entries newest first. Direct file maintenance uses PDFs under `public/documents/newsletters/` and metadata JSON under `src/content/newsletters/`.

## Browser CMS (optional)

`.pages.yml` is an initial Pages CMS configuration for the single current homepage update, newsletter metadata/PDF uploads, and selected editable pages. Pages CMS is a GitHub-connected editor; it does not edit this local folder by itself. Connect it to the maintainer-owned repository only after the configuration is validated and the club administrator has been invited to the repository.

If enabled, the administrator can sign in to Pages CMS, replace the current homepage text in its rich-text editor or add a newsletter entry, upload the PDF, enter its title/date, and save. The intended simple workflow is to commit changes directly to `main`, which triggers Vercel's production build. The hosted editor's save behavior and configuration still need to be verified before it is offered to the administrator; the browser-based GitHub guide is the current workflow.

The `.pages.yml` schema is an initial configuration and needs validation in the hosted editor. Current pages are still implemented in Astro components; conversion to editable file-backed page content is needed before enabling page edits there. Direct GitHub edits are the current workflow.
