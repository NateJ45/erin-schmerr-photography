# Change history

_2027-01-02: hear when the next mini dates are out (site-specific)._ With no mini dates on the home page, "Ask about the next dates" opened the four-chapter booking form and ended on "Book my consultation". It is one box now: an email, a first name if somebody wants to give it, "Put me on the list", and the promise that goes with it (one email when the dates are set, then the address comes off). A tile that is full or not open yet leads to the same box. `MiniList.astro`, `/api/minis/`, and the table `mini_list` in the same database as the requests (`src/lib/mini-list.ts`, migration 0006). In the Studio, Home shows "People waiting for mini dates" once there is one: copy the addresses for one email, then take those people off (`src/sanity/lightTable/MiniList.tsx`, `/api/studio/mini-list/`, signed-in members only). The guide "Change the mini session dates" and the privacy page say the same. The small email form's look and behavior are shared with the sitting guide's (`capture.css`, `capture.ts`).

_2027-01-02: see it, read it, then book (site-specific)._ Two first-time visitors used the live site. "Sessions" in the menu only slid down the home page, and the home's three session rows dropped people into the booking form before they had seen or read anything. The menu and "See the sessions" now open `/sessions/`, and each row opens its own session there (`/sessions/#families`; `sessionAnchor()` and `sessionPageHref()` in `src/lib/sessions.ts`), where the booking button is. "Creative" also leads to the stories and to the archive by decade. The phone menu works from its first frame: until the panel had risen (0.8s) a tap on a name did nothing, so a tap there now follows the name that is about to be in that place (`MobileNav.astro`), and the menu opens in 0.8s instead of 1.3s. The stored links move with `scripts/finish-links.mjs`.

_2027-01-02: a form that could not send says so, and leaves a way out (site-specific; the shared half waits for the starter)._ A dropped connection used to read "This form is not connected yet. Please get in touch directly", with nothing to tap and no address on the site. Now the button turns into "Try again", and under it: what happened, that the answers are still there, and her Instagram and Facebook (her email too, once Site settings has one). `DidNotSend.astro` and `src/scripts/did-not-send.ts`, used by the booking request with and without JavaScript. An answer the server objects to is marked where it is. The sitting guide's form offers the guide itself when it cannot send, and no longer promises an email the site cannot send yet. On a phone the last step's name no longer runs off the screen. The shared transport's own sentence is in PENDING 38.

_2027-01-02: a booking request is kept (site-specific)._ The live Worker had nowhere to put one: no database and no mailer, so a real request got "Sorry, that did not send" and was lost. The database from OPERATIONS.md "Email" step 1 is now bound (`CONTACT_DB`), so a request is stored, the visitor is thanked, and it is listed in the Studio under `Requests` and on Home. The email waits for her domain (PENDING, first line). The privacy page says what is stored, where, who can open it and how to have it deleted; the newsletter paragraphs show only while the sign-up box is on.

_2027-01-01: one left edge at every width, a footer that holds its words, and every stock picture named (site-specific)._ The logo sat in a fixed 82.5rem column while the full-width bands kept small side padding, so at 1600 it stood 134px to the right of the words under it. The column now grows with the screen (`--container-content`), and the bands place their words with `--page-edge`. The pen words under the menu are half as big again. The green footer keeps one top space with or without the big booking line, and its sides no longer cut its words while it opens. On a phone or a tablet held upright, the home page's big words sit below the faces instead of across them, and each stand-in has a focal point, so no half loses its people. The phone booking bar steps aside while the page's own booking button is on the screen (`ActionBar.astro`). Studio Home and the Checkup name each free stock picture that is showing, by place and by what it shows (`src/lib/stand-ins.ts`, `stockPicturesRule`), and notice one that appears because a photograph was taken out. The page-not-found page shows two of her own photographs instead of stock.

_2027-01-01: no bars in the photographs, no lost heads, and the right picture for the words (site-specific)._ Her Instagram copies carry white bars down the sides of upright pictures, slivers of the next slide and halves of magazine names. Every image file on the site was measured at its edges, and `scripts/finish-pictures.mjs` sets Sanity's own crop on the ones that need it, a focal point on the face, and better pictures of hers on Sessions, Booking and the guide. It is reversible, runs dry first, and never touches a crop or a picture she has set. Code that goes with it: a cropped photo is drawn in its cropped shape (`src/lib/photo-crop.ts`, used by `photoRatio()`, `parseSanityAssetDimensions()` and `SanityImage`; before this a cropped square still asked for a square frame); the booking cards show the photo of the session they lead to (`src/lib/booking-photos.ts`) instead of whichever story covers came first; the guide has its own five pictures ("The sitting guide" tab on the Booking page); and twelve fields on that page that nothing reads are hidden, their data untouched. Studio Home also asks for a photograph for each session.

_2027-01-01: no unfinished word reaches a visitor, and Studio Home lists what is missing (site-specific)._ Home, Sessions, Booking, the guide and About still printed stand-ins ("Placeholder:", "$[price]", "Client name") and a few claims nobody had confirmed (sessions "in the studio", a hair and makeup team, a big-screen reveal, print sizes). `src/lib/public-words.ts` now decides what a visitor may read; a line without a real fact leaves itself out, and the preview shows the gap in place (`Gap.astro`). Studio Home gets "Still needed from you" (`src/lib/still-needed.ts`, `StillNeeded.tsx`), each row opening its field, in place of the three-step setup list. Items that wait for a yes carry a switch: a step, an offer, the creative tiers, the print sizes. Five facts that several pages share are typed once on the Booking page's "Your answers" tab (`src/lib/answers.ts`). `scripts/finish-words.mjs` writes the finished words over the seeded ones only, and `--file` applies the same edits to the CI snapshot. `tests/finished-words.spec.ts` sweeps the public pages. Also: the privacy page printed an address made from the site's own host; it points to the booking page until a real one is set. Closed in PENDING: the kind words, consultation page, Sessions page and home cinema data writes (all long done), and the starter's FAQ, Process and Journal pages (they answer 404 now).

_2027-01-01: the share card font picker is fixed, so the site's own swap is gone (starter PORTS.md card 250)._ `render-og.mjs` no longer takes a latin-ext file for latin, and `og-card.mjs` and `generate-og-default.mjs` use it as it is. The cards are still drawn in Marcellus. PENDING 36 is closed.

_2026-12-19: fewer false warnings in the Checkup (starter PORTS.md card 248)._ The Checkup and "Before you publish" treated a type the Checkup skips (`checkup.ignoreTypes`) as not there, so a link to one read as broken, and "redirect not in use" could never show. Both now look links up among everything published. The site's addresses are in one list now, `src/sanity/page-addresses.ts`, which a test compares with `src/pages`; the guide and newsletter pages were missing from it.

_2026-12-19: Studio links go to the website, not localhost._ The built Studio read its address from variables the browser never gets and fell back to the dev server, so page links, "See it" after Publish, a private page's address and the Google preview were wrong. `src/sanity/urls.ts` now uses the address the Studio was opened on, else `src/data/site.ts`. A story with no title is called "Untitled story" instead of "null".

_2026-12-19: scheduled publishing is gone, and small Studio faults are fixed (starter cards 247 and 246)._ "Publish automatically at" ran about every 8 hours, so the time picked meant little, and nothing here used it. A page for later stays a draft until somebody presses Publish; a popup can still wait for its "Show from" date. Page pictures take their corners from `type.pictureCorners`, and a story's row shows only its cover.

_2026-12-19: the Studio keeps your place and shows your pages (starter card 244)._ A menu link goes back to where you were, small pictures of pages sit in the tables, and a card after Publish shows Saved, Building and Live. On a wide screen the one `Publish` is in the bar at the top, and the three dots stay at the bottom right, so the guides now say only "the three dots at the bottom right". Page pictures are square here (`lightTable.css`), because this site's button corner is fully round. `docs/agent/studio-interface.md`.

_2026-12-19: the shared address guards (starter card 245)._ They replace this site's copy of fbcm's `redirect-spaces.ts`. Every slug field uses `addressRule()`, the Checkup lists redirects and pages left out of the build, the last build step removes any line Cloudflare would refuse, and CI builds once from deliberately awkward content. `docs/agent/seo.md`.

_2026-12-19: one bad address can no longer stop a deploy._ A redirect with a space in it makes Cloudflare refuse the whole upload. `src/lib/redirect-spaces.ts` (from fbcm) leaves such an entry out of the build and names it in the log, and stories and newsletters now refuse a web address that is not small letters, numbers and dashes.

_2026-12-19: the Site Guide rewritten as a wiki (starter cards 242 and 243)._ Every guide is new, written for this Studio: seven sections from adding a story to "When something goes wrong", each page one job, with a glossary of this site's words. The pages are in `src/sanity/guides/` (`basics`, `work`, `pages`, `links`, `care`, `people`), ordered by `content.ts`; old addresses open the nearest page. "How the website works" left the menu, "Post a photo" left Quick update (nowhere to put one), and new pages start only from sections "Add a section" offers.

_2026-12-19: the guides have no clips, and an audit of every guide (site-specific)._ Nathan asked for the video guides to go and the written ones to match the new Studio. There were no video files here: the "Watch how it is done" line, the What's new line, the empty clip examples and one recording script are gone (`src/sanity/guides/videos.ts` stays as an empty list while shared files import it). the audit (since deleted, its points are done; in git history) lists what each guide gets wrong and the new section tree; the rewrite follows the starter's wiki layout.

_2026-12-19: section limits everywhere, Copy and Paste back (starter f5ee071)._ The last copy of the shared Studio files. This site's limits are also in `sections.allow`, so the outline beside Live preview and a paste follow them, not only the form. Copy and Paste are on the section menus again. A hidden starter block already on a page keeps its row.

_2026-12-19: "Add a section" offers this site's own blocks again._ The shared sections list had replaced the site's input, so the hidden starter blocks came back on offer and Sessions lost its short list; About had missed the shared list. `src/sanity/siteSectionLists.tsx`, rules tested in `src/lib/section-choices.ts`. No content changed.

_2026-12-19: the Studio, "the light table" (starter card 241)._ The shared Studio interface arrives (112 new PORTABLE files, `src/sanity/interface/**` and its `src/lib` rules) with this site's own design over it: a sage menu named after her work, Home opening on two story covers and a contact sheet, Stories and Magazines as covers, rose kept for booking requests, drawn icons. `story.photos` and `story.credits` also show on the first tab (a tab change only). The desk's Stories list is now the covers; the drag list moved to "Arrange the order". Helpers see the Photo library and Quick update. Sanity's comments, tasks, releases and scheduled drafts are off. `docs/agent/studio-design.md`.

_2026-12-12: contrast spec retakes a failing photo reading (starter card 235)._ `tests/contrast.spec.ts` synced from the starter: its full-page capture sometimes returned the wrong pixels on a loaded CI runner (fbc-auburn saw white words read at 1:1), so a reading below the required ratio is taken again up to twice and the best kept; a real problem fails every time. No site change.

_2026-12-06: conversion polish, PR 2 (site-specific)._ `kindQuote` gets an optional `photo` (with alt text, typegen run); `KindQuote.astro` lays it beside the words on the shared `.split--media-first` and falls back to the centred quote when empty. The home mini-session tiles are now one link each into `/contact/?topic=&about=` (`sessionBookingHref()`), with a single status chip in the corner (Spots open, Fully booked, Waitlist) computed from `bookingStatus` at build time, and an action line using `BOOK_LABEL` when open. The tile `link` field is no longer read. `tests/home-families.spec.ts` checks chips, one `<a>` per tile and the 44px height.

_2026-12-06: conversion polish, PR 1 (site-specific)._ After a Mobbin-benchmarked audit of every page. One booking label, "Book a consultation", from `src/data/booking-label.ts` everywhere a link leads to the request (header, hero, Sessions, story pages, footer close, 404, guide email); `scripts/set-booking-label.mjs` (dry by default, backs up first, whole-value matches only) moves the labels stored in the dataset. The phone action bar (card 191) now defaults to a booking bar. The header frosts once the page has moved. Session rows on the home and the Sessions offers link to `/contact/?topic=&about=` (`src/lib/booking-link.ts`, tested), and the form opens on chapter II when `?topic=` matches. The request's progress line became a four-step rail with ticks; on a phone the request comes before the photo and the three promises sit on one line. The archive gets a sticky row of decade jump links. 44px targets for the story credits, the "Stories" back link, the "As seen in" names and the Sessions text link. Gotcha found on the way: the CSS minifier keeps only the LAST of `backdrop-filter` and `-webkit-backdrop-filter`, so the unprefixed one must come second.

_2026-12-02: inner pages, PR D: the editorial pages in E's idiom (site-specific)._ `/stories/` is the covers two by two (4:5, 6px apart) with the title in Marcellus, the year in the pen script (`storyPen()`) and the magazine under each; grid only, the List / Grid toggle, floating cover and decade chapters retired. A story opens on a pair (the cover keeps `story-cover-<slug>`, so the /stories/ morph still runs), then one scroll of photographs (`streamRows()`: portraits paired, wider photos full width, each keeping its shape) beside a sticky sage panel holding the credits, where it ran and the rose "Plan your sitting" pill, the home's session-scroll pattern built in `magazine.css` (no shared component on `main` yet); below 54rem the panel follows the photos. Previous and Next are a pair of covers. `/press/` is one ruled list headed "As published in": tear sheet beside the title, magazine and month, the year in the pen script, `press-<year>` anchors kept on each year's first entry. `/archive/` is a square grid in decades (`byDecade()`, each photo's story decade now on `ArchivePhoto.decade`) under pen-script labels. Retired: `magazine-preview.ts`, `stories-contents.ts`, `archive-canvas.ts`, the canvas CSS in `portfolio.css`, `contentsLead()`, `storyMasthead()`, `mastheadSize()`, `editorialRuns()`, `gridSlot()`; a story no longer loads `jewel-motion.ts`. `tests/editorial-pages.spec.ts` covers the four pages. The last of the five to land, so DESIGN.md's carried-over section is now "Shared pieces and the block library".

_2026-12-02: inner pages, PR C: Contact and the sitting guide in E's idiom (site-specific)._ Both pages open with the new `SplitOpener.astro` (`src/styles/funnel-opener.css`): the headline, the line and a short hairline list in the wide track of the shared `.split`, one tall photograph in the narrow track that sticks under the header from 64rem (4:3 between the words and the rest on a phone; a labelled family stand-in when there is no photo). It replaces `OverlapCover`, which is deleted with `funnel-cover.css` and `funnel-motion.ts` (PR E had already moved `/guide/read/` off it), along with the read view's old rules in `page-guide.css`. Contact: the request now runs straight under the opener in the same track beside the photo; "What happens next" is three short steps in the page's one sage panel (`STEPS` in `src/data/funnel.ts` cut to three drafts; her own roadmap shows its first three); the questions are a ruled list in the reading column; the dark promises card is gone. Inputs (the form's and the guide capture's) are the card cream in a hairline box with a muted-ink foot rule (clears 3:1), ink on hover and focus; Back is the outline ink pill. After sending, the opener, form and questions hide and the thank-you sits above the sage steps. Guide: the same opener with the four chapters and a rose "Send me the guide" pill; the body in one reading column whose parts end in pen-script tails ("four short chapters", "a taste of chapter one"); her pull line beside two photos side by side; the capture in the sage panel with its send kept rose. Form behaviour, field names, validation and the API routes are unchanged.

