# Updating the website through GitHub

This guide is for the club administrator. You can make these changes in a web browser; you do not need a terminal or Git commands.

The site is built from the private repository [`kylehadland/yarra-valley-bonsai`](https://github.com/kylehadland/yarra-valley-bonsai). Ask Kyle to invite you with write access if you cannot open it. The `main` branch is connected to Vercel, so a commit to `main` automatically starts a build for the live site.

## Replace the homepage news

The homepage has one current news item. Each month, replace it; the old text is not kept as a blog archive.

1. Sign in to GitHub and open the repository.
2. Open `src/content/homepage/current.md`.
3. Use the pencil **Edit this file** button.
4. Keep the first block at the top in place. Change only the date after `updated:` and the news below the second `---`:

   ```yaml
   ---
   title: Latest News
   updated: YYYY-MM-DD
   ---
   ```

   Replace `YYYY-MM-DD` with the publication date in that format. Keep the title and both lines of three dashes unchanged. Replace all the existing news below the second `---` with the new update.

5. Write ordinary paragraphs with a blank line between them. You can use `**bold text**` for emphasis and `[email us](mailto:yarravalleybonsai@gmail.com)` for a link. Avoid pasting formatted text directly from Word; paste as plain text, then add simple Markdown emphasis if needed.
6. Click **Commit changes**. Choose **Commit directly to the `main` branch** and enter a short message such as `Update December homepage news`.
7. Click **Commit changes** again to publish the update. Vercel will build the site automatically; allow a few minutes, then refresh the homepage to see the change.

Before submitting, check meeting dates, times, venue, and names carefully. Ask Kyle to review any change to club facts, fees, contact details, or policy.

## Add a quarterly newsletter PDF

Add the PDF first and then its listing record. The record makes the PDF appear in the website’s automatically sorted newsletter archive. Each commit to `main` starts a Vercel build.

1. Open `public/documents/newsletters/` and choose **Add file → Upload files**. Upload the PDF. Give it a clear filename, for example `YVBS Newsletter Q4 2026.pdf`, and note the exact spelling and capitalization.
2. Choose **Commit directly to the `main` branch** and commit the PDF with a message such as `Add Q4 2026 newsletter PDF`.
3. Open `src/content/newsletters/` and choose **Add file → Create new file**. Use a simple lowercase filename ending in `.json`, for example `yvbs-newsletter-fourth-quarter-2026.json`.
4. Paste this template, replacing the example title, date, and PDF filename with the details of the uploaded newsletter:

   ```json
   {
     "title": "YVBS Newsletter — Fourth Quarter 2026",
     "date": "2026-12-31",
     "file": "/documents/newsletters/YVBS Newsletter Q4 2026.pdf"
   }
   ```

   Use the actual publication date as `YYYY-MM-DD`. The `file` value must exactly match the PDF path and filename. Keep the quotation marks, commas, braces, and leading `/documents/newsletters/` path.

5. Choose **Commit directly to the `main` branch** and commit the JSON file with a message such as `List Q4 2026 newsletter`.
6. Vercel rebuilds the site, and the newsletter appears in the archive after the build finishes.

Do not replace or delete older newsletter PDFs. Upload the PDF before adding its JSON record so the archive never points to a file that has not been uploaded. If the Vercel build fails or you are unsure about the title, date, or filename, ask Kyle to review it before making more changes.

## What not to edit

For routine updates, edit only the homepage Markdown file or the newsletter PDF and matching JSON record described above. Do not edit files ending in `.astro` or change other members’ files.

If GitHub does not offer **Commit directly to the `main` branch**, a branch rule is preventing direct updates. Write access alone does not override that rule. Ask Kyle to check the repository’s branch protection or ruleset settings; GitHub lets administrators require pull requests before changes can reach a protected branch. This guide uses GitHub’s built-in editor and uploader; the optional Pages CMS configuration has not been validated for the club account.
