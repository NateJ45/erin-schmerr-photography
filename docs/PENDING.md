# PENDING.md - open loops in this repo

Created 2026-08-28 (PORTS.md card 15). This is a **registry, not a narrative**: every
entry is a live open loop with its blocker, and it is edited in the same commit as the
thing it tracks. When an item closes, delete it and note the closure in
`docs/agent/changelog.md`, which is the prose ledger.

Read this early in a session. The point is that a new session inherits the queue instead
of rediscovering it.

Related registries: `PORTS.md` (what is shared with the rest of the site family, plus the
applied-to matrix and `npm run sync-check`), `docs/agent/changelog.md` (what happened, in
sequence).

---

## Waiting on a human

- **Guides: what is left after the rewrite (2026-12-19).** Tours: none yet of a story, the covers or Live preview. The Report has no guide while it is switched off. Pictures: the guides have words only, since the bench has sample photographs and none of hers may go in the repo. Not checked signed in: the steps past `Publish`, `Invite someone`, `Earlier versions` and the phone install. `Change the hours for a day` in Quick update still changes nothing a visitor sees.
- **New pages can hold four kinds of section only (found 2026-12-19).** Kind words, a single quote, the magazines and a signed note (`SITE_GENERAL_TYPES`). There is no plain text or text-and-photo section to offer. The templates follow that list now (`src/lib/authoring.test.ts`); whether to offer more is a design decision.
- **The "How the website works" document in Sanity is the starter's (found 2026-12-19).** Its row is out of the Studio menu; the live `studioGuide` document still opens with "Welcome to Studio Starter" and can be reached from `All content`, Start Here. Rewrite it or retire it.
- **The Studio interface: three things the shared code has no slot for (2026-12-19).** A second extra column in a table (Stories wants Photos and Published in), free card widths on Home, and "Post a photo" into `story.photos` (the kit writes `_type: "image"`, the list holds `photo`). Each needs a starter change first; nothing is broken without them. `docs/agent/studio-design.md`, "What came out differently".
- **One booking label: the data write, and her OK on the wording (2026-12-06).** The code says "Book a consultation" everywhere; the labels typed in the Studio ("Book a session" in the footer menu, "Ask about this session" and "Reserve a consultation" on Sessions, the About button) change only when `scripts/set-booking-label.mjs` runs under the write protocol (dry run first, then a rebuild). Erin approves "Book a consultation" / "Book a complimentary consultation" or picks her own; a label she types in the Studio wins.

- **Kind words: the data write, then real clients' words (2026-11-20).** After the "no starter left" PR deploys, run `scripts/set-kind-words.mjs` under the write protocol (dry run first): it puts the Kind words block on home (one at a time, before the signed close) and About (rows, before the signed close) and gives testimonial-1 to -3 stand-in words, "Client name" and Confirmed off. Then Erin sends real quotes, names, the kind of sitting and, with permission, a square portrait for each; tick Confirmed on each (Studio, Testimonials) and the "Placeholder" line goes. Still starter after this PR, and owned elsewhere: the `/sessions/` Page layout (its document still holds starter blocks; the sessions workstream's script replaces it), and the Presentation canvas's own insert menu, which reads the schema directly and so probably still lists the hidden starter blocks on custom pages (unchecked in a signed-in Studio; the Studio form's menu is narrowed). The newsletter archive (`/newsletter/`) builds no pages while no issue is published and keeps its plain layout until one is.

- **Stories and press as a magazine: tests and her words (2026-11-20).** Tests are back on (2026-11-20); still to write: Playwright coverage for `/stories/` (the List / Grid toggle and its remembered choice, the floating preview's `data-preview` gating, inline covers on touch), the story spread (the masthead on one line at 320px, the title's two clipped copies) and `/press/` (row inversion on focus); the old `story-film.spec.ts` and `story-reel.spec.ts` were deleted with the film and reel. Contrast: the masthead and the paper half of the title sit on a photo with a dark scrim, checked by eye on the live covers only. Her words: the contents line ("Every sitting starts from something..."), the press line and "Want a sitting like this one?" are our drafts. Two publications (Cornerstone Press, PhotoVogue 2024) have neither a story nor a link, so their rows are plain; a URL or a story pointing at them makes them links.

- **Cover cut-outs: the data write, and better source photos (2026-11-20).** The cover frames ship with the schema field `story.coverCutout`; until the cut-outs are written, every cover draws its masthead over the photo (the fallback, which is also what CI builds). After the cover-frames PR has merged and deployed: back up (`npx sanity dataset export production <file outside the repo> --raw`), dry run `node scripts/make-cutouts.mjs`, then `NCS_PRODUCTION_WRITE=yes node scripts/make-cutouts.mjs --apply` and verify (OPERATIONS.md, "Cover cut-outs"). Quality on the Instagram copies (1080px): clean for single portraits (Sleepy Hollow, Just Ken, A 1970s Valentine; soft but fine hair edges), passable for Midsummer (the fairy wings come with her, with some blocky edges and a few leaves) and Taking Up Space (the cheetah statue she leans on comes with her), and NONE for the Halloween group scene (the model finds no single person; that story keeps the plain masthead and the opening uses the next story with a cut-out). Her full-size originals will make sharper mattes, especially round hair: when they replace the Instagram copies, re-run the script (a changed cover makes the old cut-out stale automatically).

- **Her words for the footer's close (2026-11-20).** "Reserve a _complimentary_ consultation" and "Tell me who it is for, and we will plan it together." in `Footer.astro` are a draft; she approves or rewrites them (the italic word is the `<em>`).
- **The boutique About page: data write, and what only Erin can send (2026-11-20).** The code ships the blocks and CI builds the page from the snapshot; the live About page only changes when `scripts/set-about-sections.mjs` writes the new `pageBuilder` to production (write protocol, `.claude/rules/data-scripts.md`), after the PR has deployed so the Studio knows the blocks (rule 1). Its words are hers, carried over from the About page and her interviews. Waiting on her: (1) up to five behind-the-scenes photos for "Behind the scenes" (`processFigures`; since 2026-11-20 five stand-ins from her own stories, written by `scripts/set-about-figures.mjs` and captioned "From <story>"; she swaps them in the Studio, About page, "About: behind the scenes"), with a few words of caption each if she likes; (2) a scan of her signature, dark ink on a transparent background, for the signed close's Signature image (until then her typed name in the display italic); (3) her pick of the opening and approach photos (stand-ins: the Sleepy Hollow and Midsummer covers) and whether "I like my work to evoke emotion." is the line she wants over the approach photo; (4) her originals, since the Instagram-sized photos are held small on purpose (the approach frame stops at 60rem).