_2026-12-02: inner pages, PR B: About and Sessions in E (site-specific)._ The second of the five inner-page PRs. Shared pieces any later PR can take: `src/components/shared/PhotoPairOpener.astro` (the still form of PairedHero: two photos side by side, the h1 under them with a pen-script tail), `src/components/shared/PanelStream.astro` (SessionScroll's sticky sage panel beside a stream of photos, `flip` for the other side), and `src/styles/inner-e.css` (those two, numbered lines between hairlines, a hairline accordion, the closing ask). About: the photo-pair opener (its own photo with the Approach's), the story on the shared split, the approach as numbered lines in the page's one sage panel with the Process figures scrolling beside it, the one-line "As seen in", one kind quote (`kindWords` on About draws through `KindQuote`) and the signed close; `about-motion.ts` deleted, the page is still. Sessions: the photo-pair opener (its own photo with the Experience's, the turn as the pen tail), the experience as numbered lines beside a held photo, each offer as a PanelStream with "Sessions from $[price]" and a rose pill, heirlooms as one full-bleed photo with a white pill (WallFeature's pattern) and the pieces and sizes under it, the team and the ledger as hairline rows, questions as a hairline accordion, one rose close. No schema change: the openers borrow a sibling block's photo in `SectionRenderer`. `OWN_SAGE_BLOCKS` in `jewel-cadence.ts` stops the cadence dealing a jewel on a page whose block draws its own sage. The CI snapshot's `page-sessions` and `aboutPage` (and the image records they point at) were brought up to the live documents, so CI no longer renders the starter's Sessions page with its `bg-primary` bands. `tests/about-page.spec.ts` and `tests/sessions.spec.ts` rewritten for the new shape.

_2026-12-02: inner pages, PR E: the quiet pages (site-specific)._ The last of the five inner-page PRs. Privacy, the 404, the guide's read view, the newsletter archive and issues and the three email landing pages now share one grammar in `src/styles/page-quiet.css`: a Marcellus h1 with a pen-script tail (`.q-pen`), a reading column, one `.fam-pill` (ghost ink, rose only when it books). The 404's "Lost" knockout and contents list became the words and two pills (home ink, book rose) beside one photo pair of labelled stand-ins; Privacy's sticky rail became the page's one sage panel above the column; the guide's read view left the funnel's overlap cover for the quiet masthead and closes in a sage panel with the rose consultation pill (its old `.gd-ch`, `.gd-note`, `.gd-close` and `.gd-read__toc` rules in `page-guide.css` are now unused, left for PR C's file); the newsletter pages left Tailwind prose for the same grammar. The unsubscribe button, its script and `[data-page-not-found]` are unchanged.

_2026-12-02: inner pages, PR A: E's shared grammar (site-specific)._ The first of five PRs rebuilding the inner pages in direction E. One button family in `src/styles/cta.css` (`.tate-cta` and the home's `.fam-pill`): pills, sentence case, rose only on a booking link (`src/lib/booking-href.ts`, unit-tested), ink otherwise; the header, phone menu, Sessions, booking, guide and quiet-page buttons redrawn to the same metrics. The jewel cadence deals ONE sage panel per page (`assignJewels`, `jewelAt`; the hand-built mastheads, guide pull, booking path and story ask follow). No italic in the site's CSS (56 rules), display leading at least 1.05 and tracking no tighter than -0.01em (46), inner-page title clamps capped at 4.5rem (34), tracked capitals turned to sentence-case Karla (48), and 25 non-booking uses of rose (numerals, accent words, flags, drop cap, quote citations, the reading progress bar) moved to the sage ink. `about-page.spec.ts` reads the story's ink from its band. Page structures are unchanged until PRs B to E.

_2026-12-02: families first, direction E "Side by Side" (site-specific)._ Nathan picked mockup E (`docs/design-directions/2026-12-02-tate-families/`). The reskin: cream `#F1E9DD`, one sage panel (`#DFE7DF` with `#2F4A40`), deep rose `#A8434F` for booking only, Marcellus for display, Karla for text, Big Shoulders Display for the stacked wordmark and poster words, Mrs Saint Delafield for short sublabels, pill buttons and square photos; the jewel tokens retuned to E's family; Bodoni Moda and Jost uninstalled. Six new home blocks (`homeSections.ts`, `kindQuote`), the home order in `DEFAULT_HOME_SECTIONS`, the header's stacked wordmark and pen sublabels (`navLink.sublabel`), and `scripts/set-home-families.mjs` for the dataset. The Cinema is off the home but kept in the block library. DESIGN.md is rewritten as "Side by Side"; PENDING 37 lists what waits on Erin.

_2026-11-20: the tests are back on, at the design milestone (site-specific)._ Nathan called the milestone. The `TESTS PAUSED` switches are gone from `ci.yml` (unit step, the three e2e shards, the `test` aggregator), `deploy.yml` (unit step), `lighthouse.yml` and `visual.yml` (back on their schedules and pushes). The first full run found 53 failures; all fixed, then 618 passed twice over (34 skipped), both browsers. Real bugs fixed in code: the Bodoni and Jost fonts are preloaded so the home name no longer rebreaks after paint (CLS 0.105 to under 0.05); the Stories List / Grid toggle shows before paint (CLS 0.147); the Stories and Press titles rise without starting at opacity 0; print forces jewel-band content to full opacity; `.jewel-bleed` paints with a border-image outset; the footer no longer refreshes ScrollTrigger mid-scroll, which cancelled in-page jumps; the funnel cover's ink headline is clipped to the paper side (it was only hidden under its paper twin); the cinema chips are solid paper with fixed ink; the booking card numbers are marked decorative. Specs rewritten for the current design: contact-form (four kinds), sessions (phase 2 fixture), wayfinding (`[data-bqf-name]`), cover-cinema (the new frame cycle). A first pass ran the colour suites under reduced motion to pass; that hid a real fault axe and Lighthouse both saw with motion on (a page loaded at the top held every jewel band below the fold half-made, text at 12%, and the footer covered), so it was undone: `jewel-motion.ts` and the footer reveal now draw their "before" state only once a band's top meets the bottom of the screen (`immediateRender: false`; slats start open; a band on the first screen at load skips the hand-off), and the funnel headline rises 28px as one block instead of out of SplitText masks. The a11y specs are the starter's copies again. `contrast.spec.ts` measures only the painted part of `inset()`-clipped text and lets a decorative ancestor exempt its aria-hidden children (a starter port card); first-viewport accepts `data-first-viewport-clip` for a clip that is an element's resting shape (opacity still checked); the wayfinding footer check reads the list at rest.

_2026-11-20: the footer name, one photograph per letter (site-specific)._ The moving strip of featured covers inside "Tate" let letters land on pale walls, white Instagram borders or a wine wall the same colour as the field, so a letter read as a blob or vanished. Each letter now holds ONE photograph in its own tile (`NAME_TILES` in `Footer.astro`, measured from the glyphs), cropped on the Sanity CDN with `rect` to its rich part (`NAME_LETTER_PICKS` in `chrome-data.ts`, `nameLetterPrints()`): T the lanterns of "Pink Halloween", a Ken's face, t the patterned outfit of "Graffiti alley", e the neon of "American Sign Museum". A slug missing from the dataset falls back to the featured covers, centred. The sideways strip motion became a scrubbed upward drift inside each letter. No data change, no schema change.

_2026-11-20: jewel colour, section transitions, less white space (site-specific)._ Nathan: "Too much white space, I want my color, section transitions". Four jewel tones from her photographs (wine `#6E1420`, magenta `#8F2458`, amber `#C8893A`, forest `#2F4A32`, each with deep and soft steps) are tokens in `globals.css` and measured surfaces in `surfaces.ts` (AA gate). `src/lib/jewel-cadence.ts` alternates paper with full-bleed jewel bands across the site's own blocks (`SectionRenderer` wraps a jewel row; `.jewel` re-points the tokens inside), a new "Colour" `look` lets an editor ask for one on a content block (no colour picker; typegen rerun), and the booking path, guide pull, story asks and the Stories, Press and Archive mastheads carry jewels by hand. `src/scripts/jewel-motion.ts` adds three hand-offs (colour bleed, the Details Vault shutter, stacked sheets; docs/agent/animation.md). Density `airy` to `standard`, the section rhythm retuned in the one scale, and the editorial blocks' big hard-coded gaps moved onto `--space-pause*` tokens (docs/agent/design-tokens.md). `about-motion.ts` reads its colours per paragraph so it works on a jewel.

_2026-11-20: the jewel close, a showpiece footer (site-specific)._ Nathan found the boutique footer too white and not impressive enough. `Footer.astro` and `src/styles/chrome-footer.css` are redrawn on a wine jewel field (`--jewel-wine`, `-deep`, `--jewel-amber`, `-soft`, `--jewel-magenta`, each with a fallback until the colour system lands) from three Details references: Juan Mora (the page lifts off the footer: a scrubbed clip-path wipe from an inset rounded window plus the content travelling from 20vw above to rest), TOBACCO Theater (a big italic close at the left, quiet labelled columns, the name rising through its mask) and the Vault "Cursor Trail Image" (her photos spawn behind the type as a mouse moves; mouse only). The close is "Reserve a complimentary consultation" as one huge link with a small "Get the sitting guide" link; "Tate" carries the featured story covers inside its letters through an SVG `clipPath` (solid amber with none, as in CI). GSAP and ScrollTrigger load on demand from the footer's script under `html.motion`; the photo strip moves only with the scroll, so nothing loops on its own. The old letter build-in (feMorphology) and the label wipes are gone. No schema change, no new dependency. Tests are paused, so no spec was updated (`tests/wayfinding.spec.ts` still names the old wordmark).

_2026-11-20: the jewel masthead and the jewel flood menu (site-specific)._ Nathan asked for a more visually impressive header and menus. `Header.astro`: a larger wordmark; nav links in small capitals that roll into the same word in Bodoni italic with a magenta rule drawing under it (the second copy `aria-hidden`); "Get in touch" floods with wine; a "Menu" button (rolling label, turning cross in a wine square) at every width, so the full-screen menu is on desktops too beside the server-rendered nav (rule 4); see-through over the home cinema (`data-over`, paper words and `logo-dark.svg` over a top scrim; the cinema slides under the fixed-height row by a negative margin and `--site-header-h: 0`), solid paper once the opening frame has passed. `MobileNav.astro` becomes "the jewel flood": amber and magenta sheets and a wine panel rise from the bottom (Details Vault navigation-07, adapted: the Vault piece clips the page in a 100dvh scroll box, which rule 5's native scroll rules out, so the sheets live in the dialog and `#main` lifts 4rem instead, after Radaville), huge Bodoni names rise through line masks and swap letter by letter into amber italic on hover and focus (Radaville), a preview photo turns in for the hovered page, numbered Contact, Where and Follow columns, and the close runs backwards. Colours read `--jewel-wine`, `--jewel-magenta`, `--jewel-amber` with fallbacks until the colour layer lands. Still a native dialog (focus trap, Escape, focus return); reduced motion fades; JS off keeps the footer link. Tests are paused, so `tests/wayfinding.spec.ts` was not updated (its selectors still match: `[data-menu-open]`, `dialog[data-menu]`, `.mobile-menu__panel`, the "Menu" name).

_2026-11-20: the Sessions page, phase 2 (site-specific)._ The live `/sessions/` still drew the starter's hero, steps rail, quote, fold-outs and closing band; it now has a page made of Sessions blocks only, written by `scripts/set-sessions.mjs` (dry by default, backs the page up outside the repo first; not yet applied). Three new blocks in `sessionSections.ts`, each with a fixture on `/styleguide/sections/` and a thumbnail: `sessionOffers` (one chapter per kind of client with a huge Dusk numeral, its photo, includes, an optional "from"; an offer can carry tiers compared on a subgrid, one flagged "Most chosen"), `sessionTeam` (hair, makeup and styling credited like a masthead from Collaborator references, rows invert on hover) and `sessionsClose` (one word cut out of the paper over a photo, the heading "Reserve a complimentary consultation", the page's one Dusk button, `[data-final-cta]`). Four blocks grew: `sessionsOpening` (with a photo the line runs across it, ink on paper and a clipped paper twin on the photo), `sessionExperience` (a photo per step crossfading in the pinned frame, an optional "when" line, a "signature moment" step drawn as a dark screening room), `heirloomsSpec` (wall-art sizes drawn to scale on one eye line, `scaleSizes()`; "Framed on real walls" photos) and `investmentNote` (a ledger: "Most clients invest between", the session fee and what it covers, a payment-plan note), and `sessionQuestions` opens on client worries. Every money figure is a Studio field that hides when empty (`figure()` in `src/lib/sessions.ts`). The Sessions page's "+ Add item" offers only the Sessions blocks (`SessionsPageBuilderInput.tsx`, on the page whose address is `sessions`; the schema still accepts every type, so nothing goes invalid). `sessionQuestions` draws a quiet text link instead of `CtaLink`. `/styleguide/sessions/` shows the new page in placeholder data. Tests are paused, so `tests/sessions.spec.ts` was not updated.

_2026-11-20: no starter left, the chrome and leftovers (site-specific)._ `/404` is "Lost": the word across the whole column in Bodoni Moda, cut out of the paper so a featured cover (or the 404 document's own image) shows through (`background-clip: text`, decorative, racks into focus once), then the real heading and line, the ways back as a numbered contents list and a credit for the photo; the starter's seeded 404 words count as none. `/privacy/` drops the starter Hero for a masthead ("(Privacy)", the title very large with its last word in Dusk italic) and the policy as small print: a sticky rail with the date and numbered contents beside ruled sections with Roman numerals (`PrivacyPolicy.astro`; the policy's meaning is unchanged, "your project" became "your session"). `/email/[state]/` is a short letter in the same type, the unsubscribe button the page's one filled Dusk button, the copy in her first person. All three style from `src/styles/page-quiet.css`. The floating round `BackToTop` island is gone (it sat over full-bleed photos and the cinema's frame numbers); the footer's small print ends with "Back to top". `CtaLink` is now this site's button family (`src/styles/cta.css`: square, small tracked capitals, filled Dusk or outlined ink, no press scale or shadow). New block `kindWords` (`kindWordsSection.ts`, `KindWords.astro`, `kind-words.css`, `src/lib/kind-words.ts` + test; scaffold capability `testimonials`): clients' words from Testimonial documents as ruled rows (number, square portrait, a long Bodoni quote with a hanging Dusk mark, name and sitting in small capitals), optional one-at-a-time cross-fade with Pause; Testimonial gains `sessionType` and `confirmed`, and an unconfirmed quote shows "Placeholder: replace with a real client's words". The Studio offers only the site's own blocks: Home, About, Contact and Privacy accept only them (`SITE_GENERAL_TYPES` and the page lists in `richSections.ts`; checked: no document or draft held a starter block there), custom pages also take Kind words, the contents line and the signed close, the insert menu shows only `SITE_INSERT_GROUPS`, and `PageBuilderInput.tsx` narrows every page builder's "+ Add item" and saved sections to `SITE_BLOCK_TYPES`. The starter groups are kept as `STARTER_INSERT_GROUPS` and no schema was removed. Data: `scripts/set-kind-words.mjs` (dry by default) adds the block to home and About and gives the three seeded testimonials plainly marked stand-in words.

_2026-11-20: the booking funnel, consult-first (site-specific)._ Phase 2 workstream 2. `/contact/` becomes "Reserve a complimentary consultation": `src/components/funnel/OverlapCover.astro` (her photo large, the headline across its edge as an ink heading plus a clipped paper twin, the three promises), four steps, then the four-chapter form of 2026-11-20 with chapter I now WHO it is for (family, portrait, model or creative, something else) and chapter II branching to that kind's questions (children's ages, who is included, studio or location, where the portraits will hang; the occasion and the wall; agency status, the goal, a mood-board link) plus shared timing, beside a promises card and a five-question FAQ. The questions and choices live in `src/lib/booking-message.ts` (`BOOKING_KINDS`, `BOOKING_QUESTIONS`, `BOOKING_CHOICES`), read by the form, the script and `/api/booking/`, and only the chosen kind's answers are written into the email; the backend, the honeypot, the timing check and `generate_lead` (now with `lead_type`) are unchanged, and nothing reaches Sanity. Chapter I no longer reads the Contact page's "Sittings to choose from" (`bookingSittings`), which stays in the schema unread. New: the lead magnet "The sitting guide" (`/guide/` preview, `/guide/read/` the guide, noindex and kept out of the sitemap in `astro.config.mjs`; words in `src/data/sitting-guide.ts`), `/api/guide/` (emails the visitor the link through the email backbone's sender when the Worker has one, always tells Erin through the contact route, answers with the link at once), `GuideCapture.astro` and the reusable `GuideInvite.astro`; `guide` reserved in `src/lib/reservedSlugs.ts`; `/llms.txt` lists the consultation and the guide. Drafts of her words in `src/data/funnel.ts`; `scripts/set-consultation-page.mjs` (dry by default) writes the cover words, SEO lines and steps to the Contact page. Styles in `page-booking.css`, `page-guide.css` and `funnel-cover.css`; motion in `src/scripts/funnel-motion.ts` (GSAP SplitText, as About). The paused `tests/contact-form.spec.ts` still names the first booking form and needs rewriting when tests return.

_2026-11-20: stories and press as a magazine (site-specific)._ `/stories/` becomes a contents page (`src/components/magazine/StoriesContents.astro`): a List / Grid toggle remembered per visitor, list rows reading "Publication: Story title (count)" with a cover floating beside the cursor (`src/scripts/magazine-preview.ts`), a mixed-size editorial grid, and the reel's decade chapters kept as the contents' sections. The story page becomes a feature spread: the publication as a masthead over the full-bleed cover, the title across the cover's edge, a credits box, pair / single / bleed sequencing with numbered plates (`editorialRuns()`, `src/lib/magazine.ts`, unit-tested), the site's `.bq-button` instead of CtaLink, and big Previous and Next. Covers share `transition:name` so the contents thumbnail grows into the story. `/press/` becomes ruled rows that invert on hover and focus and float the tear sheet, each linking to its story (derived in `getPublications()`) or the feature. Styles in `src/styles/magazine.css`. Retired: `StoryReel.astro`, `story-reel.ts`, `story-film.ts`, `film-burn.ts`, their two Playwright specs, and the film, reel and old press CSS in `portfolio.css`. Press was already in the nav (Site settings).

_2026-11-20: cover cut-outs hid the photo in production (fix, site-specific)._ With real `coverCutout` data the live build painted an opaque grey or paper box over the photo and the masthead on every cover with a cut-out. The cut-out layer carries `.cinema__photo` and `.focus-image`, whose grounds (and the blurred LQIP `::before`) `cinema-cover.css` cleared with selectors of the SAME specificity; `astro dev` loaded `cinema-cover.css` last, but the production bundle put `FocusImage.css` (portfolio.css) after it, so the grounds came back. The clearing rules now out-rank portfolio.css (`.cinema .cover__cut-layer.cinema__photo`, `.cinema .focus-image.cover-cut`). Verified with `npm run build` + `npm run preview` against a local snapshot holding the real cut-out refs. Lesson: never rely on CSS file order between component stylesheets; a dev server's order is not the build's.

_2026-11-20: the home cinema's cover frames (site-specific)._ Nathan asked for bolder, overlapping headlines, "like a magazine cover with words behind and over parts of the photos". Every other story frame is now a COVER (`CoverHero.astro`, `src/styles/cinema-cover.css`, `src/lib/cinema-cover.ts`, `CoverCutout.astro`): the title as an enormous Bodoni masthead placed behind the subject's head, the person drawn again on top from a cut-out, an outline echo of the letters over her, and cover lines on paper chips (issue number, the real h2, "Starring", "As seen in", the place). The opening becomes a cover with her name behind the first cut-out story. Motion: letters rise from behind her, scrubbed depth parallax centred on rest, a cursor lean on desktop (`docs/agent/animation.md`). New derived field `story.coverCutout` (read-only image + `cutoutOf` + `subject` measurements; `cutoutOf` added to `NON_STEGA_FIELDS`), written by the new `scripts/make-cutouts.mjs` (MODNet, Apache-2.0, via `@huggingface/transformers`, Apache-2.0, installed outside the repo; dry by default, `--out` for local files, `--apply` for Sanity). `astro dev` can show local cut-outs with `CINEMA_CUTOUTS_DIR` (`src/lib/local-cutouts.ts`; never in a build). The layout rotation is cover, overlap, cover, knockout, cover, overlap; full bleed stays in the stylesheet. Tests were paused, so no spec changes.

_2026-11-20: the "Couture" fonts, Bodoni Moda and Jost (site-specific)._ Nathan's pick replaces Instrument Serif and Instrument Sans: `@fontsource-variable/bodoni-moda` 5.3.0 (the `opsz.css` and `opsz-italic.css` files: weight, optical size 6 to 96, true italic) for display and `@fontsource-variable/jost` 5.3.0 for body and UI; the two Instrument packages are removed. `brand.config.json` names them and `apply-brand` rewrote `globals.css`, the Studio fonts and `og-theme.mjs`. `erin.css` sets `font-optical-sizing: auto` on display type and two tracking tokens (`--display-track-lg` -0.015em for titles, `--display-track-sm` 0.01em for the 16px header place block). Bodoni sets about a third wider, so the knockout title went from 10.5vw to 8vw (15vw on phones), and the footer "Tate" divides by 1.87em instead of 1.33. Both brand faces ship woff2 only, so two site scripts were added: `scripts/lib/woff2-instance.mjs` (one instance of a variable woff2 through fontkitten's variation processor) and `scripts/font-fallback-variable.mjs` (`npm run font-fallback:variable`, which writes `font-fallbacks.css` for both faces, the Jost one moved out of `erin.css`). `build-wordmark.mjs` now draws the wordmark from Bodoni at optical size 24 with Chromium's kerning, and the favicon "T" in the italic at optical size 11; the favicon set, `og-default.png` and the share cards were regenerated. The cards go through a workaround for a PORTABLE font-picker bug (docs/PENDING.md 36). Tests and visual baselines are paused until the design is final, so none were updated.

_2026-11-20: tests paused (site-specific, temporary)._ The Playwright, visual, Lighthouse and unit-test jobs are switched off until the design is final; `build` (static checks, build, links) still gates every PR and the required `test` check passes through. Re-enable steps are in `docs/PENDING.md`.

_2026-11-20: the home cinema (site-specific)._ Nathan's pick after kaatdm.com: the photographs carry the home page with almost no words. The `coverHero` block becomes the Cinema: an opening frame (the first featured cover, her name huge with one italic word, the subhead as one small tracked line, a credit linking to that story) and one full-screen frame per featured story (up to eight), numbered down the right edge, in three layouts taken in turn by position: full bleed (title near the foot over a dark foot gradient), overlap (photo inset on paper, a huge title across its edge, ink on paper and paper on the photo through a second copy clipped with `clip-path: inset()`) and knockout (the title cut out of the paper so the cover shows through, the real title as the ink caption). The Briceno thumbnail strip, its hover swap and the inline portrait in the headline are gone; the CTA and portrait fields stay in the schema, not drawn, and the subhead is shown again (help texts updated, `limit` defaults to 8). The Vault Reveal Hero opening is kept with a knockout start: her name on paper with the cover through its letters, the photo opening behind them, the letters cross-fading into paper type from 1.3 s to 2.2 s. ScrollTrigger plays each frame once (soft-to-sharp photo, line-mask title, a short slide across the edge); `proximity` scroll snap under no-preference only. Fixed: the module set itself up twice on a full load and the second setup ended the opening at once. New `cinemaRuns()` in `portfolio.ts` (unit-tested). `scripts/set-home-cinema.mjs` (dry by default, production-gated, backup outside the repo first, `--plan-only <file>` for a token-free plan) writes the three-block home page; `defaultSections.ts` gives a fresh clone the same three blocks. `tests/cover-showcase.spec.ts` is replaced by `tests/cover-cinema.spec.ts`. Detail: DESIGN.md "Home cinema", `docs/agent/animation.md` "Home cinema".

_2026-11-20: the home story showcase (site-specific)._ The `coverHero` block's sticky rack-focus slides (2026-11-18) give way to a full-screen story showcase (Martin Briceno's layout from Details) with the Vault Reveal Hero's opening, driven by GSAP 3.15 and SplitText, the site's first GSAP dependency. Stories change when a visitor points at, focuses, taps or swipes. The eyebrow and subhead fields stay in the schema but are not drawn; the portrait-in-headline option is kept. `tests/cover-slides.spec.ts` is replaced by `tests/cover-showcase.spec.ts`. Detail: `docs/agent/animation.md`, "Home showcase".

_2026-11-20: the boutique footer replaces the end credits (site-specific)._ `Footer.astro` is redrawn after Vero's footer (Details reference) with Detroit's two-place address column: a centred invitation with an outlined square "Book a session" button, a hairline, one stacked page list, the newsletter as a single underlined field when it is on (the existing `NewsletterSignup`, restyled), the service areas with the business facts' street address, else the state written out ("Ohio"), socials at the right, a full-width "Tate" that builds in letter by letter on first view, and the small print. The page and social labels wipe in from the baseline on first view (a clip-path, after the reference's rise); no GSAP, since the reference uses none. New `src/styles/chrome-footer.css`; the end-credits styles in `erin.css` and its roll-up in `erin-motion.css` are gone, as are her local time and the credits lists in the footer (`chrome-data.ts` still derives the credits; the header reads the rest). The invitation's two lines are a draft for Erin (PENDING.md). `tests/wayfinding.spec.ts` now checks the stacked list and that the wordmark fits a phone instead of the compact style's two-by-two groups. No schema change, no new dependency.

_2026-11-20: the boutique About page (site-specific)._ `/about/` is six bands that sell Erin, each a page-builder block with a fixture on `/styleguide/sections/` and a thumbnail: `aboutOpening` (the h1 split into its rendered lines, each rising out of a clipped mask, after Vero; her photo drifting slowly in its frame), `aboutStory` (a tall portrait held in view beside her story, paragraphs coming up from soft grey to full ink as they scroll in, after House of Honey on paper), `aboutApproach` (a large statement, then a line in her voice on a paper chip over one of her photographs), `processFigures` ("(Process)", "Behind the scenes" set at both ends of a rule, an uneven gallery captioned "Fig 01." to "Fig 05.", after M. Fisher), `pressContents` (every magazine once from Publications in huge display italic parted by slashes, after The First The Last: a fine pointer or keyboard focus dims the others and shows that issue's tear sheet and date, pure CSS `:has()`; touch and narrow screens keep every name solid with a caption list) and the existing `signedClose`, which gains an optional `signatureImage`. The four About blocks are in a new `aboutSections.ts` (scaffold `about`), `pressContents` in `pressSections.ts` (scaffold `press`); all are SELF_CONTAINED, offered on the About page only (`ABOUT_SECTION_TYPES`; Contact and Privacy now build on `PEOPLE_SECTION_TYPES`). Motion is `src/scripts/about-motion.ts` on `gsap` 3.15.1 (SplitText, ScrollTrigger; the same entry as the home showcase PR), under `html.motion` and `gsap.matchMedia` only, so the page reads finished with JS off and under reduced motion. CSS in `src/styles/page-about.css` and `press-contents.css`. Helpers `src/lib/about-page.ts` and `press-contents.ts`, unit-tested; `tests/about-page.spec.ts` covers JS off, reduced motion, the line masks, the press line's focus and touch forms and 320px. `scripts/set-about-sections.mjs` writes the layout (her words from the old About blocks) to production, dry by default and gated; `--snapshot` wrote the same layout into `ci/sanity-snapshot.ndjson.gz`. Open items in PENDING.md.

_2026-11-20: /contact/ as a booking request (site-specific)._ The starter's React contact form (`ContactForm.tsx`, now unused but kept), its map and its details column gave way to `src/components/booking/BookingForm.astro`: one `<form>` in four `<fieldset>` chapters (I. Choose your sitting, photo radio cards; II. When, season chips plus a month and a flexibility note; III. Tell me your story; IV. How to reach you) beside her portrait, sticky from lg up on the shared `.split`. `src/scripts/booking-form.ts` (vanilla, no dependency; GSAP was offered and not needed) shows one chapter at a time with a progress line, Continue, Back, focus on each chapter heading and checks per chapter; under reduced motion all four stay stacked. It sends through the existing backend (`sendContactSubmission()` to `/api/contact/`, honeypot, timing check, `generate_lead`), keeps the draft in sessionStorage and reads `?topic=` and `?about=`. Without JavaScript the form posts to the new `src/pages/api/booking.ts`, which folds the answers into the contact route's JSON (`composeBooking()`, `src/lib/booking-message.ts`, unit-tested) and calls that route's own POST, then 303s to `/contact/#booking-sent` or `#booking-failed` (shown with `:target`). After sending: "Thank you, <first name>", a signed note and a 01/02/03 "What happens next" strip after Forge Automotive's staggered panels, rebuilt on paper with ink rules and no blur; the sitting cards follow Biograph's tall photo cards with square corners. Schema: Contact page gains `bookingSittings`, `bookingPortrait`, `bookingThanksNote`, `bookingSignature` (typegen run); empty, the page shows labelled placeholders and her story covers (PENDING.md). The page's h1 is now the block's own (the Hero tab's words, with the starter's "Get in Touch." and "Start the Conversation." giving way to "Book a session" and "Request a sitting."). Styles in `src/styles/page-booking.css`. `tests/contact-form.spec.ts` rewritten (keyboard chapter flow, no-JS POST, reduced motion, 320px); `tests/site-events.spec.ts` sends the new form.

_2026-11-20: the Sessions page as a couture house's offer, in six page-builder blocks (site-specific)._ New scaffold capability `sessions` (`src/sanity/schemaTypes/sessionSections.ts`, spread into `pageSectionSchemas`, its own "Sessions" insert-menu group; components in `src/components/sessions/`, CSS in `src/styles/page-sessions.css`, helpers and tests in `src/lib/sessions.ts`): `sessionsOpening` (one very large Instrument Serif line, the h1, with typed words turned italic; optional small photo), `sessionSittings` (two or three sittings side by side in ink, each a sample photo, number, name and line, then the same ruled rows typed once for the block, a row a sitting does not include greyed and struck in place with a screen-reader note; the "Investment from" row reads each sitting's own field and is not drawn while every one is empty; rows line up across columns through CSS subgrid), `sessionExperience` (a tall photo pinned on the shared split while numbered steps pass, the middle step lit by an IntersectionObserver; only under `html.motion` from 64rem, otherwise a plain ordered list; no new dependency, native scrolling), `heirloomsSpec` (each piece as a gallery spec sheet, "(Paper)", "(Size)", "(Finish)" ruled rows beside stacked photos), `investmentNote` (heading beside a short note, optional signature) and `sessionQuestions` (native `<details>` rows, then "Book a session", which takes the secondary variant under the one-accent budget). All SELF_CONTAINED, each with a fixture on `/styleguide/sections/` and a thumbnail. `sectionFaqs()` and `/llms-full.txt` read `sessionQuestions` and `sessionExperience` like the fold-outs and the steps rail; the custom-page guardrails accept the opening line as a page's first block. `/styleguide/sessions/` composes the page in placeholder data (`src/lib/sessions-fixture.ts`) for `tests/sessions.spec.ts` (one h1, greyed rows, hidden empty price row, pinned and lit with motion, a plain list under reduced motion and with JavaScript off, no sideways scroll at 320px). The live `/sessions/` page does not change until its Page layout is rebuilt from these blocks in the Studio (docs/PENDING.md).

_2026-11-20: the boutique header and phone menu (site-specific)._ The darkroom header (film-leader strip, frame-numbered nav, grease-pencil ring, hover prints) and the contact-sheet phone menu are replaced, on Nathan's call, by a quieter Paris-boutique pair built from Details references. The header (`Header.astro`) is a thin bar after M. Fisher: wordmark, a two-line serif place block (`src/lib/place-block.ts`, Business info's service areas and state, unit-tested), small Instrument Sans links that dim the others on hover or focus (Quadplex 80) and an outlined square "Get in touch" (the new default label; Site settings still wins). The phone menu (`MobileNav.astro`) is after Vero: a paper panel unclips from the top, leaving a dimmed strip of page below, and large serif lines numbered I. to VI. roll up through clipped lines 50ms apart; one photo frame (from Exo Ape) cross-fades to the line a finger or the keyboard is on and otherwise cycles. Closing plays the drop in reverse. Native `<dialog>` kept, JS off still reaches the footer, reduced motion fades. New CSS lives in `src/styles/chrome-header.css`; the darkroom header and menu rules left `erin.css` and `erin-motion.css` (the footer's are kept), `darkroom/GreasePencil.astro` is deleted, and `chrome-data.ts` lost `printFor` and `frameNumber`. CSS and a little vanilla TS, no new dependency. The `header` visual baselines change with it.

_2026-11-18: /stories/ as a pinned sideways film reel (site-specific)._ The grid of covers is gone: `src/pages/stories/index.astro` renders `StoryReel.astro`, one flat track of the h1 card, a chapter card per decade and each story as one link (cover, h3, "place, month year"). Chapters come from `reelChapters()` / `storyDecade()` / `decadeNamed()` in `src/lib/portfolio.ts` (unit-tested): the decade a look comes from when "Started from", the title or the short line names one, else the decade it was made (today 1950s 1, 1960s 2, 1970s 1, 2020s 12). Pinned mode (`html.motion`, fine pointer, 48rem up): a sticky stage under the header, the track moved by a CSS `view()` timeline with `view-timeline-inset` at the header height, the run's height computed in CSS from the summed photo ratios (measured equal to the track to the pixel; CLS 0.0004). `src/scripts/story-reel.ts` is the fallback driver where `view()` is unsupported and scrolls the page so a focused frame is in view. Everywhere else a native strip with scroll-snap. `tests/story-reel.spec.ts`. This finishes the three-part build of the picked design (PENDING.md entry closed).

_2026-11-18: the story page as a slideshow film (site-specific)._ `src/pages/stories/[slug].astro` drops the magazine opener and the `storySequence()` layout for a film: full-screen frames (cover first, `storyFrames()`), captions as subtitles, the title on a chip, the credits, line, place and date and "Published in" as end credits. `src/scripts/story-film.ts` plays it (4.8s holds, push-in, progress, Previous, Pause/Play, Next, arrow keys, Space, swipe; stops when hidden, scrolled away or at the end; reduced motion: manual cuts only). `src/scripts/film-burn.ts` is a hand-written WebGL 1 film-burn between frames, no new dependency; it needs CORS on `cdn.sanity.io` and falls back to a crossfade with a focus pull. Without JS the page is a vertical run of frames. The story sequence's scroll drift in `erin-motion.css` is retired. Pinned by `tests/story-film.spec.ts` and a `storyFrames` unit test. No schema change.

_2026-11-18: CI caches Playwright's apt packages (site only, no port card yet)._ On 2026-11-18 nearly every PR run lost one e2e shard to "Install Playwright system libraries" hitting `timeout 180`: the Ubuntu mirror the runner drew was throttled (one 7 MB package took over two minutes of the ~116 MB, 181 packages), and the Azure-mirror fallback does not help when the slow one is another mirror. `ci.yml` (e2e) and `visual.yml` now point apt's archive folder at `~/apt-debs` and restore it with `actions/cache/restore` and save it with `actions/cache/save` (`if: always()`, so a run whose install timed out still saves what it fetched), keyed on the Ubuntu release and the Playwright version (not the image build number, which differs between runners of one release); on a hit `apt-get install` fetches nothing. Per-attempt timeouts rise to 240s (system libraries) and 480s (full install) as a safety net for a miss. Job names `build` and `test` are unchanged. `lighthouse.yml` and `deploy.yml` do not install Playwright system libraries.

_2026-11-18: /faq/, /process/ and /journal/ removed (site-specific)._ Nathan asked for the starter's demo pages to go for now. `npm run scaffold -- --remove faq|process|journal --write`, plus two fixes the tool missed: half of the FAQ Categories Studio menu entry it left in `src/sanity/structure.ts` (a multi-line statement with its marker on the last line only; the starter has the same latent bug), and the imports only those modules used. The documents of the removed types stay in the dataset, unread (PENDING.md).

_2026-11-18: the home page sells the person and the process (site-specific)._ Four new home blocks in the stories and press capabilities, each with a fixture on `/styleguide/sections/` and a thumbnail: `proofStrip` (`ProofStrip.astro`, press: the press features from Publications with quotes in her own words between them, `proofItems()` in `portfolio.ts`; the Published marquee's slow, pausable scroll, still under reduced motion), `craftNotes` (`CraftNotes.astro`, numbered notes on the craft), `crewSection` (`CrewList.astro`, a paragraph beside a crew list set like a credit) and `signedClose` (`SignedClose.astro`, a closing note on paper signed in the display italic; its button holds the page's one accent even when the header goes to the same page, `signedCloseAsk` in `SectionRenderer.astro`). `coverHero` gains an optional `portrait` set inside the headline after word `portraitAfterWord` (`splitAfterWord()`). Stories gain an optional `startedFrom`, and every story page ends on "How this was made" (where the idea came from, the place, the cast from `storyCast()`) beside "Want a session like this?". The new bands use the shared `.split` (card 91). The home page's new order and draft copy are written by `scripts/set-home-sections.mjs` (dry by default, production-gated). `shoot-section-thumbnails.mjs` now shoots a type once when the wall shows it twice (it crashed on the two contact cards).

_2026-11-18: the darkroom chrome (site-specific)._ Header, phone menu and footer redrawn: a film-leader header with edge-printed, frame-numbered nav, a grease-pencil ring on the current page, a safelight "Book a session" button and blur-to-sharp hover prints (fine pointer only); a full-screen contact-sheet phone menu (her story covers as frames on a film ground, page names on paper chips, frames developing 60ms apart); an end-credits footer (Starring, On location at, As published in, her local time, a cropped giant "Tate"). Data from `src/components/darkroom/chrome-data.ts` (derived, memoised per build); styles in `erin.css`, motion in `erin-motion.css`. The footer drops the starter's built-in columns, latest projects, open status and logo; Site settings footer columns, legal links, socials, where-next rows, the newsletter and the action bar still render. No schema change. See DESIGN.md, Components.

_2026-11-18: search and analytics (site only, no port card yet)._ Every page's title and description goes through `src/lib/page-meta.ts`: a seeded "Replace this ..." or "Your tagline goes here." is skipped, so the page's own default (in her voice) or `site.description` (`src/data/site.ts`) is used instead, and BaseLayout checks once more. Titles end in " | Tate Fine Art Photography" (a bar, not an em-dash, rule 2). `/llms.txt` and `/llms-full.txt` are built from Sanity on every build (`src/pages/llms*.txt.ts`, `src/lib/llms.ts`, `llms-data.ts`) with her stories, press, sessions and booking; the starter's `public/llms*.txt` are gone and `npm run llms:full` only says so. Structured data (`src/lib/site-graph.ts`): the business on every page gains `founder`, `knowsAbout`, `description` and Ohio `areaServed`; the Person (`#photographer`) is on Home, About and Press with `worksFor` and her press features with links as `subjectOf`; story pages list their photos as `ImageObject`s credited to her with a copyright line; Sessions gets an FAQPage from its fold-out questions and `/faq/` sends only real answers. Site settings gained her Instagram and Facebook as Social links (`scripts/set-social-links.mjs`, under the write protocol), which fill `sameAs` and the footer buttons. GA4: `src/config/events.ts` adds `book_click` (links to `/contact/`), `social_click` (her two profiles only) and `press_click` (feature hosts, or her name in the address); the contact form already sent `generate_lead`. All four are pinned in `tests/site-events.spec.ts` and `src/lib/site-events-config.test.ts`, and the privacy page names them through `event-kinds.ts`. The Privacy page also stops drawing the starter's seeded policy ("Studio Starter", hello@example.com): `PrivacyPolicy.astro` treats a placeholder body as no body and draws the built-in policy, which names what the site really measures.

_2026-11-18: home cover as full-screen slides (site-specific)._ `CoverHero.astro` no longer crossfades: each featured story is a sticky full-screen slide that racks from soft to sharp as it scrolls in (CSS `view()` timeline in `portfolio.css`; lighter on touch; still under reduced motion, without JS or support). `src/scripts/cover-hero.ts` and its Pause button are gone, since nothing moves on its own. No schema field change (description text only). The pick: `docs/design-directions/2026-11-18-tate/README.md`.

_2026-11-07: video byte ranges (PORTS card 222)._ `src/worker.ts` wraps Astro's handler and `src/lib/video-ranges.ts` answers `*.mp4` and `*.webm` range requests with a 206, because the asset store sends the whole file with a 200 and Safari on an iPhone expects a partial answer. Every other request behaves as before. Detail: `docs/agent/deployment.md`.

_2026-11-05: the Report tool in the Studio (PORTS card 218)._ A site's numbers by Month, Quarter or Year against the same period a year before, the Astro twin of the WordPress board report. `src/lib/studio-board.ts` is the arithmetic, `src/pages/api/studio/board.ts` the signed-in route onto `siteSeries`, `src/sanity/kit/board/` the screen and the chart kit (same bytes as the themes), `src/config/board.ts` the site's own parts and words. Off unless `PUBLIC_BOARD_REPORT=true`. See `docs/agent/studio-kit.md`.

_2026-11-05: a shared GA4 event layer (PORTS card 217)._ Generalised from First Baptist Muncie's own: `src/lib/track.ts` (classifier and sender), `src/components/analytics/SiteEvents.astro` (one delegated listener, rendered next to `<Analytics />`), `src/lib/event-kinds.ts` (privacy wording) and unit tests, all PORTABLE, reading the site's map in `src/config/events.ts`. The newsletter and contact forms send `generate_lead`; the 404 and journal body carry the markers it looks for. The privacy page names the kinds of event whenever GA4 is on. Detail in `docs/agent/analytics.md`.

_2026-10-30: parity ignores an event's calendar stamp (PORTS card 211)._ The Event details block's `.ics` link carries a build-time `DTSTAMP`, so parity failed that page on every rebuild. Rule 7 (`scripts/lib/parity-ics.mjs`, PORTABLE) masks the value only; the event itself is still compared. `/styleguide/sections/` was recaptured once.

_2026-10-30: CI reads Node from `.nvmrc` (PORTS card 209)._ A repo-root `.nvmrc` pins Node 22.23.4 and every workflow's setup-node step reads it (`node-version-file`), instead of `node-version: 22`, which took whatever 22.x the runner image had cached and let one PR #267 build land on 22.23.3, below astro 7.4.4's floor. `engines.node` rises to `>=22.23.4` to match.

_2026-10-30: retire a stored field safely (PORTS card 208)._ `scripts/retire-fields.mjs` (PORTABLE) backs up every document still holding a field, drafts included, then unsets it under `--apply`, guarded on `_rev`; dry by default and production-gated like every `sanity-lib` script. First use: `showEDesign` came out of Site settings, `sectionVisibility`, the site settings query, the seed and the badge list. Nothing rendered it, and parity is unchanged.

_2026-10-30: neutral default copy (PORTS card 207)._ A fresh clone no longer reads like the interior-design build it was forked from: the home, about, process and contact fallbacks, the header and phone-menu button ("Get in touch"), the footer columns (Explore / More / Tools and guides, an empty module column draws nothing), the logo tagline, schema `initialValue`s, the journal and RSS fallbacks, the process-step drawings (a pencil and a check mark instead of a shopping bag and a sofa), the 404 page (no fallback photo from the old client's dataset; one column until the singleton has an image) and `public/llms*.txt` are labelled placeholders. Palette, fonts and logos were already neutral and are unchanged. The home page's words change, so the layout baselines were regenerated in CI.

_2026-10-30: stack refresh (PORTS card 204)._ astro 7.4.4 with `@astrojs/cloudflare` 14.4.3, the Sanity set on 6.21.0 (`@sanity/ui` 4.4.10, `@sanity/client` 8.14.1, `@sanity/astro` 3.6.0, `@sanity/visual-editing` 6.2.0), tailwind-variants 4 and every unpinned minor. wrangler stays 4.129, TypeScript 6, PrimeReact 10, unpdf 1 (Node 24 only). Checked with a real deploy to a throwaway Worker and the dev Studio on Windows.

_2026-10-28: a site's own cards on Studio Home (PORTS card 202)._ `kitConfig.homeRail` takes a list of components drawn under Is it live?, so a site can add a card to Home without editing the PORTABLE `HomeTool.tsx`. Empty by default; Home is unchanged.

_2026-10-27: wayfinding from first-baptist-auburn (PORTS card 191)._ Four opt-in Site settings pieces resolved by `src/lib/wayfinding.ts`: where-next rows at the top of the footer (`WhereNext.astro`, published-only via `published-links.ts`, current page via `page-path.ts`), phone menu groups with big display rows in `MobileNav.astro`, a compact footer style, and a sticky phone action bar (`ActionBar.astro`). Empty settings render byte-identical pages (parity 19/19).

_2026-10-27: every main page a page builder: Contact, Privacy and Journal (PORTS card 190)._

**Decision.** Ported from first-baptist-auburn. Each page's fixed piece (the form, the policy, the post list) became a block, and each singleton gained a `pageBuilder` so the editor can put sections around it and gets "Insert a saved section". Unlike About, an empty layout does not render a default section array: it draws the page exactly as before (same hero, same block component fed by the document), which is what lets a site take the card with no migration. Proved with `npm run parity`: contact, privacy and journal differ only in stylesheet link names (and four spaces of indentation in a text node). `scripts/main-pages-builder.mjs` fills a layout from the old fields when the editor should be able to rearrange. Old fields stay (rule 16). Privacy's required hero headline, date and body are required only while the layout is empty.
_2026-10-27: business facts typed once, open now, and hours changes that undo themselves (PORTS card 196)._

**Decision.** The non-church form of first-baptist-auburn's church facts. The address, phone, email and opening hours are typed once (Business info, Site settings) with `confirmed` flags, and every place reads them through `resolveBusinessFacts()`. A missing flag counts as confirmed so existing sites render as before; Auburn's strict reading is an option. "Open now" is worked out in the browser on `site.timeZone` with the same pure functions the build uses, because a static page cannot know when it is read, and the same script hides an expired hours change between rebuilds. Hours changes never edit the usual week (rule 15). The map is drawn, not embedded, so no map service loads and no CSP or consent change is needed. Detail: `docs/agent/business-facts.md`.

_2026-10-27: eleven small fixes from first-baptist-auburn (PORTS card 187)._ A body button that repeats the header button draws secondary (`cta-budget.ts`); an optional second header button (Site settings > Navigation); a custom page's menu and footer switches now add the page (`page-switches.ts`); `ctaHref()`, `publicPath()` and `linkableRows()` as shared helpers; the copy-email button is Astro and the Sonner toast region is gone; one accent box and one subhead box per block in the Studio (hidden, never removed); word breaks for site search between side-by-side buttons; and `OWN_NEWSLETTER` hides every newsletter screen for a site whose list lives elsewhere. No stored value moves; an untouched site only changes where a hero or band button repeats the header button.

_2026-10-26: popups, one at a time, with guard rails (PORTS card 170)._

**Decision.** A popup is its own document type (Content > Popups), not a style of Announcement, because it interrupts: the site shows one at a time (the newest started), it opens only after 4 seconds AND a quarter screen of scroll, it is remembered per visitor or per visit, and it must have an end date. A native `<dialog>` gives the inert page, Escape and focus return. With no popup documents nothing renders and no script ships. The logic is PORTABLE `src/lib/popup.ts`; page addresses come from each site's `SINGLETON_LIVE_PATHS`. Detail: `docs/agent/popups.md`.
_2026-10-26: an open Studio reloads itself after a deploy (PORTS card 179)._ A Studio tab opened before a deploy asked for a lazily loaded code file the new build no longer had and showed a raw "Failed to fetch dynamically imported module" inside a field. The boot page now catches that error, says "The Studio was updated", and reloads once after 2.5 s; a repeat within a minute offers a Reload button instead of looping. Sanity saves edits as they are typed, so nothing is lost.

_2026-10-26: an optional button left empty no longer blocks Publish (PORTS card 178)._ `ctaBlock` had `openInNewTab` `initialValue: false`, so a new block with an optional button carried a half-made button whose required text and link type blocked Publish. Text and link type are now required only once any part of the button is filled in, `CtaLink` draws nothing for an empty button object, and an empty closing-band button no longer takes the page's accent.

_2026-10-26: social links read by URL host (PORTS card 167)._

**Decision.** The editor pastes a link and the platform comes from its host, so a new account is never a code change or a dropdown choice, and a wrong pick can no longer show the wrong icon. The old dropdown stays hidden because rows hold it (rule 1), and it only decides the icon for an address the host table does not know. WhatsApp is the one platform with a rule on the address, because only an invite or number link opens a chat. Ported from first-baptist-auburn.
_2026-10-26: calendar files can skip or move one date of a repeating event (PORTS card 177)._

**Decision.** The exceptions live in `buildIcs` itself (`exdate`, `recurrenceId` on `IcsEvent`) rather than in each site splicing lines into the finished file, which is what first-baptist-auburn did first. Both are standard RFC 5545 properties, so a subscribed calendar keeps one series and changes only the date in question. Value types are checked against DTSTART and a bad combination throws at build time instead of shipping a file some apps reject. Events without exceptions are written byte for byte as before.

_2026-10-26: the builder kit: twelve smaller blocks, grouped templates, patterns as code (PORTS card 173)._

**Decision.** Ported from first-baptist-auburn and made generic: columns, a button row, a wide photo, fold-outs, tabs, a countdown, a dated notice, a timeline, a letter, event details, a schedule and photo cards, each a content block with a look (the notice draws its own band), no colour fields. Event details requires a typed place because the starter has no business address to fall back on; its calendar file is a `data:` link, so no route or file is published. Dates run on the new `site.timeZone`. Templates gain groups shown as "Group: Title"; patterns live in code and are seeded as drafts that are never overwritten. `withSiteGroups()` lets a fork add insert-menu groups without editing the base list. Auburn's hero "Photo behind the words" style was not ported: the starter's hero already draws its photo behind the words.

_2026-10-26: Playwright installs time out instead of hanging (PORTS card 70)._ Three docs-only PRs across the family sat 40 to 60 minutes in "Install Playwright system libraries" on 2026-10-26: the runner's Azure Ubuntu mirror fed a normal 30-second `install-deps` at 29 kB/s, and the workflows had no timeout, so a stuck apt could hold a required check for GitHub's 6-hour default. Each install attempt now runs under `timeout` (180s for `install-deps`, 360s for a full browser download), so a crawling first try is killed and the retry resumes the partial download; the step has `timeout-minutes` (8 and 15) and the Playwright job 30.

_2026-10-25: one accent button per page, named section anchors, a 404 with search, calendar files (PORTS card 158)._

**Decision.** The one-accent-button rule is the renderer's, not the editor's (rule 9): the first section that draws a primary button keeps it and the rest draw the secondary variant. Section ids come from the heading rather than a key map, so every site gets linkable sections with no data to keep; the cost is that a retitle moves the anchor, and a site that needs a fixed one pins it by block `_key`. The 404 search is a plain GET form, not the live panel, so it works without JavaScript and loads no Pagefind on an error page. The starter has no calendar, so only the `.ics` builder is ported; Auburn's gathering files are the reference wiring.

_2026-10-25: the phone menu on a native dialog, one dropdown model, header compaction (PORTS card 157)._

**Decision.** `MobileNav.tsx` (a shadcn Sheet island) is replaced by `MobileNav.astro` on a native `<dialog>`: the browser gives the focus trap, Escape, the inert page and focus return, so no Radix or React ships for the menu. Desktop dropdowns follow one model, so hover and click no longer fight. The header compacts past 64px and reopens only at 8px or less, with transforms only, so the page under it never reflows and the bar cannot shake near the top. Ported from first-baptist-auburn.

_2026-10-19: the Studio teaches itself: tours, clips, Quick update jobs as data (PORTS card 137)._

**Decision.** The card 106 tour becomes a spotlight engine whose steps are plain data in each site's `src/sanity/studio-tours.ts`, anchored to the kit's own `data-tour` hooks and to a short, documented list of Sanity selectors; a missing anchor centres the popover rather than failing, so a Sanity rename degrades a tour instead of breaking it. A welcome and a dated What's new open once per person from localStorage and open nothing when storage is blocked. Quick update gains six job kinds declared as data, so a site covers its weekly jobs without writing save code; edits write the published copy and any open draft together so they never drift. Guides play the site's own clips from a registry by key, poster first. The recorder and the screenshot script drive the local kit harness with writes refused and the avatar and names covered. Background music is optional, mixed at a quiet bed, and never committed: the repos are public and the track's licence is not theirs.

_2026-10-19: Home's Visitors card reads Google Analytics 4, and a Search Console card (PORTS card 136)._

**Decision.** No Google key in any site Worker: the studio's own Worker, studio-status, already holds the read-only
service account, so it gains a `SiteData` RPC entrypoint and each site binds to it (`SITE_DATA`, `SITE_DATA_KEY`). The
site builds the report bodies and maps the answers onto the same shape the Cloudflare source makes, so the card draws
either. `ANALYTICS_PROVIDER` picks the source; unset, Cloudflare wins when it is set up, so no existing site moves.
GA4's own AI Assistant channel feeds the AI assistants group, with the source names as a fallback. Search Console is
its own card under Visitors, hidden until set up, reading 28 days that end three days ago because Google's search
figures lag. A refused key says "finish connecting Google" and nothing more. The in-Worker JWT sign-in, built first,
stays as a tested optional fallback for a site outside the studio's account. Fixtures, a mock binding and a throwaway
key in the tests; nothing calls Google.

_2026-10-19: Home's banner look is a style slot, not site CSS (PORTS card 135)._

**Decision.** Five sites restyled Home's banner with CSS files that selected the kit's class names and Sanity's `data-ui` markup, so a kit rename would have switched their looks off without a failing test. The look is now data in `kitConfig.homeBanner.style` (eyebrow, greeting, title, the button's shape and colours, the background, the motif's place, a stamp), checked for contrast and for anything that could break a stylesheet, and the only markup a site may select is a short documented set (`data-hb-part` names, `data-hb-*` attributes, `--hb-*` variables) that a unit test holds. It lives in `kit.config.ts` beside the banner's other fields, not in `brand.config.json`, because a banner's fonts and button are not devices the whole Studio shares and a TypeScript type catches a wrong key. With no style set the banner is unchanged. The five sites' rules are written as migration recipes in studio-kit.md.

_2026-10-19: a "How to" beside fields, and icons on every field group (PORTS card 134)._

**Decision.** A field the guides config names (by field name, or by schema type) gets a quiet "How to" chip after its
description that opens that Site Guide section in a dialog; every other field is left exactly as Sanity draws it, and
the lookup is cached so the form does not slow. Field-group tabs take their icons from `brand.config.json` alone. The
branded heading inside the sign-in card stays undone: sanity 6.19 offers it only through a custom auth store, which
loses Sanity's own expired-session and CORS screens.

_2026-10-19: Studio polish, Home's ways-in tiles (PORTS card 133)._

**Decision.** Home's job tiles use a 260px minimum so the dashboard column holds three across at most, and a tile's art sits top left beside its title instead of floating at the middle. A title wraps to two lines, not three.

_2026-10-19: real Studio screenshots in the Site Guide, with a per-site shot registry (PORTS card 130)._

**Decision.** A guide asks for a picture by key (`{ kind: 'shot', key: 'publish-button' }`) and each site's own registry,
`src/sanity/guides/shots.ts`, says what that key shows there: a real capture of its Studio, cropped, with the avatar and
any personal name covered, and the numbered stones, rings and arrows laid on the real controls in percent of the picture.
The guide text stays portable and site-neutral; the images and coordinates are per site. A key with no entry falls back to
the wireframe drawing. On a phone the picture scales to the column, the strokes scale with it and the stones shrink so they
do not hide what they point at. The registry is unit-tested for files, alt text and marks inside the picture.

_2026-10-19: the Studio design pass, part two: Home, Post a photo, the tour, the splash and offline page (PORTS card 132)._

**Decision.** A finished step is laid only in the calm mark colours (`look.calm`), so "On the website" is never the
warning colour, and a step not yet done is the same hand-laid stone outlined in its colour rather than a circle. Home's
ways in are tiles with the colour edge and the site's art; Coming up rows carry a date on a stone; Recent edits and
Pick up rows carry the type's art; Visitors is a display-font figure over bars in the calm colours; the newsletter and
RSVP cards match. Post a photo is a three-stone path, the tour has a stone trail and a lettered banner, the splash lays
the path while the Studio loads and the offline page shares it (with the last stone not yet laid). `restore` is a
meaning of its own. The Section Look radio draws each look as a small section in the site's devices. The last kit spinners are the
laid-stones loader.

_2026-10-19: every Studio surface in the design language, first pass (PORTS card 131)._

**Decision.** The Studio's middle now draws in card 128's language instead of plain @sanity/ui. Tool headings carry the
site's rule, art and display type; Home's cards are white cards with a marker and a display-font title; findings are
white cards with their severity along the left edge, grouped "Needs doing / Worth a look / Good to know", with an
all-clear that lays three stones over the motif; the weekly checklist is a path whose stones are the checkboxes; "Is
it live?" and the navbar line are three stones (Saved, Building, On the website); Quick update has art tiles and a
done screen that shows the path laid so far; a prayer request in Messages is a gentle sky callout. The pieces are
presentational (`kit/ui/surfaces.tsx`) so a dev-only bench can draw them with made-up data. The kit stylesheet now
goes into the page once instead of once per card. Severity is always words as well as colour; every new colour pair
is in the contrast gate.

_2026-10-18: the Studio's design language and a redesigned Site Guide (PORTS card 128)._

**Decision.** The Studio now has a small design language the site's brand drives: a marker, a stone shape, a connector,
three callout hues, a motif and optional lettering, set in `brand.config.json` `studio.look` and resolved to light and
dark tokens that hold AA text and 3:1 marks. The shared pieces live in `src/sanity/kit/ui/` for later surfaces. The Site
Guide is redrawn in it: a banner and a featured "Start here" on the index, a rule and marker per section, stones for
steps, and note, tip and careful callouts, with annotated screenshots available. Callout markers keep the brand's true
hue and take a darker outline for contrast (a first pass darkened the fill and the gold went brown). Guide icons are
meanings now, not emoji.

**Why.** The guide is what editors read most, and it read as documentation pasted into a form. A vocabulary also stops
each new surface rebuilding its own look.

**Left open.** Real screenshots for GuideShot, art for guide meanings with none, a signed-in look at the navbar status
line, and the next card's roughly twenty surfaces (`docs/PENDING.md`).

_2026-10-18: the email backbone: one sender, a newsletter with double opt-in, RSVPs (PORTS card 127)._

**Decision.** Everything the site emails now goes through one module (`src/lib/mail-send.ts`) with two providers
behind it, Cloudflare Email Sending and Resend, picked by a Worker setting; with neither, every piece says "not set up
yet". The contact form sends the same message through it. One D1 database (`CONTACT_DB`) now also holds newsletter
subscribers (address, status, timestamps only), the send log with a per-person claim that makes a second send to anyone
impossible, and RSVPs. A Newsletter document is sent from the Studio ("Send a test to me", "Send to everyone", in
batches); an RSVP section on any page takes replies with capacity and a waiting list decided in one SQL statement, and
the Studio's RSVPs tool lists them with a CSV download. A provider-hosted list was weighed and left out: one more
account and a second home for people's addresses.

_2026-10-18: section looks and a photo viewer (PORTS card 124)._

**Decision.** Editors can pick a section's look instead of a colour. The five content blocks (text, image + text,
gallery, quote, video) carry a `look` radio: Standard follows the page rhythm, Quiet is always the plain page, Feature
is the brand's deep band with light text. SectionRenderer's cadence resolves the look with the neighbours in view, so
the page still alternates and two dark bands never touch; every surface is a measured AA pair. Rule 9 now allows that
one enum and still forbids free colour fields, and the gate test says so. Unset means Standard, so no page moved
(parity). Gallery photos and journal post photos now open a full-screen viewer (native `<dialog>`, no dependency):
caption and position, arrows and swipe, Escape, a focus trap and focus return, reduced motion respected, and with
JavaScript off each photo is a link to the full-size picture. A Squarespace-style free background picker was weighed
and left out: it is how a site drifts.

_2026-10-18: the Studio on a phone, "Post a photo", and earlier versions from the nightly backups (PORTS card 125)._

**Decision.** `/studio` installs to a phone's home screen: its own manifest (`/studio/manifest.webmanifest`, scope
`/studio/`, standalone, the site's name and icons plus a padded maskable one, the Studio's navy and paper) and a small
service worker scoped to `/studio/` that keeps only the hashed code files, icons and an offline page ("You're
offline"). It never stores a Sanity answer, a login or anything from `/api/`, and fetches the boot page fresh every
time. Quick update gains "Post a photo": camera or gallery, a required description, into a gallery on any page or a new
post, saved as a DRAFT only (the editor presses Publish), with the photo redrawn smaller and without its EXIF location.
Every document gains an "Earlier versions" panel that reaches the last 14 nightly backups: the Worker
(`/api/studio/earlier-versions/`, same origin, a signed-in editor, rate limited) starts `restore-doc.yml` with the
existing deploy token, CI decrypts and either lists which fields differ (names and list lengths only, because public
run logs are public) or writes ONE draft after a dry run, with `NCS_PRODUCTION_WRITE` on that one step. Weighed and
left out: decrypting in the Worker (it would need the passphrase and a backup can exceed a Worker's memory), and a
network-first-with-timeout shell (a stale boot page can point at code a later deploy removed).

_2026-10-18: visitor site search and share buttons (PORTS card 126)._

**Decision.** Sites can switch on search (`site.search.enabled`, off in the starter). Pagefind 1.5.2, pinned as a
devDependency, indexes the built HTML straight after `astro build`, main content only, skipping noindex pages; the
index ships as static files under `/pagefind/`. A search button in the header and a row in the mobile menu open a
native dialog styled from the theme tokens, with type filters, dates and sermon passages, keyboard movement, a live
result count and friendly suggestions when nothing matches. Nothing loads until search is opened. Share buttons
(Facebook, X, email, copy link, and the phone's share sheet) are plain links with no third-party code. Pagefind's own
UI was left out: heavier, its own look.

_2026-10-18: writing help, "Before you publish" and AI visitors in the Studio (PORTS card 123)._

**Decision.** Three editor features that hosted site builders now ship. "Suggest" buttons under the Google
description, photo description and summary fields, and "Improve this paragraph" in rich text, ask a new Worker route
(`/api/studio/ai/`, guarded like deploy-status, an hourly limit per person) that calls the Claude API with a plain fetch
in the site's own voice; the editor accepts, edits or ignores every suggestion, and nothing is written or published by
it. Without the `ANTHROPIC_API_KEY` secret the buttons do not appear. A "Before you publish" document panel shows the
Checkup's findings for the open document as it will be once published, by running the Checkup's own rules with the
draft swapped in, with a "Show me" per field; it blocks nothing. Two new Checkup rules: example text left from a page
template, and stale or template `llms.txt` files. The Visitors card gives AI assistants (ChatGPT, Perplexity, Copilot,
Gemini, Claude and others) their own source group with a week-on-week count. No new dependency.

_2026-10-18: hidden pages, password pages, and link and heading checks in the Checkup (PORTS card 122)._

**Decision.** "Hide this page from Google and the menus" now also keeps a page out of the menus, the menu picker and
site search. Password pages are a separate type, `privatePage`, stored under a private id path because the dataset is
public (a password on an ordinary page would leave its words readable over the API), served by a server-rendered
route with a hashed password, a signed cookie and a rate limit, and never built. The Checkup gained dead external
links (from the weekly link check), internal links to missing pages, skipped headings, vague link words, long Google
text, pages nobody can reach, and private-page guards. Detail and the security note: `docs/agent/private-pages.md`.

_2026-10-18: custom code, safe by default (PORTS card 121)._

**Decision.** Editors can paste a widget (a countdown, a sign-up gadget, a map, something an AI wrote) into the block
now called "Custom code or embed". Pasted code runs in its own box by default: an `srcdoc` iframe sandboxed without
`allow-same-origin`, so it gets an opaque origin and cannot read the site's cookies or localStorage, where the
embedded Studio keeps a signed-in editor's session, or touch the page. The box sizes itself (a height message the
parent checks by source, origin and shape, then clamps), and a base stylesheet gives it the site's fonts and light
colours. Before this, embed code was `set:html` straight into the page. Two deliberate opt-outs keep that power for
trusted providers: a "Runs directly on the page" switch on the block, and "Code on every page" in Site settings (head
and end of body, never on /studio or /preview). The Checkup lists both while they are in use. Field names are
unchanged (rule 1); `runsOnPage`, `headCode` and `bodyEndCode` are new. The "not both URL and code" check now reads
the block (`context.parent`) instead of the document, so it finally fires. A full CSP was weighed and left for later:
it would not stop same-origin script reading localStorage, which is the actual risk here.

_2026-10-18: the Studio's edges: its own /studio page, the site's words, a wordmark (PORTS card 120)._

**Decision.** The site now owns `/studio` (`src/pages/studio/index.astro`) instead of @sanity/astro's page from
node_modules: the site's title and icons from the first byte, the Studio's own paper or dark ground (no white flash),
and a plain HTML splash with the mark and the name in the brand font that React replaces when the Studio mounts.
astro.config drops `studioBasePath` and serves the `sanity:studio` config module itself (`studioConfigModule()`); React
is still @sanity/astro's hash-routed component, so deep links are unchanged. `applySiteFavicon` is no longer called.
The sign-in card gets the site's subtitle, and Sanity's signed-out notice and user-menu labels the site's words
(`i18n.bundles`), with a test that each reworded key still exists in the installed sanity. The site's wordmark sits
beside the square icon in the navy bar (root-level navbar middleware, hidden under 600px). A branded heading through a
custom `auth` store was weighed and left out: Sanity uses a custom store as-is and drops its own expired-session and
CORS handling.

_2026-10-18: Studio icons by meaning, and a picture on every list row (PORTS card 119)._

**Decision.** Every icon in the Studio is now named by what it means (service times, giving, scripture, pages...),
and a site can draw any meaning with its own brand-kit art, shown exactly as drawn. The same icon then appears on the
document type, its desk item, its field-group tabs, the create menu and the tools in the phone sidebar. Every list row
has a picture: the document's own image, else the type's icon on a small square of the brand's tint that suits light
and dark. Subtitles say the date and status in plain words. Which type means what lives in brand.config.json, so a
fork adds a line, not code. A unit test fails when a new document type has no icon or no preview. No new dependency.

_2026-10-18: Home's welcome becomes a branded banner (PORTS card 118)._

**Decision.** The plain header at the top of the Studio's Home is now a banner in the navbar's deep brand colour,
like the dark welcome banner on the family's WordPress dashboards: the date, a greeting with the editor's name in the
site's accent, the site's name in the heading font, the reassurance line, and "View the website". It reuses card 116's
chrome theme, so it matches the top bar exactly and its text contrast is already gated. Each site dresses it from
`kitConfig.homeBanner`: its mark (on a light disc, or a reversed mark bare), a decorative strip along the foot, and
optionally part of its name in its own display lettering. Colours that would not read on the banner are dropped by
the kit, not left to the config. No new dependency, no animation.

_2026-10-18: the Studio's safety net (PORTS card 117)._

**Decision.** Four tools modelled on what the Theology Matters WordPress admin gives its editors. A morning GitHub
issue "What changed on <date>" from `change-note.yml` (read token only; quiet days post nothing). "Share a preview":
a private draft link for one page that expires after 1, 3, 7 or 14 days and can be stopped, signed with HMAC under a
Worker secret and checked against a share record on every load, never a Sanity token in the URL and never draft mode.
A Messages tool over the forms' D1 tables with New / Needs a person / Replied / Spam stored in D1, prayer requests
reduced to "one arrived", nothing personal in Sanity. Sortable table panes beside the normal lists. Built first for
first-baptist-auburn.

_2026-10-18: the Studio reads as the site's own admin (PORTS card 116)._

**Decision.** The Studio opens light by default on a warm paper (`studio.paper`, else the site's light background
warmed toward cream), with greys re-hued to match at Sanity's own luminances, a navbar in the brand's deep colour
(`studio.chrome`, else `--color-primary-dark`) drawn by its own dark theme, the brand's radius, and the brand's fonts
actually loaded (`src/sanity/studioFonts.css`, written by apply-brand; a one-weight display face is never faked bold).
Portable Text body, headings and quotes are edited in the site's fonts at a reading size through each style's
`component` (`withEditorTypography`). Solid status buttons (Publish, Delete) sit one step deeper in light mode so
their labels read at AA. Everything stays `@sanity/ui`'s `buildTheme`: no new package, `@sanity/themer` not needed.
The colour gate now checks text, muted text and solid buttons in every tone, both schemes, Studio and navbar.

_2026-10-18: the Studio Home dashboard (PORTS card 115)._

**Decision.** Home now matches the WordPress staff dashboard: a dated greeting, "Coming up" (scheduled drafts, soonest
first), a Fix-it list naming each page with an Edit button (the Checkup's own rules, now returning per-page items),
visitor numbers from Cloudflare Web Analytics through a signed-in-only Worker route (`/api/studio/visitors/`, a
read-only token as a Worker secret), a config-driven "Your pages" map, and a "Watch how it is done" row for guide videos
that hides itself until a guide has one. Charts are plain SVG; no new dependency.

_2026-10-18: the Studio remembers (PORTS card 111)._

**Decision.** For an editor alone on Sanity's free plan: a failed deploy now says "The last update didn't go through"
with Try again (`/api/studio/deploy-status/`, GitHub token on the Worker, Sanity session check), and `deploy.yml`
opens a `deploy-failed` issue so someone really is told; "This week" jobs can be ticked by hand (one `studioWeek`
document per week) or by the Checkup being clear; a Quick update tool for phones; empty desk lists that explain
themselves; and `scripts/restore-doc.mjs` to put one document back from a nightly backup as a draft. `publish-due.yml`
reads `SANITY_API_WRITE_TOKEN` and starts a deploy after it publishes. Built first for first-baptist-auburn.

_2026-10-17: a text hero keeps its buttons; default copy is clean (PORTS cards 105 and 104)._

**Decision.** The text hero (no photo, or the editorial variant) dropped its CTAs, so an unseeded home had no buttons; it now
renders them under the heading. The default copy's mis-encoded em-dashes are gone (a comma and a colon), and the
default-sections test fails on any em-dash or mis-encoding in default copy. render-og's header comment points at
`scripts/og-theme.mjs` instead of saying apply-brand rewrites its DEFAULTS.

_2026-10-17: a reskinned fork keeps working (PORTS card 104)._

**Decision.** Four starter bugs that First Baptist Auburn's first reskin hit, fixed at the source. The richText and
imageText defaults named their heading `headline` (the blocks read `heading`), so default headings never rendered; a new
`default-sections` test fails on any default field a block's schema lacks, and found a fifth (the spacer's `size`).
CtaLink ignored a default button's `href`, sending every built-in button to /contact/. The layout gate demanded the
default layout, failing any fork that picks one; it now checks the config names real values and `src/data/layout.ts`
matches. apply-brand wrote the brand into the PORTABLE `render-og.mjs`, so every reskinned fork drifted; it now writes
`scripts/og-theme.mjs`, which the OG generators pass as renderOg's `theme`.

_2026-10-17: Sanity phase 2, `@sanity/ui` 4 and `@sanity/icons` 5 (PORTS card 103)._

**Decision.** The family leaves the phase-1 pin (`sanity` 6.9.1, `@sanity/ui` 3.5.4) for `sanity` 6.19.0, `@sanity/ui`
4.4.9, `@sanity/icons` 5.2.3, `@sanity/client` 8.9.0 and `@sanity/visual-editing` 6.1.3, so the richer Studio admin is
written once, on current Sanity, instead of against a pin it would have to be ported off. Starter first; each site follows
in its own PR. Studio code: `space` to `gap` (47), `Grid columns` to `gridTemplateColumns`, `Badge mode` dropped,
`Menu*` and `useToast` to their subpaths, every icon to `@sanity/icons/<Name>` (scaffold markers carried onto the new
lines), and `react/compiler-runtime` added to `optimizeDeps.include` so the dev Studio hydrates. Verified: one
`@sanity/ui` and one `@sanity/icons` on disk, one `errors.md#` chunk, typegen, check, build, 692 unit tests, 120
Playwright tests, parity 12/12 after recapturing `studio` (the new `@sanity/ui` stylesheet link), and a signed-in Studio
plus Presentation in a real browser against first-baptist-auburn's project.

_2026-10-17: the scaffold prunes the Lighthouse, smoke and uptime route lists (PORTS card 100)._

**Decision.** Removing a capability no longer leaves its pages in `lighthouserc.json`, the deploy smoke loop, the uptime loop
or the journal's empty-state link (First Baptist Auburn edited all four by hand). The scaffold walks `.github` YAML, the two
loops read a marked `ROUTES` variable, the journal link is a marked block, and `lighthouserc.json` is pruned of URLs whose
page files the run deletes. Verified: a real `--remove services,process,testimonials --write` passes typegen, check, build,
unit tests and check:links with no leftover reference. Closes PENDING item 14.

_2026-10-17: scaffold markers stay out of PORTABLE files (PORTS card 99)._

**Decision.** First Baptist Auburn's fork found two scaffold gaps: `/styleguide/layouts` imported `TestimonialCard` and
`JournalCard` unmarked (removing `testimonials` broke `astro check`), and the PORTABLE `audit-studio.mjs` carried line
markers, so every trimmed fork drifted from the starter. The wall is marked, the audit map unmarked, and a scripts test fails on
any scaffold marker in a PORTABLE file. Verified: gates green, and a real `--remove testimonials,journal --write` builds.

_2026-10-17: date labels do not depend on the build machine's timezone (PORTS card 98)._

**Decision.** Every build-time date label goes through `formatDate()` in `src/lib/format-date.ts` (PORTABLE). Seven
components and pages called `toLocaleDateString` with no `timeZone`, so a local build in US Eastern rendered a Sanity `date`
of 2026-01-15 as "January 14, 2026" while CI (UTC) rendered the 15th. Date-only values now always keep their calendar day;
full datetimes format in UTC, because the starter has no site timezone setting and UTC is what production has always built
with, so live output does not move. Studio preview subtitles stay in the editor's zone. Verified: parity 12/12 with builds under
`TZ=America/New_York` and `TZ=UTC`, `check`, `build:full`, `test:unit`.

_2026-10-17: astro 7.4 with `@astrojs/cloudflare` 14.4.0 (PORTS card 97)._

**Decision.** `astro` ^7.4.0 and `@astrojs/cloudflare` 14.4.0 exact, together (14.4.0 peers `astro ^7.4.0`). `wrangler` stays
~4.129.0; the adapter's newer `@cloudflare/vite-plugin` nests its own wrangler 4.151 for prerender only. Lockfile: 45 version
moves, all in the astro, adapter, vite, rolldown, shiki and workerd subtree, plus 118 nested duplicates collapsed. Rendered HTML
of all 12 parity pages identical apart from Astro's island bootstrap script, which the new minifier writes 3 bytes shorter
(`{...;return}try` becomes `...;else try`). Verified: typegen, build, `astro check`, lint, unit and scripts tests, format,
links, `wrangler deploy --dry-run`, and `wrangler dev` in Chromium at 375 and 1280 in light and dark with `/studio` mounting.
Not verified: a real deploy (see PENDING item 4).

_2026-10-15: GA4 skips automated browsers (PORTS card 96)._

**Decision.** `GoogleAnalytics.astro` gains rule 4: it does nothing when `navigator.webdriver` is true or the user agent matches
`HeadlessChrome|Lighthouse|PTST|GTmetrix|Speed Insights`. FRT's property took 194 test "visitors" in one day of Playwright and
Lighthouse runs against production; card 58's hostname rule cannot stop that because the hostname is the real one. Fails open for
real browsers. Site branches `chore/ga-skip-automated` are pushed without PRs; open them after this merges.

_2026-10-13: the planned major stack upgrade (PORTS card 94)._

**Decision.** `astro` 7.3.8 with `@astrojs/cloudflare` 14.3.4 (14.2.4 imports an export astro 7.3 removed), `wrangler` ~4.129.0
(the adapter peers >=4.125.0; 4.126 and up bundle a miniflare 5 alpha), `@astrojs/react` 7, `@astrojs/mdx` 8, `motion` 14,
`@portabletext/react` 8, `eslint-plugin-astro` 3, `prettier-plugin-astro` 1 (60 `.astro` files reformatted in a separate commit, built
HTML identical), `cloudflare/wrangler-action` v4. `primereact` is deliberately held at 10.x: v11 is a rewrite under a licence-key
licence and nothing renders it. Sanity and react unchanged. Verified: build, `astro check`, lint, unit, the Chromium e2e suite, a
real `wrangler deploy` to a throwaway Worker, `astro dev` cold, `/studio/` mounting in a real browser. Visual baselines were not
touched (the suite runs on Linux CI only).

_2026-10-13: SanityImage's srcset ladder gains 160, 240 and 320 and drops steps below the smallest `sizes` slot (PORTS card 93)._

**Decision.** Measured on presacademy and mas-monograms: the ladder started at 400w, so small slots (presacademy's 112px course thumbnails) downloaded the 400w file, 1.4 to 2x the bytes they needed. The ladder is now `[160, 240, 320, 400, 600, 700, 800, 900, 1200, 1600, 2400]` in `src/lib/imageLadder.ts` (new, pure, with `imageLadder.test.ts`), and `SanityImage.astro` calls `buildLadder(width, sizes)`. When `sizes` is passed and readable, steps below 75% of its smallest slot are dropped. A slot that needs 400px or more picks the same candidate as before (asserted in the test against the old ladder). `SanityImage.astro` is marked "Foundation, edit with care", not `PORTABLE`, so `sync-check` does not gate the site PRs; each site's copy carries its own extras and gets the same three-line change. **Status.** Starter in this PR; presacademy, mas-monograms, reid-design-site, stonesteps-50k and fbcm take it in their own PRs (live before/after bytes on card 93).

_2026-10-13: one text/picture split on every band, and `scripts/measure-columns.mjs` (PORTS card 91)._

**Decision.** Ported from stonesteps-50k PR #31. The starter's text-plus-picture bands each declared their own grid (equal
halves, 1fr/1.2fr, 1fr/1.1fr, a 50/50 hero that ignored the content column), so the seam between words and picture sat in
four places and the split hero's text did not start on the column edge. `globals.css` now has `--split-text: 1.1fr`,
`--split-media: 0.9fr` and `--split-gutter: var(--spacing-l)` on `:root`, `.split` and `.split--media-first`, and the split
hero builds five tracks from the same variables. `ImageText`, `FounderSection`, `StorySection`, `ServiceAreaSection` and the
404 use it, at `lg` rather than `md`, so a tablet stacks instead of showing a half-width picture. Nothing is a pixel value:
the numbers come out of the 82.5rem container, the `px-m` gutter and the spacing scale (text 651, picture 533, seam at 723
at 1280, against Stone Steps' 656, 536 and 720). Stone Steps' rules about centred objects have no counterpart here, because
the starter's pictures are full width and its headings left aligned.

**The instrument.** `scripts/measure-columns.mjs` (and the pure `scripts/lib/column-alignment.mjs`, with its test) reads each
section's heading and each two-column band with `getBoundingClientRect` and reports the column edge and the seam per page. On
the layouts wall at 1280 the seams went from 678, 678 and 640 (spread 38px) to 723 on all three, and the hero text from x=0
to the column edge at 24. `/styleguide/layouts/` gained a `split-bands` region so a no-Sanity build has bands to measure. Five
baselines move, regenerated in CI: `hero-split-1280.png` and the four 1280 shots below it that the taller or shorter hero shifted by a pixel (`hero-editorial`, `cards-standard`, `cards-outline`, `cards-soft`). Four lessons from doing it: the `grid`
fallback (any two-track grid with a picture) is what makes the BEFORE number measurable on a site without `.split`; a band's
first heading can sit in the second column, so the edge rule judges a band by its outer edge; Git Bash rewrites `--paths /`
unless `MSYS_NO_PATHCONV=1`; and `.split` is unlayered, so a `gap-*` utility on the same element silently loses.

_2026-10-09: internal links end in a slash (PORTS card 89)._

**Decision.** `astro.config.mjs` sets `trailingSlash: 'always'`, matching the canonical tags and the sitemap. Before this, every internal link was written `/about`, Cloudflare answered each one with a 307, and Search Console reported "Page with redirect". Hand-written hrefs now carry the slash; links built from Sanity data (nav, footer, CTA blocks, Portable Text link marks, `/journal/<slug>` queries, JSON-LD urls) go through `withTrailingSlash()` in `src/lib/href.ts`. `/api/contact/`, `/api/draft-mode/enable/` and the other SSR URLs use the slash form too. Built-HTML check: 135 of 231 internal hrefs lacked the slash before, 0 after.

_2026-10-04: `scripts/measure-tap-targets.mjs` skips closed `<details>` content (PORTS card 83; closes `docs/PENDING.md` item 13 in the starter)._

**Decision.** Content inside a `<details>` without `open` is not rendered, but Chrome still reports its geometry, so the scan listed it as under 44px and its hit test landed on whatever lay underneath (mas-monograms `/style-gallery/`: 68 false stolen taps from a closed mobile filter panel). The script now checks `details:not([open])` on every ancestor at scan time, nested included, and skips the element unless it is that details' own `<summary>` (always measured). `--include-closed-details` is the opt-out. Hidden, `display: none` and `visibility: hidden` were already skipped and are untouched; sticky-element inflation, inline exemption, the stolen-tap test, flags and output format are unchanged. A fixture before/after (3 under 44px and 6 stolen, then 2 and 0, the 2 being undersized summaries) and the starter's own 8 routes (0 before and after) are on card 83. `scripts/lib/measure-tap-targets.test.mjs` is the new starter-only test (skips without Chromium). The file is `PORTABLE`: presacademy, mas-monograms and nixoncreativestudio resync by overwrite.

_2026-10-04: cards 82 and 83 learned from three more ports (presacademy #61 and #62, mas-monograms #72, nixoncreativestudio #90). Docs only._

**Decision.** Matrix cells for presacademy, mas-monograms and nixoncreativestudio set to `yes` on both cards, each read from its merged PR (all merged 2026-10-04). Card 82 gained the three site shapes (`.tap-44` and `.check-44`, redrawn native controls, `pointer: coarse` real boxes) and the rule for choosing between them; card 83 gained six lessons: the TOTAL is inflated by sticky elements, scan the live site after deploy, closed `<details>` false positives, Git Bash `MSYS_NO_PATHCONV=1` and per-scan server restarts, native controls cannot carry a hit area, and the footer growth that moves `visual` baselines. **Open.** PENDING item 13: teach `measure-tap-targets.mjs` to skip closed `<details>` content (a PORTABLE change, so not in this PR). fbcm has no matrix column; its PR #36 stays recorded as before. No `PORTABLE` file changed.

_2026-10-03: the starter now passes its own 44px tap scan at 390px (PORTS cards 82 and 83; closes `docs/PENDING.md` item 12)._

**Decision.** Card 83's first reading listed 6 footer links under 44px on every route and 16 on `/contact/`. Fixed by shape, not by one trick: footer column links are stacked rows about 28px apart, so a 44px invisible hit area would overlap neighbours; they take real row height (`min-h-[44px] min-w-[44px]`, lists lose `space-y-2`). The bottom-bar links and "View larger map" are standalone and underlined, so they take card 82's `.hit-44` hit area (added to `globals.css`, no layout shift). The contact form's inputs, selects, textareas and Send button took `min-h-[44px]` because they are visible controls. **Measured.** `scripts/measure-tap-targets.mjs` at 390px over `/`, `/services/`, `/contact/`, `/about/`, `/faq/`, `/journal/`, `/privacy/`, `/process/`: 58 under 44px to 0 (3 inline-in-sentence links exempt, 0 stolen taps). **Cost.** The footer is about 16px taller per link on a phone and form controls are 2 to 4px taller. No `PORTABLE` file changed.

_2026-10-03: cards 82 to 85 from the Impeccable audit fixes, and `scripts/measure-tap-targets.mjs` (PORTS cards 82 to 85)._

**Decision.** Four things the audit PRs on reid-design-site (#113), fbcm (#36) and stonesteps-50k (#77) proved became cards, written from their merged diffs: the invisible 44px hit area (82), the 390px tap-target scan (83, the only PORTABLE file, generalised from fbcm's original: default `--paths` is `/`, wording no longer names fbcm's class), the Linux-runner font-swap layout-shift trap (84) and the MapLibre 6.x `setMissingStyleImageResolver` rule (85, guidance only: no site but stonesteps-50k has MapLibre). **Found while checking:** the scan run on this starter's own build lists 6 footer links under 44px on `/`, and 16 targets on `/contact/`; logged as PENDING item 12, not fixed here. The small-text scan the brief mentioned is stonesteps-50k's and is not on its `main`, so it is not in the script.

_2026-10-03: card 81 rolled out, and what it did not fix (PORTS card 81 row note)._

Presacademy and stonesteps-50k resynced the script. Live check beforehand: both sites served the starter's interior-design `llms-full.txt` (stonesteps even listed a "Consultation, $150" price). The resync fixes the site name and URL only; the script still reads the starter's content types, so on a different kind of site it writes a stub. Stonesteps-50k's files were hand-written from its live pages and verified; presacademy's `llms-full.txt` was removed because its content is still seed data. Docs only in this repo.

_2026-10-03: `generate-llms-full` reads site identity from the brand config, `audit-studio` reads shared field consts, promoted from fbcm (PORTS card 81)._

**Decision.** fbcm un-marked its two scripts (PR #31) but left two generic fixes in them. (1) `generate-llms-full.mjs` fell back to the literal 'Studio Starter' and 'https://example.com' when SITE_NAME / PUBLIC_SITE_URL were unset, so a fork with a filled `brand/brand.config.json` still published the starter's name and a dead domain (presacademy, stonesteps-50k and 2ndpreschicago all have exactly that committed in `public/llms-full.txt`). Identity now resolves env, then `brand.config.json`, then today's placeholders, in `scripts/lib/site-identity.mjs`; fbcm's exit-if-missing is NOT promoted (a missing config behaves as before, with one `[warn]` line, exit 0). (2) `audit-studio.mjs` check 3 did not see fields declared as `const eyebrow = defineField(...)` and spread into several types, so it flagged every stored value of them; `scripts/lib/shared-field-consts.mjs` reads them. Both pieces are pure functions with unit tests. Church-specific parts of fbcm's copies (`/post/` links, `travelFees`, contact fields, the structuredInUse rule) stay in fbcm. Site resync order: starter merges first, then site PRs (rule in `.claude/rules/library-of-record.md`).

_2026-10-03: `sync-check` skips `_worktrees/` folders (PORTS card 80)._

**Decision.** The walker skipped `worktrees` (so `.claude/worktrees`) but not `_worktrees`, the studio's own worktree folder, so a local run in any checkout with a live worktree counted every marked file twice (fbcm: `86 same, 0 drifted, 86 missing in starter (172 checked)`) and buried real drift. Added `_worktrees` to `SKIP_DIRS` by exact name and a regression test (`scripts/lib/sync-check-skip-dirs.test.mjs`, run by `npm run test:scripts`). CI never saw it (a fresh checkout has no worktrees). Merging turns every site that enforces `sync-check` against live starter `main` red on `build` until it resyncs the file: presacademy, reid-design-site, mas-monograms, nixoncreativestudio. stonesteps-50k and fbcm only self-check; wcp and 2ndpreschicago are archived.

_2026-10-03: cards 77 to 79 rolled out to the sites, matrix rows 74 to 79 updated._

Presacademy (#57), reid-design-site (#108), mas-monograms (#69) and stonesteps-50k (#73) re-synced the marked `preview-morph`, `preview-stega` and `redirects` copies after the starter merge (mas carries no redirects file); fbcm resynced cards 75 and 76 (#33). Each site PR was held as a draft, red on the sync-check enforce step, until starter #70 merged, then re-run green. Docs only in this repo; no code or behaviour change.

_2026-10-03: redirect destinations keep `?query` and `#fragment`, promoted from fbcm (PORTS card 79)._

**Decision.** `buildRedirectMap` normalized the destination with the source's rules, which drop the query and fragment, so `/visit#accessibility` shipped as `/visit` (25 of fbcm's 42 targets were wrong). Promoted fbcm's `normalizeRedirectTarget` and its ten tests byte for byte; the self-redirect guard now compares paths so `/a -> /a#top` is still caught. Sources are unchanged, so no redirect key moves. Same site-CI caveat as card 77, for presacademy and reid-design-site.

_2026-10-03: `RUN_SOURCE` is exported from `preview-stega.ts` (PORTS card 78)._

**Decision.** fbcm needed the stega-run pattern in a site module and exported the existing private constant rather than copy a regex that must match the decoder exactly. One keyword, no behaviour change, promoted byte for byte. Same site-CI caveat as card 77: presacademy, reid-design-site and mas-monograms mark this file and go red until they re-sync.

_2026-10-03: the preview morph keeps reveal state, promoted from fbcm (PORTS card 77)._

**Decision.** The preview morph synced `class` to the server's HTML, which never has the classes run-once observers add after load (`is-visible`, `is-revealed`, `is-staggered`), so any draft edit re-hid revealed content until a full reload; fbcm hit it on 2026-09-26 and fixed it with a `CLIENT_STATE_CLASSES` keep-list. Promoted byte for byte with its test. **Not backward compatible for site CI:** presacademy, reid-design-site and mas-monograms carry marked copies and enforce sync-check against live starter `main`, so their `build` goes red until each re-syncs (the card's table). Shipped in a separate draft PR for that reason.

_2026-10-03: the visual suite's webServer timeout is configurable (PORTS card 76)._

**Decision.** fbcm's ~390-page build outran the 180 s `webServer` timeout in `playwright.visual.config.ts` (the timeout covers the build too) and fbcm hard-coded 600 s, which made the marked file drift. Promoted as an environment variable instead of a new literal: `PLAYWRIGHT_WEBSERVER_TIMEOUT_MS`, defaulting to 180000 when unset or invalid, so every site that does not set it behaves as before and the file stays byte-identical across the family. fbcm sets the variable in its visual workflow when it re-syncs.

_2026-10-03: the Sanity image disk cache for Playwright, promoted from fbcm (PORTS card 75)._

**Decision.** fbcm's Playwright runs were spending about 13 GB a week of Sanity image bandwidth, so on 2026-09-26 it added `tests/fixtures.ts`, which routes `cdn.sanity.io` images through a disk cache, and pointed its specs at it. Promoted here as a new marked file, with `a11y`, `reflow` and `smoke` switched to `./fixtures`. **Harmless without a cache or a Sanity project:** an empty cache fetches once and keeps; this starter's CI builds from fallbacks, so the route never fires. The smoke spec was merged by hand: the starter's card 58 GA test stays, fbcm's `/blog` and `/post` tests stay out (one site's content). `reduced-motion.spec.ts` was NOT switched: five site repos mark it and check against live starter `main`, so changing it would turn their `build` red. No workflow touched.

_2026-10-03: the scripts tests now run in CI (PORTS card 74 follow-up)._

**Decision.** Card 74 chained `test:scripts` onto `check:full`, but `ci.yml` and `deploy.yml` call `npm run test:unit` directly, so CI and the deploy gate never ran the 5 scripts tests. Fixed without touching a workflow: `test:unit` is now `node --experimental-strip-types --test src/lib/*.test.ts && npm run test:scripts`, and `check:full` drops its own `&& npm run test:scripts` so they do not run twice. The `src/lib` command is unchanged, so the four gate tests run exactly as before; `test:scripts` stays its own script. Job names and triggers are untouched.

_2026-10-03: page-parity `--exclude`, promoted from fbcm (PORTS card 74)._

**Decision.** fbcm added `--exclude` to its copy of the parity harness on 2026-09-20 (generated archive pages multiply baselines without adding coverage) and marked it `PORTABLE`, so it reported drift. Promoted here unchanged and byte-identical, with `scripts/lib/parity-glob.mjs` and its test. **Backward compatible:** no flag and no `PARITY_EXCLUDE` means nothing is excluded and the page list is the same. `package.json` gained `test:scripts` (chained onto the end of `test:unit`, so CI runs it; see the entry above). No site CI turns red: only fbcm and stonesteps-50k carry a marked copy, and both run sync-check against themselves.

_2026-10-03: layout variants, the structure axis of the brand config (PORTS card 72)._

**Decision.** Reskinning was colours, fonts and radius on one fixed structure, so every site looked like the same site. Structure is now a second config axis: `brand.config.json` `layout`, four slots with three values each, the first value of every slot being today's behaviour. Chosen because each fits an existing component without forking a page: `header` inline / centered / minimal (CSS on the existing header markup, plus hook classes), `hero` bleed / split / editorial (one `variant` prop on `Hero.astro`; split puts the existing dark panel beside the image, editorial drops the image), `density` standard / airy / tight (two spacing tokens), `cards` standard / outline / soft (the shared `.card-lift` surface). Left out on purpose: footer variants, a compact hero (density covers the need), per-card-type styles (one surface keeps the page on one grammar, rule 17), anything needing a second page template. **Mechanism:** defaults emit no attribute, so existing sites render pixel-identical (0 differing pixels on `/` and `/about/` at 390 and 1280); variants are unlayered CSS on `html[data-*]`. **Cost:** four hook classes added to `Header.astro` and `MobileNav.tsx`, so rendered HTML differs by class names only (a `parity compare` shows exactly that). **Visual coverage:** `/styleguide/layouts/` plus `tests/visual/layouts.spec.ts`, 24 baselines generated in CI.

_2026-10-03: card 71 rolled out to the family._

Presacademy, stonesteps-50k, reid-design-site and fbcm adopted both pieces (deny rules and the shared conventions import); mas-monograms took only the deny rules; 2ndpreschicago is archived. The PORTS matrix row 71 and the card's Rollout paragraph record it. No code or behaviour change in this repo.

_2026-10-03: tracked `.claude/settings.json` and the shared conventions file (PORTS card 71)._

Added `.claude/settings.json` (deny rules for `git reset --hard` and force pushes, Bash and PowerShell, marked PORTABLE through a `"_portable"` key) and `docs/claude/family-conventions.md` (the Code conventions and Working with Claude text shared by every site repo, PORTABLE, imported from CLAUDE.md with `@docs/claude/family-conventions.md`). CLAUDE.md went from 128 to 115 lines; behaviour is unchanged. `sync-check.mjs` was not edited, because its marker scan is a substring match on the first five lines.

_2026-10-03: staging abandoned; main is the only branch._

Removed `deploy-staging.yml` (and `scripts/worker-name.mjs`, which only it used), took `staging` out of the `ci.yml` and `lighthouse.yml` push filters, and rewrote the OPERATIONS.md Deploy section to the PR-into-`main` flow. Dated PORTS cards that describe the `main` + `staging` model are left as history; the card 30 row and note carry the current convention.

> Running change log, moved out of CLAUDE.md so it does not load on every task.

> **Scope note (2026-08-27).** This file stays **narrative**: what changed here, in
> sequence, in prose. The **machine-checkable** record of what is shared across the site
> family now lives in `PORTS.md` at the repo root: an applied-to matrix (improvement by
> repo), one dated port card per improvement, and `scripts/sync-check.mjs` to prove a
> site's canonical copies have not drifted. Something that needs to be _checked_ belongs
> in PORTS.md; something that needs to be _understood in sequence_ belongs here. Entries
> below may reference a card number.

_2026-09-30 — Reduced motion zeroes transitions; a spec holds it (PORTS card 61)._

The global reduced-motion reset gave transitions 0.01ms. Because `transition-property` defaults to `all`, that gives every element a transition, and WebKit never finishes a 10-microsecond one: in fbcm (its PR #6) 289 sat at progress 0 on the home page, each holding its property at the old value, and its motion test failed on the webkit-iphone project on `main`. Transitions are now 0s, duration and delay; animations stay at 0.01ms. New PORTABLE `tests/reduced-motion.spec.ts` checks every route has nothing running 2.5s after load under `reduce`, on chromium and the WebKit iPhone profile. The starter's own pages passed it before the fix too (they do not trip the change that starts a transition), so the proof of the check is fbcm's.

---

_2026-09-29 — `astro dev` works on Windows again: the Sanity dedupe alias is repaired (PORTS card 60)._

Found in reid-design-site (its PR #48) and folded back here. On Windows `astro dev` exited inside a minute with `[MISSING_EXPORT] ... is not exported by "node_modules/sanity/package.json"`, on the same `@sanity/astro` 3.4.2 and `sanity` 6.9.1 this starter pins. Cause: `@sanity/astro`'s dev-only `sanity:module-dedupe` plugin strips `/package.json` from a resolved path with a regex that only knows forward slashes, so on Windows every `import from 'sanity'` is aliased to a JSON file. `astro build` never loads the plugin, which is why CI and production were always green. New PORTABLE `src/lib/sanity-dedupe-alias.ts` (`fixSanityDedupeAlias()`, plus the testable `repairSanityDedupeAlias()`), wired into `vite.plugins` in `astro.config.mjs`, with `sanity-dedupe-alias.test.ts`. The upstream env off switch was tried and rejected: the server stays up but the Studio will not hydrate. No build output changed (byte-identical `dist/client` before and after, measured in the card).

---

_2026-09-06 — The starter catches up: Sanity phase 1, the family test standard, and two workflows harvested from the retiring church starter._

The starter had become the odd one out. It is structurally the canonical source (57 files carry the `PORTABLE` marker, PORTS.md has 44 cards, every client repo's `scripts/sync-check.mjs` diffs against it), but its stack and its gates were older than the sites it governs.

**A — Sanity phase 1** (PORTS card 10). `sanity` 6.4.0 to 6.9.1, `@sanity/vision` to 6.9.1, `@sanity/ui` 3.3.5 to 3.5.4, `@sanity/client` 7.23.0 to 7.26.2, `@sanity/visual-editing` 5.4.5 to 5.7.3 in both `dependencies` and `overrides` (npm refuses the whole install with EOVERRIDE otherwise), `@sanity/preview-url-secret` 4.0.8 to 4.1.5 (5.7.3 and 6.9.1 both want ^4.1.2, and 4.0.8 would nest a second copy). Stops at 6.9.1 deliberately: 6.9.2 is a PATCH release that crosses to `@sanity/ui` 4, which is a real migration. `@sanity/icons` stays on 3.x hoisted and the `sanity-plugin-utils` 2.0.6 override stays pinned. The same set is already human-verified in a signed-in Studio on presacademy, reid-design-site and mas-monograms. Verified here: exactly one `@sanity/ui` and one `styled-components` on disk and in the lockfile, one `errors.md#` bundle, typegen byte-stable, parity 10/10 after re-capture (the Studio's vendor CSS chunks moved; no page content did).

**B — The family test standard** (new PORTS card 35). The repo had `ci.yml`, `deploy-staging.yml` and `publish-due.yml`, no Playwright, no Lighthouse, and a CI job that ran typegen, build and the unit tests only. It now runs the family's whole gate: `astro check`, eslint, `prettier --check`, unit tests, `check:links`, the four Playwright suites on chromium and a WebKit iPhone profile, and a separate `lighthouse.yml` with an explicit url list and accessibility as a hard gate at 1.0.

Turning gates on for the first time is where the value was. `astro check` reported **222 errors**, and 163 of them were one bug: `sanityFetch(query, {}, null)` let TypeScript infer `T` from the empty fallback, so every page helper resolved to `Promise<null>` and every property read downstream was "does not exist on type 'never'". Two overloads on `sanityFetch` name what an untyped GROQ projection actually returns. The rest: `modules/` was being type checked in place when it is staged by design; nine components each redeclared a narrower image type than the projection returns (one shared `SanityImageObject` now); four hand-authored "U7" projected block types had drifted from the generated ones, which was a TODO the type check closed; a patch-builder interface that made `.setIfMissing(...).commit()` uncompilable; a spacer-divider branch testing for a variant the schema has never offered.

`check:links` found **135 broken internal links across ten pages**, all one cause: the nine opt-in module routes were treated as visible-unless-switched-off, like core sections, so a fresh clone rendered a footer and a nav full of links to routes it never builds. `getSectionVisibility` now has two rules, one per kind of route.

The Playwright suites found three real bugs on their first run: two region landmarks with the same accessible name on `/privacy`; `text-foreground/60` under 4.5:1 in two places; and every `<select>` on `/contact` with no focus indicator at all on Safari and iOS, because a Tailwind `focus:ring` is a box-shadow and WebKit drops box-shadow on native form controls. Chromium showed nothing wrong for that last one, which is the argument for running the sweep on both engines.

The format pass was verified with `npm run parity`, not by eye. A prettier pass can silently eat a meaningful space in an Astro template, and the one apparent text difference turned out to be React's `<!-- -->` separator moving where the parity normalizer collapses whitespace; the real `dist/client` HTML still reads "How did you hear about us? (optional)".

**C — Harvested from `ncs-church-starter`** before it is retired as a second library of record: `sanity-backup.yml` and `uptime.yml`, in the church starter's template stance (gated, schedule commented out, project id and origin read from repo variables) with the fixes the client repos had already earned folded in, encrypt-before-upload and the `--project-id` flag. The church-specific schema types were deliberately not taken; that is a separate decision.

---

_2026-08-28 — The Squarespace-grade editor: Astro 7, Sanity 6.4, embedded single-package Studio, live preview, in-canvas section controls._

The template takes the whole modern stack its descendant presacademy pioneered, so every future site is born with it. Four phases, each gated before the next.

**A — Framework upgrade.** Astro 6.3 to 7.2, `@astrojs/cloudflare` 13.5.5 to **14.2.4 exact** (the last release whose wrangler peer range fits the pin below), `@astrojs/react` 6, `@astrojs/mdx` 7, `wrangler` pinned `~4.110.0` (PORTS card 14), react/react-dom/react-is pinned **exact** 19.2.7 (card 13), and the `overrides: { vite: "^7" }` pin removed (it broke Astro 7's prerender step). `scripts/with-workerd.mjs` is now wired into `npm run build` (card 1), so the Windows prerender crash is handled rather than merely documented. Plus `session: false` in `astro.config.mjs`, `nodejs_compat` in `wrangler.jsonc`, `assets.not_found_handling` removed, and deploy switched to `wrangler deploy -c dist/server/wrangler.json`. Adapter 14 splits the output: `dist/client` is the static site, `dist/server` the SSR bundle.

Parity baselines were re-captured. Every diff across all nine routes was categorized first, and all of them fell into four framework-caused classes with nothing structural left over: the `<meta name="generator">` version string; `<astro-island uid="...">` (a generated identity, same family as the `prefix` the harness already normalizes); inline `<script>` and `<style>` bodies (esbuild and lightningcss changed their output); and whitespace inside text nodes (the Astro 7 compiler trims it). No class, id, aria, href, JSON-LD or text changed anywhere.

**B — Sanity 6.4 pin set and the studio fold.** The nested `studio/` package is **gone**. Schemas, structure and components moved to `src/sanity/`, the configs to the repo root (`sanity.config.ts`, `sanity.cli.ts`): one `package.json`, one `node_modules`. That is the real fix for the dual-module-tree crash that took presacademy's production Studio down on 2026-08-26 (card 10); `resolve.dedupe` is kept anyway as cheap insurance against a fork reintroducing a second resolution root. The Studio is now **embedded at `/studio`** through `@sanity/astro` and rebuilds with every deploy, so there is no hosted Studio to drift and no `studio:deploy` step; `sanity.cli.ts` deliberately omits `studioHost`/`deployment` so a stray `sanity deploy` cannot recreate the split. `buildLegacyTheme` (light-only, which left the Studio's dark mode all-white) gave way to `@sanity/ui`'s `buildTheme`; `apply-brand` now rewrites the Studio's two font stacks instead of a dozen legacy colour variables, and `brand.config.json`'s `studio.themeProps` became `studio.fonts`. `sanity-plugin-iframe-pane` retired in favour of the Presentation tool. CI lost its studio-prefix steps. Verified: exactly one `@sanity/ui` on disk, exactly one `errors.md#` chunk in the build, typegen byte-stable, standalone `npx sanity build .studio-dist` green, and the embedded Studio mounting in a real browser.

One markup change arrived with the refreshed lockfile and is unrelated to the fold: a newer react-aria inside `sonner` adds `data-react-aria-top-layer="true"` to the toaster region. After masking the framework-caused classes above, that attribute was the **only** residual difference on any page, which is what proved the fold itself render-neutral. Baselines re-captured a second time to absorb it.

**C — The preview stack** (cards 10 and 11). `src/lib/cms-preview.ts` (a second, runtime, draft-and-stega Sanity client, with this template's own enum fields seeded into `NON_STEGA_FIELDS`), `src/lib/preview-auth.ts` (a token fingerprint in the preview cookie, not the package's forgeable `'true'`), `/api/draft-mode/enable` and `/disable`, `/preview/live` (an SSE proxy over Sanity's listen API, never a poll), `/preview/[...slug]`, `PreviewLayout.astro` (chrome-less, forced motion end-states, the embedded-frame exit-button fix, and the click interceptor carrying this template's route map), `VisualEditingOverlay.tsx`, plus `src/sanity/resolve.ts` and a `PreviewNavigator` page list wired into `presentationTool`.

Because this template is page-builder-first, the four builder pages and every custom `page` doc preview in **full fidelity** through the same `SectionRenderer` the live page uses. The five bespoke pages (faq, contact, journal, privacy, 404) preview as their editable surface with a note saying so. No page-builder conversion was attempted: that is card 12 and a separate job.

Everything **fails closed** without `SANITY_TOKEN`, and legibly. The preview entry points answer 503 naming the missing pieces rather than throwing a Sanity client error, because a fresh clone hitting `/preview` should read as "not set up yet", not as a bug in the template.

**D — In-canvas section controls** (card 17). `src/lib/preview-edit-attr.ts` plus a preview-only wrapper in `SectionRenderer`: with `editDoc` absent the wrapper is a `<Fragment>` and renders nothing at all, which is why the static build stayed byte-identical and `npm run parity compare` passes 10/10 with the feature installed. The `pageBuilder` arrays gained a shared grouped, searchable insert menu (`SECTION_INSERT_MENU` in `sections.ts`), which is the menu that opens **in the canvas** when an editor inserts a section. The seeded in-Studio guide gained a Preview map row, two how-tos and a tip covering all of it.

---

_2026-05-30 — Forked from the Reid Design build; genericized to the ncs-astro-sanity-starter (core foundation + opt-in module library + bootstrap docs). Future projects start their own history from this entry._

---

_2026-06-12 — Audit-driven hardening + UI component stack + CI (U1-U10)._

- **Structured data genericization.** Replaced client-specific nouns in JSON-LD, OG, and page copy with generic tokens. `businessType` field on `siteSettings` drives the schema.org `@type` value.
- **Robots + RSS endpoints.** `src/pages/robots.txt.ts` generates allow-all + correct sitemap reference at build time; `src/pages/journal/rss.xml.ts` wires `@astrojs/rss` for the journal feed.
- **Accessibility fixes.** Skip-link, aria labels, color contrast, heading hierarchy, and keyboard-nav passes across all section components.
- **Module query fixes.** Co-located query files for all 13 modules audited and corrected; module routes verified against `siteSettings.sectionVisibility` toggles.
- **apply-brand hardening.** `--check` flag (dry-run diff mode), `brand.config.schema.json` validation, `--radius` knob for border-radius token, `workerName`/`domain` field coverage, print footer rewrite. `docs/brand/` is current.
- **CI + lint + 79 tests.** `.github/workflows/ci.yml` mirrors the local gate (`npm run check`): typegen, site build, Studio build, all tests. `npm run check` is the canonical one-command pre-commit gate. New scripts: `lint`, `lint:fix`, `format`. Test suite expanded to 79 tests across 6 files in `src/lib/` (adds `scriptAccent`, `slugify`, `sectionVisibility`, `utils`).
- **UI component stack.** `src/components/starwind/` (Astro-native accordion, dialog, dropdown, tabs primitives). `src/components/primereact/` (PrimeReact escape hatch with `PrimeIsland.tsx` wrapper). Magic UI token audit applied. `docs/agent/component-sources.md` added (shadcn, Radix, Vega, Starwind, Magic UI, PrimeReact sourcing guide + token-remap cheat sheet).
- **Four new page-builder blocks.** `faqSection` (inline FAQ accordion, SELF_CONTAINED, references `faqItem` docs), `logoStripSection` (client/partner logo row or grid, SELF_CONTAINED), `embedSection` (sandboxed iframe/URL embed for Calendly/Tally/etc., SELF_CONTAINED), `teamSection` (inline team member grid, SELF_CONTAINED). Block library grows from 17 to 21 total (11 general + 10 rich).
- **Schema flexibility.** `businessInfo` gains `businessModel` (`'in-person'`/`'remote'`) and `additionalLocations`. `siteSettings` gains `socialLinks` structured array (supersedes legacy flat social fields). `faqCategory` document type added; `faqItem` gains `categoryRef` reference field.
- **Three new modules + virtual-services rename.** `events`, `donations`, `team` modules added (routes: `/events`, `/donate`, `/team`). `e-design` module renamed to `virtual-services` (route: `/virtual-services`). Total modules: 13.

---

_2026-06-12 — Page-builder-first upgrade (A through D)._

**A -- Page-builder core.** `studio/schemaTypes/sections.ts` defines 9 general block types (heroSection, richTextSection, imageTextSection, gallerySection, quoteSection, statSection, ctaBandSection, videoSection, spacerSection), a `SECTION_TYPES` constant as the single source of truth, and `additionalSectionsField` as an append zone any page can import. `src/components/SectionRenderer.astro` maps each block `_type` to a component and owns the alternating-surface cadence (logic extracted to `src/lib/sectionCadence.ts`, unit-tested; blocks carry no color field). A custom `page` document type gives editors free-form pages served by `src/pages/[slug].astro`. Reserved-slug guard lives inside `getStaticPaths` (Astro isolated-scope requirement); shared list at `src/lib/reservedSlugs.ts`, unit-tested. `businessInfo` singleton split out of `siteSettings` (service areas, travel, availability, geo); `getSiteSettings()` merges them back under flat names. GROQ `sectionsProjection()`, `getPage`, `getAllPageSlugs`, and `getNavPages` added to `src/lib/queries.ts`.

**B -- Section-driven core pages.** `studio/schemaTypes/richSections.ts` defines 8 rich section types (founderSection, servicesGridSection, testimonialsSection, storySection, valuesSection, processSection, serviceAreaSection, guaranteeSection) and per-page curated lists. The home, about, services, and process pages now hold a `pageBuilder` array (their old structured fields are hidden + readOnly for rollback); all four routes render via `<SectionRenderer>`. `src/data/defaultSections.ts` holds code-defined default section arrays so a fresh clone with no Sanity project still renders non-blank. The process page graduated from a module into core. `scripts/seed-core.mjs` seeds the `pageBuilder` arrays.

**C -- Modules (lean).** The 9 feature modules (portfolio, shop, e-design, gift-certificates, press, resources, lead-magnets, style-quiz, budget-calculator) ship built and OFF under `modules/`. Enabling is now copy-a-folder: each module's query functions live at `modules/<name>/src/lib/<name>Queries.ts`, so there is no hand-pasting into core `queries.ts`. `siteSettings.sectionVisibility` toggles each. Offering pages (e-design, gift, press, resources) stay fixed-order by choice.

**D -- Brand reskin system.** `brand/brand.config.json` is the single source of truth (identity + palette + fonts + logo paths). `npm run apply-brand` (`scripts/apply-brand.mjs`) deterministically and idempotently rewrites `globals.css` tokens, `src/data/site.ts`, `studio/sanity.config.ts`, OG inputs, and font imports, then regenerates the OG image. The `/reskin` Claude skill (`.claude/skills/reskin/SKILL.md`) orchestrates the full rebrand: interview, font package install, apply-brand, WCAG AA contrast check, visual check via defaultSections, copy retone, and human checklist.

**Verification baseline after this upgrade:** `npm run build`, `npm run typegen`, `npm test` (22 node --test unit tests for sectionCadence + reservedSlugs), `npm --prefix studio run build`. Live Playwright screenshots and actual seed runs require a connected Sanity project.*

---

_2026-08-27: This starter becomes the library of record for the site family._

Six canonical files were installed at their natural paths, each carrying a first-line
`PORTABLE:` marker naming this repo as the library of record: `scripts/with-workerd.mjs`
(Windows workerd wrapper, a no-op until the Astro 7 / adapter 14 upgrade),
`scripts/free-dist.mjs` (releases a stale dev server's handle on `dist/`, genericized so
a copy needs no edit in any repo), `scripts/page-parity.mjs` (rendered-HTML parity
harness, parameterized to auto-detect `dist/client` versus `dist` and to auto-discover
its routes), `scripts/lib/sanity-lib.mjs` (seed/patch plumbing: dry-run-by-default apply
gate, Portable Text builders, idempotent asset uploader, reconciled onto the existing
`scripts/lib/loadEnv.mjs` rather than carrying a second env parser), `src/lib/contrast.ts`
(WCAG contrast math), and the new `scripts/sync-check.mjs` (the drift check itself).

`src/lib/theme-tokens.test.ts` applies contrast.ts to this repo's own `@theme` palette,
so a reskin that pushes body text under 4.5:1 fails `npm test` instead of shipping.
`.github/workflows/ci.yml` gained the stale-types guard: CI regenerates the Sanity types
and fails if the committed `src/lib/sanity.types.ts` differs. New npm scripts: `parity`,
`sync-check`, `free-dist`. Parity baselines for the nine built routes are committed in
`scripts/.parity/`, proven by a build, capture, rebuild, compare cycle at 9/9 PASS.

`PORTS.md` was created with fifteen port cards and the applied-to matrix. See the
[Library of record](../../.claude/rules/library-of-record.md) rules file (split out of CLAUDE.md) for the working rules, above
all the docs-in-sync clause: an improvement that generalizes gets a card in the same
commit that generalizes it.
