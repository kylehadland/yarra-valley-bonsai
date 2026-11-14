# Yarra Valley Bonsai Society — source site audit

Audit performed 11 November 2026 using the publicly accessible pages at [yarravalleybonsai.org.au](https://yarravalleybonsai.org.au) and the supplied Ghost backup. The backup contains local copies of the linked PDFs and the integration markup.

## Site map

| Page | Purpose and content |
|---|---|
| `/` | Latest news, meeting/workshop information, visitor welcome, value statement, venue and email |
| `/about/` | Club background, meeting and workshop schedule, membership contact and postal address |
| `/calendar/` | Two 2026 syllabus PDFs and embedded Google Calendar |
| `/tag/events/` | Two historical event galleries: YVBS Show 2023 and Tony Bebb Workshops, April 2023 |
| `/membership/` | Fees, renewal/payment instructions, application PDF |
| `/newsletters/` | 27 quarterly/bimonthly newsletter PDFs, Jan 2022–Q3 2026 |
| `/tree-profiles/` | Library of 55 tree profile PDFs and description of local growing information |
| `/links/` | Four external bonsai-related links and one Facebook search reference |
| `/contact-us/` | Club email, embedded Google Form |

## Content and facts captured

- Club caters for beginners through advanced practitioners in Melbourne’s far east.
- Monthly meetings: second Tuesday, 7:30 pm, Chirnside Park Community Hub, 33 Kimberley Drive, Chirnside Park; source gives Melway reference 37 F3.
- Workshops: last Saturday, 1–4 pm at that venue, December excepted.
- Email: `yarravalleybonsai@gmail.com`.
- Membership source rates: $10 joining fee; $30 single; $40 household; renewals 1 July; source states half annual fee for new members joining after 1 January.
- Source membership postal address: PO Box 345, Mt Evelyn 3796.
- Source links also mention direct deposit and publish bank details. Those sensitive payment instructions should be verified with the club before migration.
- Homepage source text includes 2026 meeting notes, a November meeting topic (Azaleas), a November 29 workshop, an exhibition recap, and the club value statement. This text is now the initial content of one replaceable monthly Markdown file; verify the dates before any later publication.

## Documents

### Newsletters (27 linked PDFs)

Q3 2026; Q2 2026; Q1 2026; Nov/Dec 2025; Sep/Oct 2025; Jul/Aug 2025; May/Jun 2025; Mar/Apr 2025; Jan/Feb 2025; Nov/Dec 2024; Sep/Oct 2024; Jul/Aug 2024; May/Jun 2024; Mar/Apr 2024; Jan/Feb 2024; Nov/Dec 2023; Sep/Oct 2023; Jul/Aug 2023; May/Jun 2023; Mar/Apr 2023; Jan/Feb 2023; Nov/Dec 2022; Sep/Oct 2022; Jul/Aug 2022; May/Jun 2022; Mar/Apr 2022; Jan/Feb 2022.

### Other PDFs

- 2026 Syllabus Sheet 1 R2 — 92 KB; crawler extracted the 2026 monthly topics.
- 2026 Syllabus Part 2 R1 — 97 KB.
- YVBS Membership Application, Feb 2019 — 840 KB.
- 55 Tree Profile PDFs, matching the linked titles from the live Tree Profiles page. They are stored in `public/documents/tree-profiles/` and listed from `src/content/tree-profiles/`.

The live archive links 27 newsletter entries; each linked PDF was copied to `public/documents/newsletters/` and given a title/date record in `src/content/newsletters/`. This preserves the PDF content and descriptive titles. The local paths differ from Ghost URLs; add URL redirects during a production migration if existing external PDF links must continue working.

## Images and identity assets

- The backup contains eight Tony Bebb workshop photographs and nine YVBS Show photographs. All 17 are installed under `public/images/events/` and displayed on `/events/`.
- The backup includes the new logo and show images; the 2026 logo and two exhibition images are in `public/images/`.
- Ghost settings point to `/content/images/2026/10/YVBS-Logo-01---Final-2026.png`. This new logo was recovered from the backup and installed in the prototype as `public/images/yvbs-logo-2026.png`.
- Ghost’s saved accent colour is `#5f9148`; the prototype uses the Forest palette based on that club green.

## Integrations

- Calendar page embeds `https://calendar.google.com/calendar/embed?src=9tispsn954ts6vq96f6128ln3g%40group.calendar.google.com&ctz=Australia%2FSydney`.
- Contact page embeds `https://docs.google.com/forms/d/e/1FAIpQLSflt5Q9DW1PxpaKvY071dWJn5D6TCYveNh2k2fO15GhQrVzVg/viewform?embedded=true`.
- Both original iframe URLs have been restored on their respective local pages.

## Suspicious content and migration issues

- The Tony Bebb Workshops April 2023 post includes unrelated football-shirt promotional copy and a link to `camisetatienda.com` after its bonsai heading and images.
- The YVBS Show 2023 post includes unrelated football-shirt shopping copy and a link to the same domain after its images.
- These are likely injected spam. Excluded from the prototype. Review the Ghost installation/content history and inspect other historical posts before migration.
- Homepage wording “seventeen years old” is stale/time-dependent; confirm founding year and preferred wording.
- There is a source typo (“dispaly”) and awkward punctuation/spacing. This prototype makes minor editorial cleanup; factual changes are called out here.
- Membership prices, half-year policy, application form, address and payment method require confirmation. Do not republish public bank account details without club review.
- Check external links and Facebook reference before migration.
- Page link says “Contact Us” in menu, while URL is `/contact-us/`; the prototype uses `/contact/`. Add redirects if URLs are retained during deployment.
- Newsletter source listing says Q3 2026 despite audit date 9 Nov 2026; verify the publication status of latest edition and avoid future-dated or unreleased items.

## Missing assets requiring manual recovery

All document links inventoried for the newsletters, Tree Profiles, current syllabuses and membership application, plus the two event galleries, have been recovered from the supplied backup. Other Ghost theme images have not been migrated. No replacement images or documents were fabricated. See `docs/migration-checklist.md` for remaining migration work.