- **The consultation page: the data write, and what only Erin can confirm (2026-11-20, phase 2).** `scripts/set-consultation-page.mjs` writes the cover words, the SEO title and description and the four steps to the Contact page (dry run read 2026-11-20: all six fields still hold the starter's seeded text); run it under the write protocol (`.claude/rules/data-scripts.md`). Until then the page uses the same words from the code. Waiting on her: (a) **the reply promise**, "I reply within one business day" (`src/data/funnel.ts` `PROMISES`, `confirmed: false` prints a "Placeholder" tag beside it on the cover, the card and the thank-you; flip it once she confirms or rewrite it); (b) the FAQ's placeholder answer on how long the consultation is and whether it is a call, video or coffee (`QUESTIONS`), and her review of the other four answers and the four card lines (`KIND_LINES`); (c) the four steps (her own in the Studio, Contact page, "Post-inquiry roadmap", replace ours); (d) a portrait for the cover (Contact page, "Portrait beside the form"; until then the first featured story's cover) and, if she likes, her own picture per kind (today her story covers); (e) the **Thank-you note** (shown as a "Placeholder:" line until written), **Signature** (falls back to "Erin") and **Availability note** (hidden while empty), as before. The old "Sittings to choose from" field is no longer read by the page; retire it with `scripts/retire-fields.mjs` once nobody wants it back.

- **The sitting guide: her words, and a sender so the email copy goes out (2026-11-20, phase 2).** `/guide/` and `/guide/read/` are live in code; the words are drafts in her voice in `src/data/sitting-guide.ts`, four of them labelled "Placeholder:" (whether she lends pieces to wear, hair and makeup, how long a sitting runs, when and how the portraits are first seen). `/api/guide/` always shows the link at once and always tells Erin (through the contact route, so it reaches her once the contact form can); it emails the visitor a copy ONLY when the Worker has a sender, and the live Worker has none yet (no `EMAIL` binding, no `RESEND_API_KEY`, no `CONTACT_DB` in `wrangler.jsonc`), so today nobody receives the email and the page says only "It is yours". To close: OPERATIONS.md "Email" steps 1 to 3 (a database, a provider, `MAIL_FROM` and `MAIL_SECRET`), then ask for the guide on the live site with your own address. `GuideInvite.astro` is ready for other pages (`<GuideInvite id="..." location="..." image={...} />`); today it appears only on the consultation's thank-you, and nothing links to `/guide/` from the menu (Site settings, Nathan's or Erin's call).

- **The phase 2 Sessions page: data write, and what only Erin can confirm (2026-11-20).** The code ships the blocks; `/sessions/` keeps the starter's hero, steps rail, quote, fold-outs and closing band until `scripts/set-sessions.mjs` writes the new `pageBuilder` to `page-sessions` (write protocol, `.claude/rules/data-scripts.md`: it backs the page up to `../_backups/` first; dry run, `--apply` with `NCS_PRODUCTION_WRITE=yes`, verify), after the PR has deployed so the Studio knows the blocks (rule 1). Then refresh `ci/sanity-snapshot.ndjson.gz` before the tests come back (`tests/sessions.spec.ts` drives the fixture page `/styleguide/sessions/`, rewritten for phase 2 on 2026-11-20, so the snapshot only matters to specs that read `/sessions/` itself). The words are ours in her voice for her to approve; on the page these read "Placeholder:" until she answers: (1) the creative tiers' looks, time, retouched images, turnaround and usage (our suggestions are in the table); (2) the sizes, papers, frames and finishes (Mini 8 x 10 to Statement 40 x 60 in are suggestions); (3) payment plans, if she offers them; (4) how soon she replies to a consultation request; (5) a line about each of her hair, makeup and styling people, and their real names (the team points at the seeded "Hair stylist name", "Makeup artist name" and "Stylist name" collaborators; add hers in Collaborators and repoint); (6) the three old answers still marked "Placeholder:" (turnaround, prints, booking). Every money figure is hers to type in the Studio and stays hidden while empty: each offer's and tier's "from", "Most clients invest between" and the session fee. Not yet sent: photos of her work framed on clients' walls ("Framed on real walls" stays hidden until there is one), and her pick of the step photos (stand-ins from her stories).

- **Old FAQ, journal and process documents in the dataset (2026-11-18).** The three capabilities were removed from the code; their documents (faqPage, faqItem, faqCategory, journalPage, journalEntry, journalCategory, processPage, processStep) are still in `production`, unread by anything. Retire them with a backup-then-delete script under rule 16 if Nathan wants them gone; never through the Studio's "Remove field".

- **The home cinema: data write, and her originals for sharp frames (2026-11-20).** The code ships the Cinema; the live home page only takes its three-block shape (cover hero, "As seen in" contents line, the signed close) when `scripts/set-home-cinema.mjs` writes it to production, after the PR has deployed, under the write protocol (`.claude/rules/data-scripts.md`: it backs the current homePage up to a JSON file outside the repo first; dry run, then `--apply` with `NCS_PRODUCTION_WRITE=yes`, then verify). It sets the headline to "Erin Schmerr" and the small line to her own "Fine-art portraits, Cincinnati and West Chester"; the starter sections leave the home page only (their blocks and documents stay, addable again from the Studio). It supersedes `scripts/set-home-sections.mjs` (2026-11-18). Waiting on her: originals of the featured covers. Each story is now a full screen, and the 1080px Instagram copies go soft when a landscape cover fills a wide screen (portrait covers already show whole over a blurred copy rather than being blown up). Stories' "Where the idea came from" (`startedFrom`) is still empty everywhere, so "How this was made" on each story shows the place and the cast only.

- **Her words for the Studio's SEO fields and the three Sessions answers (2026-11-18).** The About, Contact, FAQ, Process, Journal and Privacy singletons still hold the starter's seeded "Replace this ..." SEO title and description. The site now skips them (`src/lib/page-meta.ts`) and uses a real line in her voice, so nothing placeholder reaches Google, but the Studio still shows the seeded text. When she writes her own, it wins. The Sessions FAQ answers on turnaround, prints and booking are still "Placeholder: ...", so the Sessions FAQPage carries only the two real answers until she fills them.

- **The starter's FAQ, Process and Journal pages are still live (2026-11-18).** `/faq/`, `/process/` and `/journal/` (two placeholder posts) have real titles and descriptions now and send no placeholder FAQPage, but their bodies are starter text and nothing links to them. Nathan's call: remove them (`npm run scaffold -- --remove faq process journal`, then refresh the snapshot) or fill them. They are left out of `/llms.txt`.

- **Search Console and GA4 Realtime after the next deploy (2026-11-18).** Check the Rich Results test on `/`, `/about/`, `/sessions/` and one story (ProfessionalService with sameAs, Person, FAQPage, CreativeWork with ImageObjects), and read GA4 Realtime for `book_click`, `social_click`, `press_click` and `generate_lead` in a real browser (`docs/agent/analytics.md`, "Verifying").

- **At domain cutover: add the real domain to the Sanity project's CORS origins (Nathan said yes, 2026-11-18).** The domain is not chosen yet. The story film's WebGL burn that needed it was retired on 2026-11-20 (stories as a magazine), so nothing on the public site reads `cdn.sanity.io` with CORS today; add the origin anyway for the embedded Studio and any later canvas work. Run `npx sanity cors add https://<domain> --credentials` (or the manage page).

- **Her originals and her review of the Instagram import (2026-11-18).** The live stories, press and archive are her Instagram copies (1080 to 1440px, some with magazine logos on the page), titled, dated and alt-texted by us. Waiting on her: originals to replace them, real names for the collaborators (most are Instagram handles), the publication dates (taken from post dates) and the story titles and short lines. Children, family and client sessions were left out on purpose; she adds any she wants. Then retire the `placeholder-*` documents with a backup-then-delete script (rule 16) and refresh `ci/sanity-snapshot.ndjson.gz` in the same PR as any test that names a placeholder.

- **The `e2e` job is pinned to ubuntu-24.04 (2026-10-30).** `ubuntu-latest` moved to 26.04, where Playwright's WebKit will not launch, so every `[webkit-iphone]` test failed. `ci.yml` now says `runs-on: ubuntu-24.04` on that job only. Unpin it once a Playwright release supports 26.04 (try it on a branch first). Starter PORTS.md card and vault gotcha `playwright-webkit-ubuntu-26-04`.

### 32. Card 136: GA4 and Search Console against a real property (opened 2026-10-19)

**Blocker: studio-status deployed with `SiteData`, and one site bound to it.** The mapping is tested on fixture answers
and a mock binding, but no real property has been read. To close: merge and deploy NateJ45/studio-status#18, bind
`SITE_DATA` and set `SITE_DATA_KEY` on one GA4 site (`docs/agent/studio-kit.md`, "Google Analytics and Search
Console"), and compare Home's numbers with GA4's Traffic acquisition (session default channel group) and Search
Console's Performance for the same dates. Check that GA4 accepts the `batchRunReports` dimension mix and that the "AI
Assistant" channel arrives as named.

### 28. Card 127 (the email backbone): a real send, and the Studio buttons signed in (opened 2026-10-18)

**Blocker: a sending domain and a signed-in Studio.** Unit-tested on real SQLite and exercised under `wrangler dev` with
a local D1 and the local `send_email` binding (OPERATIONS.md "Email"). Not yet seen: an email arriving through Resend
or Cloudflare (and how Gmail and Outlook show the template in dark mode), "Send a test to me" and "Send to everyone"
pressed signed in, the RSVPs tool and its CSV opened in Excel, Home's Newsletter card with real numbers, and the
List-Unsubscribe one-click button in Gmail.

### 1. Verify the live preview against a real Sanity project

**Blocker: this template has no Sanity project, by design.**

The 2026-08-28 upgrade installed the whole preview stack, but a template cannot prove the
half that needs credentials. What WAS verified here: the build, the embedded Studio
mounting in a real browser, `/preview/live` returning 403 without the Studio cookie, and
every preview entry point failing closed with a 503 that names the missing configuration.

What is still unproven, and what a fork should check on its first real project:

- `/preview` renders a draft page (a builder page in full fidelity, a bespoke page as its
  editable surface with the note).
- `/api/draft-mode/enable` returns **401** on a bad secret and sets the cookie on a good
  one. (With no project configured it cannot get that far and returns 503 instead.)
- Click-to-edit opens the right field, and no enum-driven block takes the wrong branch
  (that would mean a missing name in `NON_STEGA_FIELDS`).
- The in-canvas section controls appear on hover: insert before/after through the grouped
  menu, duplicate, remove, drag to reorder.
- An edit in another tab reaches the preview through `/preview/live` without a reload.
- **The floating controls from PORTS.md card 28** (added 2026-08-28). These are the least
  provable part of the stack, because every one of them needs a resolver context the host
  only builds against a real schema:
  - clicking a heading on a text block, CTA band, services grid, testimonials or FAQ
    section shows "Accent a word", and clicking a word in the card sets `headingAccent`
    in the draft (the Studio's unpublished-changes badge should move);
  - clicking the same word again clears it;
  - clicking a subhead on any of the six twin-carrying sections shows "Edit here", the box
    is seeded with the plain string, and the B / I buttons store `strong` / `em`;
  - pasting a styled paragraph out of a word processor into that box keeps only bold and
    italic and drops fonts, colours and tables;
  - the card survives the pointer travelling to it (see the own-open-state rule on the
    card) and closes on Escape, on Save, and on a click outside;
  - Ctrl+Z in the Studio undoes what the card wrote (card 27).

Whoever does this first should report back so PORTS.md cards 10 and 28's starter cells
carry a verified-in-anger note rather than an installed-and-gated one.

---

### 1a. Drive an in-canvas control on the phase-2 Sanity set until it writes back

**Blocker: this template has no Sanity project, and the write lands in a real dataset.**

2026-10-17 moved this repo onto the family's phase-2 Sanity set (`sanity` 6.19.0, `@sanity/ui`
4.4.9, `@sanity/icons` 5.2.3, `@sanity/client` 8.9.0, `@sanity/visual-editing` 6.1.3; PORTS.md
card 103). Unlike phase 1, the signed-in Studio WAS checked in a browser, against
first-baptist-auburn's pre-launch project through an uncommitted `.env`: the desk, every custom
pane and document action, Media, and on the built site Presentation with the SSE proxy, stega and
the overlay box drawing. What is still unverified is an in-canvas control (the text popover or the
heading accent picker) writing a change back, because that leaves a draft in a client dataset.
Each site's phase-2 PR is the place to do it, against that site's own project, with the editor's
say-so; note the first one here and close this item.

### 1b. Run `npm run cutover --write` against a real zone, once

**Blocker: this template owns no domain, and the one real cutover predates the script.**

Added 2026-09-18 with PORTS.md card 48. `scripts/cutover.mjs` generalises the
stonesteps50k.com move from GoDaddy to Cloudflare, which was done by hand that morning:
every API call in the script is one that was made, in that order, and worked. What has
NOT happened is the script itself making them.

What IS proved here: the whole dry-run path against a fake domain, and the zone audit
against `scripts/fixtures/godaddy-zone-export.txt`, which carries every fault the real
export had (25 unit cases in `src/lib/zone-audit.test.ts`).

What the next client's cutover should confirm, in order, and note here:

- The zone create returns nameservers and the script prints them before anything else.
- The import POST accepts the cleaned file, and the resulting record set matches the
  audit's `import + rewrite` count exactly.
- The script refuses to import over a zone that already holds records.
- With the zone still `pending`, step 3 stops and says nothing below was attempted.
- After the nameservers move: both custom domains attach, the redirect rule lands in the
  `http_request_dynamic_redirect` phase, and the four TLS settings read back.
- A second `--write` run is a clean no-op, with a printed reason on every step.
- The verify table: apex 200 with the title, www and http 301, MX still resolving.

Read the plan line by line before passing `--write`. The blast radius is a client's live
domain and their mail.

---

## Known gaps, deliberately open

### 37. Families-first reskin to direction E (opened 2026-12-02; built 2026-12-02)

Picked in `docs/design-directions/2026-12-02-tate-families/README.md` (Decision, Carry forward); the system is `DESIGN.md` "Side by Side".

**Done (branch `design/reskin-direction-e`):** the palette, fonts and pill buttons through `brand.config.json` (the jewel tokens retuned to E's family on the inner pages); the stacked Big Shoulders wordmark and favicon; the six home blocks (`pairedHero`, `meetBand`, `sessionScroll`, `miniSessions`, `wallFeature`, `kindQuote`) and the one-line "As published in"; the section order in `DEFAULT_HOME_SECTIONS`; the header with pen sublabels and the rose "Book your session" pill; Bodoni Moda and Jost uninstalled; `scripts/set-home-families.mjs` (writes the same blocks and the menu to the dataset); the section thumbnails reshot; `tests/home-families.spec.ts` (replacing `cover-cinema.spec.ts`). The script ran on production on 2026-12-02 (backup in `clients/_backups/`, outside the repo), so the live home and menu are direction E.

**Still open:**

- **Erin's photographs:** five hero pairs, the Meet Erin portrait, one whole session in order (with captions), three mini tiles and the wall photo. Each block shows labelled Unsplash stand-ins until then.
- **Erin's words and facts:** session prices (`$[price]`), what each session is, mini dates and places (`[date], [place]`), the minis' length and cadence, the Meet Erin copy, a real kind quote, and which magazine names go on the home line.
- **Client galleries** in the menu ("sign in"), once the gallery provider is chosen; no link is shown until there is an address.
- **Inner pages rebuilt in E's idiom** (Nathan chose a full rebuild, 2026-12-02; five PRs). **PR A, the shared grammar, done:** pill buttons with rose for booking only, one sage panel per page, no italic, calmer display sizes and leading, sentence-case labels (changelog 2026-12-02). **PR B, About and Sessions, done** (changelog 2026-12-02: the photo-pair opener and the panel and stream in `src/components/shared/`, `src/styles/inner-e.css`; the snapshot's Sessions and About pages brought up to live). Open from PR B: the opener pairs and the About stream borrow sibling blocks' photos, so a dedicated second-photo field is worth a planned schema change once Erin's photos arrive; the live close still reads "Reserve a consultation" (her Studio label wins over "Book your session"); `SessionScroll` on the home could move onto `PanelStream` (left alone here to keep the home's baselines). **PR C, Contact and the guide, done** (changelog 2026-12-02): `SplitOpener` on both, the form beside one tall photo, three steps in the sage panel, inputs on cream with hairlines, the guide in a reading column with pen tails and its capture in the sage panel; it also retired `OverlapCover` and the read view's old rules in `page-guide.css`. **PR D, the editorial pages, done** (changelog 2026-12-02): Stories as covers in pairs, a story as an opener pair and one scroll beside the sticky sage credits panel, Press as one ruled list, Archive as a square grid by decade. Open from PR D: the story page draws its own opener, panel and stream in `magazine.css` (PR B's `PhotoPairOpener` and `PanelStream` landed while it was open), so it could move onto them in a later tidy. **PR E, the quiet pages, done** (privacy, 404, guide read view, newsletter and email states; changelog 2026-12-02). PR D, the last to land, turned DESIGN.md's "Inner pages, carried over from Soft Focus Editorial" section into "Shared pieces and the block library". All five PRs are in, so the rebuild itself is done. The footer and the phone menu keep their 2026-11-20 structure on the retuned jewels.
- **Rose on cream is 4.87:1**, AA with little room: never lighten it or set it below 14px.
- **PENDING 36:** the share-card workaround in `scripts/lib/og-card.mjs` now points at the Marcellus Latin file instead of Bodoni; the starter fix still stands.

(PENDING 33, the E-Design switch, closed 2026-10-30 by card 208. PENDING 34, parity failing on the Event details calendar stamp, closed 2026-10-30 by card 211.)

### 36. render-og picks the latin-ext file of a variable font package (opened 2026-11-20)

`findFontFile()` in `scripts/lib/render-og.mjs` (PORTABLE) scores `f.includes('-latin-')`,
which also matches `-latin-ext-`. For `@fontsource-variable/bodoni-moda` the two tie and the
alphabetical sort takes `latin-ext-opsz-normal`, which has no a-z, so every share card came out
in Georgia. This site works around it in its own `scripts/lib/og-card.mjs` (`withBrandFont()`,
also used by `generate-og-default.mjs`), which swaps in the Latin file and pins the cards to
optical size 24. The real fix is a starter card (score `/-latin-(?!ext)/`), shipped starter
first because this repo's CI sync-checks the live starter; then drop the workaround.

### 35. From the nixoncreativestudio overhaul: a Pause motion switch and no-PII GA4 events (opened 2026-10-31)

Cards 212 and 213 took that overhaul's two generic specs. Two more pieces generalise but need foundation edits, so they wait for a planned session rather than going in as unwired files. (a) The site-wide Pause motion switch (WCAG 2.2.2): a persisted `html[data-motion-paused]` state set before first paint by the head bootstrap, `[data-motion-toggle]` buttons with `aria-pressed`, one CSS rule that stops every `[data-motion="loop"]` while paused, off screen or in a hidden tab, and `tests/motion-pause.spec.ts`. The starter has looping motion (the hero slideshow and video, the flow layer) but no switch; the work is a `BaseLayout.astro` bootstrap line, a `globals.css` rule and a footer button. Origin: nixoncreativestudio `src/scripts/motion.ts`, `src/components/MotionToggle.astro`. (b) `track.ts`: a `track()` that is a no-op without `window.gtag`, drops any param that is not a short label, and a click layer driven by `data-cta` attributes (plus `mailto:` links), with `tests/track.spec.ts` stubbing gtag. It needs a privacy-page line per event and wiring into the contact routes, which are PORTABLE. Origin: nixoncreativestudio `src/lib/track.ts`.

### 32. Card 137: tours and jobs per site, and the signed-in checks (opened 2026-10-19)

The engine, the recorder and the capture script are in; each site writes its own `studio-tours.ts`, Quick update jobs and `shots.json`. No clips: they were dropped on 2026-12-19. Still to check signed in on a live Studio: a tour stop on a document (`publish`, `document-actions`; the harness opens documents read-only), the staff-view first-run tour, an `upload` and a `schedule` job saving for real. Sanity's own anchor selectors (`SANITY_ANCHORS` in `src/lib/studio-tour.ts`) are pinned to Sanity 6: re-check them on each Sanity upgrade (a stale one centres the popover, nothing breaks). Detail: `docs/agent/studio-kit.md` "Spotlight tours".

Asked by the site audits and not built yet: a "This week" job that ticks itself from Messages activity (Messages live in the Worker's D1, so a GROQ `query` cannot see them; it needs a `check: 'messages'` that asks `/api/studio/messages/` for unanswered ones). Also reported by Stone Steps: the card 134 "How to" chip not drawing on its `raceDate` (datetime) field. Not reproduced: Sanity 6's PrimitiveField passes the description the same way for date and datetime, and the lookup is by field name; check the race document signed in.

### 31. Card 135: kit surfaces the banner slot does not cover (opened 2026-10-19)

The slot covers Home's banner only. Sites still restyle other kit markup by class name: presacademy's mono face on `.ui-eyebrow`, `.ui-tag` and `.ui-stone > b` and its contents-page Site Guide list (`section[aria-labelledby^='guide-group-']`, `.ui-card`), reid-design-site's splash mark and offline button (`.ncs-sp__mark`, `.ncs-sp__button`), and stonesteps-50k's Site Guide banner (`.ui-banner__title`, `.ui-banner__eyebrow`). Each needs the same treatment: a typed `studio.look` key or a documented `data-` hook and a test, then a migration note. Until then those rules keep working only as long as the class names do. Also: the five sites' PRs to move their banner CSS onto the slot (studio-kit.md "Migrating a site's banner CSS onto the slot"); the entries in `src/sanity/kit/harness/bannerLooks.ts` are the recipes.

### 30. Cards 131 and 132: the Studio surfaces still in plain @sanity/ui (opened 2026-10-19)

Cards 131 and 132 redrew tool headings, Home (every card), the findings, the weekly checklist, "Is it live?", Quick
update, Post a photo, the tour, the Section Look radio, Messages, the empty lists, the splash and the offline page in the design language.
The Section Look radio now draws each look as a small section in the site's devices. Card 134 added the field "How to"
chip and icons on every document field group. The sign-in heading is blocked in sanity 6.19: `AuthConfig` has no
login component slot, and a custom `AuthStore` drops the Studio's request handler (studio-kit.md "The edges"). Revisit
on each Sanity upgrade. PreviewNavigator keeps its Spinner (preview stack; change it only with the
preview rules in hand). Also: check the new surfaces signed in on the live Studio (the bench uses made-up data).
Card 133 fixed Home's ways-in tile grid after a signed-in review on Auburn. Other sites' `PreviewLayout.astro` import only `globals.css` (BaseLayout also loads `starwind.css` and a site brand layer): compare the two before trusting a brand-token colour in the preview. Fixed on this site 2026-12-18 (`src/lib/preview-styles.test.ts` keeps the two lists equal).
Detail: `docs/agent/studio-kit.md` "Every surface in the language".

### 2. `npm run parity compare` is not a CI step

The baselines in `scripts/.parity/` are captured on a developer machine, and nobody in
this family has yet proved a Linux CI build reproduces them byte for byte. Parity is a
local gate today; `.github/workflows/ci.yml` carries the reason inline. To close this:
capture on CI once, diff against the committed baselines, and wire the step in if they
match.

### 3. `@astrojs/mdx` is installed but unused

No `.mdx` file exists in `src/` or `modules/`. It is kept because a project may want MDX
for long-form content, and removing it from a template is harder to undo than leaving it.
Drop it during a slop sweep (card 16) if it is still unused then.

### 4. The adapter and wrangler pins are tighter than the bug requires

`@astrojs/cloudflare` is pinned exact at 14.4.11 since 2026-12-18 (card 240); before that 14.3 to 14.4 (with `astro` ^7.4.4 since 2026-10-30, card 204; 14.4.0 from card 97)
and `wrangler` at `~4.129.0` (moved from 14.2.4 and `~4.110.0` on 2026-10-13, card 94, with a
real `wrangler deploy`). Verified that 14.3.4 and 14.4.0 do **not** emit `legacy_env` into the
generated config, so card 14's
original failure does not reproduce here; the pin holds the pair together because the
adapter peers `wrangler ^4.125.0` and every wrangler from 4.126 bundles a miniflare 5 alpha.
Revisit when a newer adapter's peer range and emitted config are both checked by hand
against a real `wrangler dev` and a real deploy.

**Closed 2026-10-30 by card 204** (a real `wrangler deploy` of adapter 14.4.3 to a throwaway Worker worked, `k2` warning only). It was **open, card 97 (2026-10-17):** the astro 7.4 / adapter 14.4.0 move was checked with a
`wrangler deploy --dry-run` (exit 0, one `k2` unexpected-field warning) and a local `wrangler dev`,
not a real deploy: this session had no Cloudflare credentials. Do one real deploy to a throwaway
Worker (or watch the first production deploy after merge) before porting it to the sites.

### 4a. Thirty npm advisories, accepted rather than fixed

**Checked 2026-09-18. `npm audit` reports 30: 14 high, 14 moderate, 2 low, 0 critical.**

**Rechecked 2026-10-17, with Sanity phase 2 (PORTS.md card 103): 42 (28 high, 11 moderate, 2 low,
1 critical).** The rise since 2026-09-18 is new upstream advisories, not the upgrade: `origin/main`'s
lockfile the same day (still the phase-1 set) reports 44. Phase 2 removes four (`@module-federation/vite`,
`@module-federation/dts-plugin`, `@sanity/workbench-cli`, `adm-zip`) and adds two CLI-only packages
(`@sanity/cli-build`, `@sanity/runtime-cli`). New since September, and flagged `fixAvailable` without
`--force`: `proxy-addr` (the critical), `compression`, `postcss-selector-parser` and
`@modelcontextprotocol/sdk`, all dev or CLI tooling. A plain `npm audit fix` is therefore no longer a
no-op; take it in its own PR, read its lockfile diff, and run the gates, rather than folding it into
a stack move. The counts below are the September baseline.

**NEVER RUN `npm audit fix --force` IN THIS REPO.** Its offered fix for the Sanity half of
the list is a DOWNGRADE of `sanity` from 6.19.0 to 5.14.1 and of `@sanity/vision` from 6.19.0
to 5.31.2, each across a major version. That takes the embedded Studio back a major line
with it, and the Studio ships with the site, so the damage lands on editors, not on a
developer's machine. It would also downgrade `@lhci/cli` from 0.15.1 to 0.6.1 and push
`wrangler` to 4.135.0, which breaks the pin CLAUDE.md rule 8 exists to hold. The plain
`npm audit fix`, with no `--force`, is harmless and already has nothing left to do.

**Why they are accepted.** Every one of the 30 is in tooling that runs at build time or in
CI. None of it is in the bundle a visitor downloads, and none of it is in the Studio
runtime either: the `sanity` and `@sanity/vision` entries are flagged through
`@sanity/cli`, the command-line package used for `typegen`, `sanity cors` and dataset work,
not through the Studio code the browser loads. The three roots:

- **The Cloudflare build chain, 5 packages.** `wrangler`, `@cloudflare/vite-plugin`,
  `miniflare`, `sharp`, `undici`. Everything here runs on the machine doing the build.
- **The Sanity CLI chain, 13 packages.** `sanity`, `@sanity/vision`, the four `@sanity/*`
  CLI packages, the two `@module-federation/*` packages, `@vercel/frameworks`, and the
  `js-yaml`, `smol-toml`, `adm-zip` and `typeid-js` underneath them.
- **Lighthouse CI, 12 packages.** `@lhci/cli`, `@lhci/utils`, `lighthouse`,
  `puppeteer-core`, `@puppeteer/browsers`, `extract-zip`, `tmp`, `external-editor`,
  `inquirer`, `qs`, `body-parser`, `uuid`. This one only ever runs in
  `.github/workflows/lighthouse.yml`.

**What would actually change this.** Upstream releases, nothing else. The Sanity set moves
as one planned set (phase 2 was taken on 2026-10-17, PORTS.md card 103), which is a
deliberate piece of work and not an audit fix. `wrangler` and `sharp` clear when a wrangler
release inside the `~4.129.0` line picks up a patched `sharp` and `undici`, or when rule 8's
pin is revisited on purpose. Lighthouse CI clears when `@lhci/cli` ships a 0.15.x that drops
the old `puppeteer-core` and `tmp`.

**To check whether anything has changed since this was written:** run `npm audit`. If the
summary still reads 30 with the same 14/14/2 split, nothing has moved and this entry stands.
If the numbers differ, find out which root moved before editing anything, and re-read the
`--force` warning above before touching a dependency.

**Update 2026-10-31 (PORTS.md card 214): the transitive Dependabot alerts.** Dependabot cannot
fix an alert whose vulnerable copy is pinned by a parent, so 38 of the starter's 43 open alerts
were cleared by hand: a scoped `overrides` block in `package.json` (miniflare, `@module-federation/dts-plugin`,
linkinator, `@vercel/frameworks`, `@lhci/cli`, `tmp`) plus an in-place `npm update` of `qs` and
`ip-address`. `npm audit` fell from 62 to 47. Five alerts stay open on purpose: `extract-zip` (2) and
`deepmerge` (1) have no patched release, `zod` 3 needs a release of `sanity-plugin-media` and
`chromium-bidi`, and `minimatch` cannot close while `@lhci/cli` keeps `rimraf` 3 (minimatch 3). When
`wrangler`, `@vercel/frameworks` or `@lhci/cli` ships the patched pin, delete its override. Reasons
are in the card.

### 5. Seven eslint warnings, all unused bindings

`npm run lint` is a CI step now (2026-09-06) and exits clean, but it still prints seven
`@typescript-eslint/no-unused-vars` warnings: unused imports in `Footer.astro`,
`BusinessOverview.tsx`, the journal index and a couple of others, plus one unused
`SHOW_THRESHOLD` in `BaseLayout.astro`. Warnings do not fail the run. Triage them in a
slop sweep (card 16); each is either a dead import to delete or a binding that was meant
to be used and is not, which is the more interesting kind.

### 7. Two PORTABLE scripts are excluded from prettier

`scripts/sync-check.mjs` and `scripts/page-parity.mjs` are the only marked files whose
quoting `prettier --write` would rewrite, and reid-design-site, mas-monograms and
presacademy carry them byte-exact. Formatting them here would put four repos into DRIFT
the moment anyone runs `npm run sync-check`. They are in `.prettierignore` with that
reason inline. To close: format them in ONE pass that lands in every repo in the family
at the same time.

### 8. The sibling repos will report DRIFT on the new test files

The family test standard's six canonical files were written here on 2026-09-06
(`playwright.config.ts` and five of the six files in `tests/`). The client repos got the
same standard the same day, but their copies were written against their own sites and
carry different comments and, in `a11y-dark.spec.ts`, an inline `FORM_ROUTES` that has
been moved out to `routes.ts` here. So the first `npm run sync-check <repo>` after this
lands will report DRIFT on those files. That is the library of record working as
designed, not a bug: the next sync session pushes this repo's copies out. Do the sync
before treating any drift report from those paths as meaningful.

### 9. `apply-brand` is not idempotent on globals.css

**Cosmetic, found 2026-09-13, deliberately not fixed in the same commit.**

CLAUDE.md and the script's own header call `apply-brand` idempotent, and semantically it
is: running it twice produces the same STYLESHEET. It does not produce the same FILE.
Running it on this repo, whose globals.css already matches its own brand.config.json,
rewrote 75 lines: single quotes to double on the `@import` lines, and lowercase hex to
uppercase (`#434e5c` to `#434E5C`, because the config stores uppercase). Prettier then
disagrees with the result, so `npm run format:check` fails on a file nobody edited.

That is harmless until somebody runs the script on a project with a clean tree, sees a
75-line diff in the most load-bearing file in the repo, and has to read all of it to
confirm it says nothing. To close: normalise hex case and quote style to what Prettier
writes before comparing, or run the file through Prettier at the end of the rewrite.

### 10. The scaffold is finished (DONE, 2026-09-18)

`faq` and `about` are marked, and so are `testimonials` and `philosophy`, which this item
did not ask for and which a race site or a school wants gone just as much. Seven
capabilities are removable now: `about` (31 files), `faq` (34), `journal` (31),
`philosophy` (16), `process` (29), `services` (32), `testimonials` (21). Each was proven
by running its own removal followed by typegen, `astro check`, build and the unit tests,
and all seven together were proven the same way.

This item's open question was whether re-pointing tests at a section every project keeps
counts as editing tests to suit a tool. It does not, and the reason is worth keeping: in
all three files the faq section was the EXAMPLE and something else was the subject, so
pointing the example at a block nobody removes is a correction, not a concession. The
same turned out to be true of `about`: `storySection` and `founderSection` were the
cadence suite's stand-in CONTENT and SELF_CONTAINED types, and a fork dropping about
would have lost coverage of the cadence itself. Where a section really IS the subject it
kept its name and took a marker.

The seed audit landed with it, along with the modules archive, the reserved-slug
cleanup, and the Studio audit ported from the Stone Steps build.

### 11. Three things the scaffold work left open

**Queued, 2026-09-18.** None blocks anything; each is a smaller job than it looks and
each is written down because the reason decays faster than the code.

**`dynamicListSection` cannot lose its last source cleanly.** Its four sources (journal,
services, testimonials, faqs) each belong to a capability, and the block itself belongs
to none. Removing all four now leaves a valid build, because the `source` prop widened to
`string` and the GROQ `select()` gained a `[]` default arm, but it also leaves an
editor-facing block whose dropdown offers nothing and which can only ever render empty.
Either the block should become a capability of its own, or the schema should hide it when
its options list is empty. The second is probably right and is a ten-line change.

**Seed markers cannot express a capability inside another capability's page.** Markers
never nest, so the aboutPage seed is `about` end to end including the `valuesSection` in
its pageBuilder, which is `philosophy`. Remove philosophy while keeping about and the
seeder plants a block of a type the schema no longer declares. It is a dataset problem
rather than a build one and the boundary is defended in the file's header, but a fork
doing exactly that combination will see an unknown-type block in the Studio.

### 13. `measure-tap-targets.mjs` reports closed `<details>` content

**Closed 2026-10-04 in the starter (PR: fix/tap-scan-closed-details).** The script now skips anything inside a closed
`<details>` other than its own `<summary>`, with `--include-closed-details` as the opt-out, and
`scripts/lib/measure-tap-targets.test.mjs` pins it; see PORTS.md card 83, "Closed `<details>`". What is left is the per-site
resync only: presacademy, mas-monograms and nixoncreativestudio each carry the previous marked copy and take the new one
by straight overwrite (starter PR first, then the three, in the order in `.claude/rules/library-of-record.md`). Delete this
item once all three have merged. The original report follows.

**Queued, 2026-10-04.** False positive found by the mas-monograms port (PR #72, PORTS.md card 83 lesson 3). Content
inside a closed `<details>` other than its `<summary>` (a mobile filter panel, say) is not rendered, but the script still
reads its geometry and hit-tests it, and the point lands on whatever sits underneath. mas-monograms `/style-gallery/`
reported 68 stolen-tap warnings; with the panel opened it was 0 under 44px and 0 stolen. Teach the script to skip any
element inside a `<details>` without the `open` attribute unless it is that `<details>`'s own `<summary>`, add a fixture
check for it, and say so on card 83. The script is `PORTABLE`, so the order in `.claude/rules/library-of-record.md`
applies: starter PR as a draft first, then the three ported sites (presacademy, mas-monograms, nixoncreativestudio) resync.
Until then, open the panel in the scan or read the list and ignore warnings under a closed `<details>`. Not done in the
2026-10-04 docs PR on purpose: it changes a marked file.

### 14. Studio kit: the Worker half and the rest of the plan (opened 2026-10-17)

PORTS.md card 106 brought the Studio kit's Studio half from first-baptist-auburn. Still to build, starter first: the
Worker routes under `src/pages/api/studio/*` (the Ask form, link check, monthly report) and the recorded tutorial
videos themselves. The live publish checklist inspector landed as "Before you publish" (card 123). Studio auth by the session token and deploy status landed with
card 111 (`src/lib/studio-auth.ts`, `/api/studio/deploy-status/`); Home's visitors (Cloudflare Web Analytics, not GA4,
`/api/studio/visitors/`) and the guide-video slot with card 115. The spike findings for auth and cron are in
`docs/agent/studio-kit.md`. Ask is still a mailto (`PUBLIC_STUDIO_HELP_EMAIL`). No other site but first-baptist-auburn
has the kit yet.

### 15. Studio card 110: the signed-in checks (opened 2026-10-18)

Card 110 was verified on the `/studio` login screen only (dev server, both schemes, 375 and 1280: the site's name,
`favicon.svg` mark, tab icon and backgrounds), plus the colour gate in `test:unit`. Nobody has signed in to it yet. On the
first site that takes it (or the starter against a real project), signed in, check and screenshot in light and dark:

- The navbar: the workspace icon at its small size, and the status line under the top bar (needs a deployed
  `/build-info.json`; on a dev server it says "Website up to date" or nothing). Publish something and watch it count
  down, then settle.
- Home: the greeting card's tint and display font, the four quick actions (each intent opens the right form), and "Pick
  up where you left off" with a real draft: Publish, Discard (the confirm dialog) and a draft with a changed slug (no
  Publish button, the reason shown).
- "Help for this page" on a page, on `siteSettings` and on a journal post: where the button sits (header icon or the
  three-dot menu; card 110 sets `showAsAction`), the page check updating as you type, the guide rendering at panel width.
- Presentation on `siteSettings`: the amber "Shown on every page".
- Branded accents: primary buttons, links, the focus ring and the selected desk row in the brand hue; Publish still green.

### 17. Card 111 (the Studio remembers): the signed-in and deployed checks (opened 2026-10-18)

Built and unit-tested (`deploy-status.test.ts`, `studio-kit.test.ts`, `restore-doc.test.mjs`), `astro check` and the
build clean, and `/studio` loaded signed out. Not yet seen, on the first site with a real project: a failed deploy in
the status line and on Home, and Try again starting a run (needs `GITHUB_DEPLOY_TOKEN` on the Worker); the
`deploy-failed` issue opening and closing; a hand tick saving and a new week starting fresh; the Quick update forms at
375px, signed in, creating a published document; an empty list's pane and its button; the i18n empty words; and
`restore-doc.mjs` against a real backup artifact. first-baptist-auburn is that site; its PENDING lists the same.

### 18. Card 115 (Home dashboard): the signed-in checks and the analytics token (opened 2026-10-18)

Built and unit-tested (`studio-home.test.ts`, `studio-analytics.test.ts`), `astro check` and the build clean, and
`/api/studio/visitors/` checked under `wrangler dev`: 403 without the site's Origin, 401 without a Sanity session. Not
yet seen, signed in, in light and dark at 375 and 1280: the dated greeting and the "Need help?" line; Coming up with a
real scheduled draft (and its empty sentence); the Fix-it list's rows and that each Edit opens the right field; Your
pages (every link opens, a new custom page appears); the Visitors card with real numbers once a site has the three
Worker settings (OPERATIONS.md, "Visitor numbers"; compare the week's total with the Cloudflare dashboard, since the
GraphQL field names were taken from the dashboard's own query and have not been run against a real token yet); and a
guide with a `video` playing from Home and the Site Guide. first-baptist-auburn is that site; Nathan creates the
token there (Account Analytics: Read).

### 19. Card 116 (the Studio look): the signed-in checks (opened 2026-10-18)

The theme, the fonts and light-by-default are verified signed out (login and "project not found" screens, light and
dark, 1280 and 390) and by the colour gate. Only a signed-in Studio shows the rest: the navbar in the chrome colour in
both appearances (tool tabs, search, the user menu and its Appearance switch, the kit's status line under it), a
release perspective tinting the navbar, and a Portable Text field (journal body, rich text section) showing body,
H2, H3 and a quote in the site's fonts, with the style menu readable and list bullets lined up. Known and left alone: the login screen's small "Sanity"
wordmark follows the computer's light or dark setting, not the Studio's.

### 20. Card 117 (workflow tools): the signed-in and deployed checks (opened 2026-10-18)

Unit-tested (`change-summary.test.mjs`, `preview-share.test.ts`, `studio-messages.test.ts`, `studio-table.test.ts`),
`astro check` and the build clean, the two endpoints answered as designed under `wrangler dev` signed out. Not yet
seen signed in: the Share a preview dialog making, opening (in a private window) and stopping a link; Messages against
a real D1 with a Studio session; a table pane sorting and opening a document; the change note posting a real issue.
first-baptist-auburn is the first site; its PENDING lists the same.

### 21. Card 118 (Home banner): see it in a signed-in Studio (opened 2026-10-18)

Unit-tested (`studio-banner.test.ts`) and rendered in a throwaway page with the real Studio theme, light and dark,
1280 and 375. Not yet seen in a signed-in Studio: the banner under the real navbar (the two should be one colour),
the editor's real first name, and View the website opening the live site in a new tab.

### 22. Card 119 (icons and list-row pictures): see them in a signed-in Studio (opened 2026-10-18)

Unit-tested (`studio-icons.test.ts`) and rendered in a throwaway page (Sanity's own preview rows from the decorated
schema, every icon at 16, 20 and 24px, light and dark). Not yet seen signed in: the desk items and document lists with
their tiles, a row with its own photo next to rows without, field-group tabs with icons, the create menu and page
templates, a reference field's preview, and the tools' icons in the phone sidebar at 375px.

### 23. Card 120 (the Studio's edges): the signed-in checks (opened 2026-10-18)

Unit-tested (`studio-edges.test.ts`, including every reworded key against the installed sanity), `tests/studio-boot.spec.ts`
on the built page, and seen signed out under `astro dev` and `wrangler dev`: the splash before hydration (light, dark,
1280, 375, throttled), the sign-in card with the site's subtitle, hash deep links kept. Not yet seen signed in: the
navbar wordmark beside the square icon (and gone under 600px), the user-menu labels, the signed-out notice after a real
session expires, and Presentation opening a page through the new route.

### 24. Card 121 (custom code): the signed-in Studio checks (opened 2026-10-18)

Unit-tested (`custom-code.test.ts`, the two Checkup rules in `studio-checkup.test.ts`), proved in Playwright
(`tests/custom-code.spec.ts`: the boxed probe cannot read `parent.document`, the page's localStorage or cookies; the
on-page probe can), and seen under `wrangler dev` with the site fonts loading in the box, light and dark, 375 and 1280. Not yet seen signed in: the monospace code box and its count, the warning under it, the switch appearing only
once there is code, Site settings' "Code on every page" tab, both Checkup findings opening the right field, and the
boxed frame in Presentation.

### 25. Card 122 (hidden and password pages, link checks): the signed-in and deployed checks (opened 2026-10-18)

Unit-tested (`private-pages`, `studio-checkup-quality`, `sitemap-filter`, `link-report`), the static half of
`tests/private-pages.spec.ts` in the suite, and the Worker half against `wrangler dev` with the fixture page. Not yet
seen signed in: making a page from Pages, Private pages and confirming its id starts `privatePage.` (draft and
published), the password input saving a hash, a published private page opening on a deployed Worker with
`PRIVATE_PAGE_SECRET` set, the new Checkup findings on real data, and the first Monday link-health run saving
`linkReport.latest` (needs the `SANITY_API_WRITE_TOKEN` repo secret).

### 26. Card 123 (writing help, Before you publish, AI visitors): signed-in checks and the key (opened 2026-10-18)

Unit-tested (`studio-ai.test.ts` with a mocked fetch, `studio-prepublish.test.ts`, `studio-analytics.test.ts`),
`astro check`, the build and `npm test` clean. The route was checked on first-baptist-auburn under `astro dev`
(configured, 403 cross-site, 401 without a session) and its Studio loads with the plugin, signed out. Still open:
signed in, in light and dark at 375 and 1280, the Suggest buttons under a Google description, a photo description
and a summary, "Improve this paragraph" and its dialog (and that Use this lands in the right block), and the Before
you publish panel with its Show me links; the first real suggestion against the Claude API for each task (needs
`ANTHROPIC_API_KEY` on a deployed site; OPERATIONS.md, "Writing help", with the spend limit; the route logs only the
status), and the AI assistants line on a Visitors card with real referrals.

### 29. Card 128 (Studio design language, Site Guide): captures, art, the signed-in checks (opened 2026-10-18)

Unit-tested (`studio-look.test.ts`), checked, built and Playwright-clean, and seen in the dev bench at 375 and 1280 in
light and dark (`/kit-harness/guide/`, `/kit-harness/studio/`). Still open: (a) DONE for first-baptist-auburn by card 130
(a per-site shot registry, `src/sanity/guides/shots.ts`; other sites still show the wireframe until they capture their own,
see studio-kit.md "Real captures in the guides"); (b) hand-drawn art for the guide meanings that have
only a placeholder glyph on a stone (a Gemini brief is drafted for first-baptist-auburn); (c) the navbar status line: a
signed-in check on the live Studio, since the clipping seen once was not reproduced under mock auth (the text now wraps,
so ask for a screenshot with the exact width if it persists); (d) the next card: redraw the remaining roughly twenty
Studio surfaces from `kit/ui`.

### 27. Card 125 (Studio app, Post a photo, Earlier versions): the signed-in and on-device checks (opened 2026-10-18)

Unit-tested (`studio-app.test.ts`, `photo-post.test.ts`, `earlier-versions.test.ts`, `restore-doc.test.mjs`) and
`tests/studio-app.spec.ts` on the build (manifest valid, worker on /studio/ only, offline page, Chrome's installability
check clean). Not yet done: install it on a real iPhone and Android phone; post a photo from a phone camera into a
gallery and into a post (signed in), then publish it; and a real Earlier versions round trip on a site with backups
running (scan, then restore into a page, then Discard changes), which also proves the job-log read through the token.

### 16. Authoring kit: click it through in a logged-in Studio (opened 2026-10-18)

PORTS.md card 109 (page templates, picture picker, patterns, synced sections, guardrails) was built, type-checked,
unit-tested and the `/studio` route was loaded logged OUT. Nobody has yet, logged in: made a page from each template,
opened "+ Add item" in grid view (and the in-canvas insert menu in Presentation, which serialises the same
`insertMenu` options), inserted a pattern as a copy and as synced, published a preset and watched a synced page
change, or seen the yellow warnings. Do that on the first site that adopts it, read the console, and close this item.
Known limit: "Save a section as preset..." (PORTABLE) still saves one section; a pattern is made by opening the saved
section and adding more.

### 6. `docs/agent/` deep-dives still carry client-specific nouns

Flagged in the topic index (now docs/claude/topic-index.md, formerly in CLAUDE.md) since the fork. The 2026-08-28 pass corrected every
stale `studio/` path and every `studio:deploy` instruction in the live docs, but the
examples inside them were not retoned. Trust the patterns; fix nouns when you touch a
file.
