---
name: Tate Fine Art Photography, Side by Side
description: Families first. Cream ground, one sage panel, deep rose only for booking; two photographs side by side, pill buttons, square photos.
colors:
  cream: '#F1E9DD'
  cream-soft: '#EBE3D6'
  card: '#F6F0E7'
  ink: '#2A2420'
  muted-text: '#5D534B'
  divider: '#D9CDBD'
  sage: '#DFE7DF'
  sage-ink: '#2F4A40'
  rose: '#A8434F'
  rose-deep: '#8F3540'
  jewel-wine: '#2F4A40'
  jewel-magenta: '#DFE7DF'
  jewel-amber: '#E5D8C5'
  jewel-forest: '#4A3A2F'
typography:
  display:
    fontFamily: 'Marcellus, Georgia, Times New Roman, serif'
    fontSize: 'clamp(2.25rem, 5vw, 4.5rem)'
  poster:
    fontFamily: 'Big Shoulders Display Variable, Arial Narrow, sans-serif'
    fontWeight: 900
  body:
    fontFamily: 'Karla Variable, system-ui, sans-serif'
  pen:
    fontFamily: 'Mrs Saint Delafield, cursive'
rounded:
  base: '0'
  pill: '999px'
components:
  button-primary:
    backgroundColor: '{colors.rose}'
    textColor: '#FFFFFF'
    rounded: '{rounded.pill}'
    height: '44px'
  button-on-photo:
    backgroundColor: '#FFFFFF'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
---

# Design System: Side by Side

Direction E, picked by Nathan on 2026-12-02 (`docs/design-directions/2026-12-02-tate-families/README.md`, Decision and Carry forward) and built the same day on placeholder content. It replaces Soft Focus Editorial (2026-11-17), whose inner-page grammar carries on below until those pages are restyled (PENDING 37). The CSS wins if this file and the code disagree: tokens live in `brand/brand.config.json`, written into `src/styles/globals.css` by `npm run apply-brand`; the site's own layer is `src/styles/erin.css`, and the home's blocks are styled in `src/styles/home-families.css`.

## 1. Overview

**Creative North Star: the family, side by side.** The site is for parents booking a family or children's session in West Chester and Cincinnati. Two photographs side by side do the talking; words are short and warm; one colour means "book".

- **Light only** (2026-11-18, rule 3). Cream is the one ground; no theme toggle, the system dark setting is ignored.
- **Families first.** The home leads with families and children; the editorial and magazine work is still there, one line down the page and one link in the menu ("Editorial").
- **Rose means book.** Deep rose `#A8434F` is used only on booking actions (the header pill, "Book a session", "Book your session", an open mini). Everything else that used to take the accent (heading accent words, quote attributions, jewel bands, focus of attention) is sage or ink.
- **Square photos, pill buttons.** Photos have no radius, frame or shadow; every button is a pill.
- **One sage panel.** The sage field `#DFE7DF` with sage ink `#2F4A40` is the one coloured surface on the home, beside the session.
- **Short words.** About 45 words a screen; placeholders read as placeholders until Erin's words arrive (card 207).

## 2. Colors

| Role                      | Value           | Contrast on cream       |
| ------------------------- | --------------- | ----------------------- |
| Ground                    | Cream `#F1E9DD` |                         |
| Soft band                 | `#EBE3D6`       |                         |
| Card                      | `#F6F0E7`       |                         |
| Text                      | Ink `#2A2420`   | 12.7                    |
| Muted text                | `#5D534B`       | 6.2                     |
| Booking (rose)            | `#A8434F`       | 4.87 (white on it 5.86) |
| Panel                     | Sage `#DFE7DF`  | sage ink on it 7.65     |
| Panel ink, heading accent | `#2F4A40`       | about 9                 |
| Hairline                  | `#D9CDBD`       | decorative              |

Rose on cream passes AA at 4.87:1 with little to spare: do not lighten it, and do not set it smaller than 14px. Rose on the soft band is 4.61:1 (the band was raised to `#EBE3D6` for it). Every pair is a measured surface in `src/lib/surfaces.ts`, held to AA by `surfaces.test.ts`.

**One sage panel per page** (inner pages since 2026-12-02, PR A of the inner-page rebuild). The jewel cadence (`src/lib/jewel-cadence.ts`) no longer alternates colour bands: `assignJewels` gives the first row that may be a colour field the sage surface and every other row cream, and `jewelAt()` gives hand-built pages (the Stories, Press and Archive mastheads, the guide's pull, the booking path, a story's ask) the same sage. The four keys stay (stored data and the measured surfaces name them): `magenta` is Sage `#DFE7DF` (sage ink), the one dealt; `wine` is Deep sage `#2F4A40` (cream ink, kept for the footer), `amber` is Linen `#E5D8C5`, `forest` is Walnut `#4A3A2F`. No rose band. How a band gets its colour is unchanged: never a colour field on a block (rule 9); `SectionRenderer` wraps the row in `<div class="jewel surface-jewel-*">` and `.jewel` re-points the tokens inside.

## 3. Typography

- **Display: Marcellus** (400, roman only; `@fontsource/marcellus`). Every heading on the site. It has no italic, and the site sets none: an accent word in a heading (between underscores in the Studio) keeps the roman and turns sage (`erin.css`). The site's own CSS asks for no italic anywhere (2026-12-02); `font-synthesis-style: none` on headings and quotes is the backstop for starter components that still carry Tailwind's `italic`. Display leading is 1.05 or more, tracking no tighter than -0.01em, and inner-page titles top out at 4.5rem (numerals at 6rem). Small labels are Karla in sentence case: no tracked capitals outside the wordmark, the tall photo words and the minis heading.
- **Poster: Big Shoulders Display** (900 and 700; `@fontsource-variable/big-shoulders-display`, `--font-poster` in `erin.css`). Only the stacked wordmark and the tall words over photographs (the hero's three words, "Made for your walls"). Always capitals.
- **Body and UI: Karla Variable.** Reading text, nav labels, buttons, captions.
- **Pen: Mrs Saint Delafield.** Short sublabels only, never a sentence: the nav sublabels ("the work", "meet Erin"), the pen words after a heading ("start to finish"), a quote's attribution.
- **Metric fallbacks** for Marcellus, Karla and Big Shoulders (`src/styles/font-fallbacks.css`, written by `npm run font-fallback:variable`).

## 4. Elevation

Flat. Nothing floats except the lightbox, the phone menu and the sticky sage panel, which sticks rather than lifts. Depth comes from photographs and scrims, never shadows.

## 5. Components

### The home (direction E)

The home is seven page-builder blocks in this order (`DEFAULT_HOME_SECTIONS` in `src/data/defaultSections.ts`; `scripts/set-home-families.mjs` writes the same to the dataset). The first six live in `src/components/home/` and `src/sanity/schemaTypes/homeSections.ts` (kindQuote in `kindWordsSection.ts`). With no photograph set, each block draws a labelled Unsplash stand-in from `src/assets/placeholders/families/` (`src/lib/family-placeholders.ts`), never her work.

- **Paired hero** (`PairedHero.astro`, `pairedHero`): full height, two photographs side by side that change together, the right half 450ms after the left, a 1.6s crossfade then a hold. Three tall Big Shoulders words sit on the seam and rise in on load (`aria-hidden`; the h1 is the Marcellus line at the foot). One white pill "Book a session" bottom left, an `01` to `05` pager bottom right with a Pause button (WCAG 2.2.2), and a scrim at the foot. The first pair is server-rendered visible and eager; the rest stay `display:none` until the page has loaded (or the pager is used), because lazy loading alone fetches every stacked slide at once and pushed the largest paint past the 4.5s Lighthouse gate. Motion runs only under `html.motion` and not in automated browsers; Pause shows only when something moves. Up to five pairs.
- **Meet band** (`MeetBand.astro`, `meetBand`): on the shared `.split` with the picture first, a 4:5 portrait with "Meet Erin" over a scrim, a lead sentence in Marcellus, two short paragraphs, a rose pill and a ghost pill.
- **Session scroll** (`SessionScroll.astro`, `sessionScroll`, `id="work"`): the sage panel, sticky full height from 54rem, beside one unbroken stream of one session's photographs. The panel holds the heading with its pen words, a line, the sessions (name, note, "from $[price]") between hairlines and the rose "Book your session" pill. Frames are full width or half; two halves in a row pair up. Each frame rises in as it scrolls into view. Below 54rem the panel sits above the stream, static.
- **Mini sessions** (`MiniSessions.astro`, `miniSessions`, `id="minis"`): an uppercase Marcellus heading, one line, three 4:5 tiles, each with a status label across the photo (open: rose "Book now"; booked: white "Fully booked"; list: white "Join the list"), the title and "[date], [place]". A tile is a link when one is set.
- **Wall feature** (`WallFeature.astro`, `wallFeature`, `id="wall"`): one full-bleed photograph, the tall Big Shoulders heading, one line and a white pill over a scrim that darkens from the left.
- **Kind quote** (`KindQuote.astro`, `kindQuote`): one family's words centred in Marcellus with the attribution in the pen face, sage ink. It reads one Testimonial (the one picked, else the first featured) through `src/lib/kind-words.ts`, and an unconfirmed quote keeps the "Placeholder" marker.
- **As published in** (`PressContents.astro` with `variant="line"` on the home): one ruled line, "As published in", the magazine names, a "Placeholder titles" note while they are placeholders, and "See the editorial work" to `/press/`.

### The quiet pages (direction E)

Privacy, the 404, the sitting guide's read view (`/guide/read/`), the newsletter archive and issues, and the email landing pages (`/email/confirmed/`, `/email/unsubscribe/`, `/email/link-problem/`) share one grammar (2026-12-02, PR E; styles `src/styles/page-quiet.css`): a cream page; a Marcellus h1 (capped at 4.5rem, leading 1.05) with a few words in the pen script on their own line under it (`.q-pen`, sage ink); a Karla lede; one reading column of about 40rem; and one pill from cta.css, ghost ink unless it books, rose when it does. At most one sage panel: Privacy's date and contents, the guide's close, an issue's note. **404**: the words and two pills, home (ink) and "Book your session" (rose), beside one photo pair (the 404 document's image on the left when set, otherwise labelled stand-ins from `src/lib/family-placeholders.ts`), the second photo dropped a step; the site search field under the pills when search is on. **Privacy**: the masthead, then the policy as ruled, numbered sections in the reading column, the date and contents above it in the sage panel. **Guide read view**: the masthead and the chapter list, then each chapter's number, title, lede, one 3:2 photograph and its notes as ruled rows ("To confirm:" marks a note only she can settle); it closes in the sage panel with the rose "Reserve a complimentary consultation". **Newsletter**: ruled lists of issues and items. **Email pages**: the note, then one ghost pill (on the unsubscribe page, the unsubscribe button itself).

### Chrome

- **Header** (`Header.astro`, `src/styles/chrome-header.css`, "Direction E" section): server-rendered (rule 4). The stacked wordmark (`Wordmark.astro`: the name's first word in Big Shoulders 900 capitals over the rest at 0.42 of its size, 700, tracked 0.12em; live text, ink on cream, white over the hero). Inline links from 1024px, each with its pen sublabel under it (`navLink.sublabel`, optional, at most 24 characters; `aria-hidden`, the label carries the name). The rose "Book your session" pill. Below 1024px a "Menu" button opens the phone menu. Over the paired hero the bar is see-through with white words and sits over the photographs (`data-over`, the bar's negative margin); it turns solid cream once scrolled. The default menu (no Site settings items): Sessions, Minis, Wall art, About, Editorial. "Client galleries" waits for the gallery provider (PENDING 37).
- **The menu** (`MobileNav.astro`, "the jewel flood", 2026-11-20): unchanged in structure; its sheets and panel take the retuned jewel tokens (deep sage, sage, linen). Huge display names now set in Marcellus.
- **Footer, "the jewel close"** (`Footer.astro`, `src/styles/chrome-footer.css`): unchanged in structure, now on the deep sage field with cream type and linen for the accent word: the reveal, the huge "Reserve a complimentary consultation" link, the index, "Tate" across the column with her photographs inside the letters, the cursor trail, the small print. The accent word no longer slants (Marcellus has no italic).
- **Buttons** (rule 17, one family, `src/styles/cta.css`): every button is a pill (radius 999px, Karla 600, sentence case, 44px tall). `.tate-cta` (CtaLink) and `.fam-pill` (the home's blocks) are two names for it. Rose fills a button only when it books: CtaLink asks `isBookingHref()` (`src/lib/booking-href.ts`: `/contact/`, `/guide/`, a `#book` anchor) and draws the rose pill (`--book`) or the filled ink pill (`--ink`); the outline pill (`--ghost`) is ink, rose only on a booking link; `--light` is white with ink text over a photograph. The home's blocks pick `--ink` / `--book` with the same helper. The header's `.fam-book` is the rose pill; the header's other `.bq-button`, the phone menu's `.jw-button`, Sessions' `.sx-button`, the booking and guide sends (`.bk__send`, `.gc__send`, `.fc-jump`, rose: they book) are drawn to the same metrics in their own files.

### Retired from the home (kept in the block library)

The Cinema (`coverHero`), the proof strip, the craft notes, the crew list and the signed close are no longer on the home. Their block types, components and documents are untouched, so any of them can be added back from "+ Add item"; their descriptions below are kept for the inner pages that still use them. The Cinema's own description lives in git history (DESIGN.md before 2026-12-02).

### Inner pages rebuilt in E's idiom

PR B of the inner-page rebuild (2026-12-02, PENDING 37) rebuilt About and Sessions. The shared pieces are in `src/styles/inner-e.css` and `src/components/shared/`, for the later PRs to take: the **photo-pair opener** (`PhotoPairOpener.astro`, the still form of PairedHero: two photos side by side, square-cornered, then the h1 in Marcellus with a few words in the pen script as its tail and one line in Karla, all on the cream under the photos, no scrim, no motion), the **panel and stream** (`PanelStream.astro`, SessionScroll's shape: a sticky sage panel, #dfe7df with ink #2f4a40, beside photographs that scroll by, captions over a scrim; `flip` puts the panel on the right; below 54rem the panel sits on top), **numbered lines** (`.e-lines`: "01" in Marcellus, the line beside it, hairlines between; `--cream` on the page ground), the **hairline accordion** (`.e-qa`, native `<details>`, a thin plus that turns to a minus) and the **closing ask** (`.e-close`, centred, one pill). A block that draws its own sage panel (`OWN_SAGE_BLOCKS` in `src/lib/jewel-cadence.ts`) stops the cadence dealing another, so the page keeps one. A few blocks borrow a photo from a sibling block in `SectionRenderer`, so no field was added (rule 1).

- **About page** (`/about/`, blocks in `src/components/about/`, styles `page-about.css`). **Opening** (`AboutOpening`): the photo pair (the block's own photo and the Approach's), the headline as h1 (underscores dropped, no italic) with the eyebrow as its pen tail, the line under it. **Story** (`AboutStory`): the shared split like MeetBand, her portrait 4:5 in the narrow track, the heading with the eyebrow as a pen tail, the story in Karla. **Approach** (`AboutApproach`): the page's one sage panel, through PanelStream: the eyebrow, the statement, her approach as numbered lines (one per paragraph) and her own words with the credit in the pen script; beside it the Process figures scroll by, captioned "Fig 01." onwards (the `processFigures` block then draws nothing; alone it draws its own PanelStream). **As seen in**: the one-line press contents (`PressContents variant="line"`). **Kind words**: on About the `kindWords` block draws one quote through `KindQuote`. **Signed close**: unchanged. No motion; `about-motion.ts` is gone.
- **Sessions page** (`/sessions/`, blocks in `src/components/sessions/`, styles `page-sessions.css`, placeholder data at `/styleguide/sessions/`). **Opening** (`sessionsOpening`): the photo pair (its own photo and the Experience's), the line as h1 with the turn ("a story") as its pen tail, the intro under it. **The experience** (`sessionExperience`): the shared split, the signature step's photo held still beside six numbered lines (name, when, words), the signature step marked in the pen script. **The ways in** (`sessionOffers`): the heading on cream, then each session as a PanelStream, sides alternating: kicker, name, line, "Sessions from $[price]" (the Studio's figure once typed) and the rose "Book this session" pill in the sticky sage panel, the session's photograph beside it with what it includes, or its tiers as numbered lines with their rows, under the photo. **A note on investment** (`investmentNote`): the split, her note signed in the pen script, the ledger as hairline rows (a figure hidden while empty). **Heirlooms** (`heirloomsSpec`): WallFeature's pattern, one photo full bleed with the heading in Big Shoulders, the intro and a white "Ask about prints" pill; under it on cream the pieces as numbered lines with their specs, and the wall sizes as hairline rows. **The team** (`sessionTeam`): the split, one hairline row per collaborator, the role where the number goes. **Questions** (`sessionQuestions`): worries as numbered lines, then the questions as the hairline accordion beside the heading and a quiet "Book a session" link. **The close** (`sessionsClose`): centred, the heading with the big word as its pen tail, a line, one rose pill (the Studio's label) and the reply note; the page's `[data-final-cta]`. Money is only ever a Studio field. `sessionSittings` (not on the page) keeps its columns, restyled plainly.

### Inner pages, carried over from Soft Focus Editorial

These pages keep their structure until they are rebuilt in E's idiom (PENDING 37, PRs B to E). PR A (2026-12-02) gave them E's grammar: pill buttons with rose for booking only, one sage panel, upright Marcellus with calmer sizes and leading, sentence-case labels. Read "Bodoni Moda" below as Marcellus, "Jost" as Karla, "Dusk" as sage ink, any "italic" as upright, any "huge" size as capped at 4.5rem, and any "jewel band" as the page's one sage panel (or cream).

- **Proof strip** (`ProofStrip.astro`, block `proofStrip`): one slow line under the slides: the press features from Publications (the magazine in the display face, what ran small beside it) with quotes in her own words between them, set in the display italic with where she said them. It is the Published marquee's machinery (pausable, still under reduced motion, without JS or with fewer than four items).
- **Craft notes** (`CraftNotes.astro`, block `craftNotes`): "How I get the look". The heading in the text track of the shared split, held in view from 1024 up; numbered notes (an italic numeral, a title, a sentence) parted by hairlines in the other track.
- **Crew list** (`CrewList.astro`, block `crewSection`): a short paragraph beside a crew list set like a story credit (role small, name in the display face), on the shared split.
- **Signed close** (`SignedClose.astro`, block `signedClose`): the last band, on paper, not a dark panel. A large heading, then the note, the page's one filled Dusk button and "Signed," with her name in Bodoni Moda italic (never a script font).
- **Focus image** (`FocusImage.astro`): every photo renders over its own LQIP blur and resolves to sharp as it loads and enters view. Reduced motion shows it sharp at once.
- **Credit block** (`CreditBlock.astro`): a two-column definition list (role, then linked name), set like a magazine credit.
- **Stories contents** (`/stories/`, `src/components/magazine/StoriesContents.astro`, `src/scripts/stories-contents.ts`, `src/scripts/magazine-preview.ts`, styles `src/styles/magazine.css`; 2026-11-20, replaced the 2026-11-18 film reel): a magazine's contents page. "Contents", then "Stories" huge with its count, a line in her voice, and a List / Grid toggle (two real buttons with `aria-pressed`; the choice remembered per visitor in `localStorage`, wrapped in try/catch; shown by an inline script before first paint so it never pushes the list down, hidden without JS, where the list shows). LIST: one ruled row per story reading "Publication: Story title (count)" in big Bodoni Moda, the lead in Dusk italic: the magazine it ran in, else the decade its look comes from (`contentsLead()`, `src/lib/magazine.ts`); the count is the story's photographs. The reel's decade chapters live on as the contents' sections ("The 1950s" over an ink rule, `reelChapters()`, oldest first, each in the Studio's order). With a mouse from 64rem up and motion allowed, the cover floats beside the cursor (after clementgrellier.fr: one fixed frame holding every cover, a rAF lerp, a clip-path reveal) with a small ink "Read the story" label, while the other rows dim and the pointed one slides right; keyboard focus puts the cover beside the focused row. Touch, reduced motion and no JS show a small cover at the start of each row instead. GRID: the same items as a mixed-size editorial spread on 12 columns, a five-step pattern (`gridSlot()`), one wide then two small on a phone; the chapter headings step out of the flow (still read aloud). Each cover carries `transition:name` `story-cover-<slug>` and grows into the story's opening cover (the floating frame takes the name on a click when the row covers are hidden); `view-transition-class: story-cover` gives it a 700ms morph; nothing animates under reduced motion.
- **Story index** (`StoryIndex.astro`): selected stories as a grid or a list, with a toggle; in list view, hovering a title reveals its cover.
- **Published marquee** (`PublishedMarquee.astro`): "As published in" on the left and the magazine names in one line beside it (stacked on phones). From four names up it scrolls slowly (at least 40s a lap), pausing on hover, keyboard focus and its Pause button; fewer names, JS off or reduced motion keep the still line.
- **Tear-sheet stack** (`TearSheetStack.astro`): the newest tear sheets fanned and overlapping like prints on a table, with the list of features beside them; pointing at a feature or a sheet lifts that sheet. Reduced motion keeps the overlap and drops the turn and lift.
- **Press page** (`src/pages/press.astro`, 2026-11-20, after henriheymans.com; replaced the year-rail index): ruled rows under a small year label (ids `press-<year>`, which the About page's contents line links to). Each row: the magazine huge in Bodoni Moda on the left; the story (else the issue) in the display italic and "month year · Read the story" on the right. A row links to its story (the story that names the publication, derived in `getPublications()`), else to the feature, else is plain text. Pointing at or focusing a linked row fills it with ink from the bottom up (600ms) and turns its words paper; with a mouse from 64rem up the tear sheet floats beside the cursor with the action as a label (the same script as the stories list). Touch, reduced motion and no JS: the tear sheet small at the row's end.
- **Story page** (`src/pages/stories/[slug].astro`, 2026-11-20; replaced the 2026-11-18 slideshow film): a magazine feature. THE SPREAD: the cover full bleed under the header (its own shape on a phone; on a wide screen the photo whole over a blurred, darkened copy of itself, short enough that the title shows above the fold), the publication set over its top as a masthead in paper on a dark scrim (`storyMasthead()`: the magazine, else the house name "Tate"; one line at any width, sized from its letter count by `mastheadSize()`), "Stories, No. 03" above it and the issue and month (else place and month) below; the title across the cover's bottom edge, the real h1 in ink on paper and an `aria-hidden` paper copy over the photo, each clipped to its own ground (never a blend mode). It shares `story-cover-<slug>` with the contents thumbnail. The masthead rises and the small lines fade in on arrival (CSS, under `html.motion`, ending at rest). THE STANDFIRST: the story's line large in the display italic and its photo count, beside a credits box ruled like a magazine masthead (ink border, a double rule under "Credits"): Photography, the cast and crew (linked), then Publication, Issue, Published, Started from, Place, Photographed. THE FEATURE (`editorialRuns()`): a pair (the second dropped), a single on paper (alternating sides), a full bleed, repeating; every plate numbered in the display italic with her caption and the camera line. THE TURN: a small ink square, "Want a sitting like this one?" and the site's outlined `.bq-button` (no CtaLink on these pages), then Previous and Next set large with their covers (Next bigger, in italic, on the right; the first story follows the last), whose covers carry the same transition names. Kept from the film: the blurred-surround bleed for portrait covers and the cover-first order (`storyFrames()`); the slideshow player, the WebGL burn and the end credits were retired with `story-film.ts` and `film-burn.ts`.
- **Booking funnel** (phase 2, 2026-11-20; replaced the same day's "Booking request"): consult-first, after the heirloom studios, in three pieces. **The cover** (`src/components/funnel/OverlapCover.astro`, `src/styles/funnel-cover.css`, used by `/contact/`, `/guide/` and `/guide/read/`): one of her photographs large on the right (56% of the column from 64rem, on top below that) under a dark veil, and a huge Bodoni Moda headline with its italic turn word in Dusk running from the paper across the photo's edge. The overlap keeps the home cinema's rule: two stacked copies, the real ink heading on paper and an `aria-hidden`, `data-contrast-decorative` paper twin clipped with `clip-path: inset()` to the photo's part of the box (horizontal from 64rem, vertical below, both from the same `--fc-seam` and `--fc-rise` properties), never a blend mode. Under it the line, the three promises as tracked capitals after short ink rules (Complimentary, No obligation, "I reply within one business day" with a dashed "Placeholder" tag until Erin confirms it) and one outlined square "Begin your request" link. With motion both copies rise 28px into place together, never hidden on the way (a first-screen h1; they rose out of SplitText masks until 2026-11-20), and the photo settles from a 1.08 zoom (`src/scripts/funnel-motion.ts`, GSAP). The ink copy carries the inverse of the twin's clip, so it is drawn only on the paper side. **`/contact/`, "Reserve a complimentary consultation"** (`src/components/booking/BookingForm.astro`, `src/styles/page-booking.css`, `src/scripts/booking-form.ts`): after the cover, "How it unfolds", four steps (We talk, We plan, The sitting, Your portraits; hers from the Studio's Post-inquiry roadmap once written) with huge Dusk italic Roman numerals behind each name like folios, the name's ink rule overlapping the numeral's foot, four columns stepping down 2.5rem each from 64rem. Then the request on the shared `.split`: ONE `<form>` of four `<fieldset>` chapters (I. Who it is for: four tall 4:5 photo cards, Family and children, Portrait (just me), Model or creative, Something else, the photo a little grey until hovered or chosen, its number large in paper italic over a dark foot; II. A little more: only the chosen kind's questions, from `src/lib/booking-message.ts`, as chips and single ink underlines, then one shared "Rough timing or dates"; III. In your words, optional except for "Something else"; IV. How to reach you) beside an ink card ("A conversation first, _always_." and the promises again) and "Before you ask", five native `<details>` questions under hairlines with a drawn plus, sticky from 64rem and under the form on a phone. The branch: the script hides and `disabled`s the other kinds' questions; without JavaScript `:has()` does the hiding, and with neither every kind's questions are listed under a small italic heading; the routes write only the chosen kind's answers. With motion one chapter at a time (progress line, Continue, Back, focus on the heading); reduced motion and no JS stacked. Send ("Reserve my consultation") is the page's one filled Dusk button. After sending: "Thank you, <first name>." very large, her note, the reply promise, "Signed," and the sitting guide's invitation. **The sitting guide** (`/guide/`, `/guide/read/`, `src/styles/page-guide.css`, words in `src/data/sitting-guide.ts`): `/guide/` is the preview (the cover with "The sitting _guide_" and what it covers; "In this guide" as ruled contents rows, numeral, huge title, lede and note count, inverting to ink on hover; a pull line in the display italic beside two offset photos; three notes from chapter I; then the ask on an ink band, "Send me the _guide_", with GuideCapture); `/guide/read/` is the guide, noindex and out of the sitemap, set like a feature (the cover with a chapter strip, each chapter a 14rem Dusk italic numeral over its title, lede and a photo on alternating sides, its notes as ruled rows, heading left and words right, placeholders in muted italic) closing on the one filled button to `/contact/`, with print styles. **GuideCapture** (`src/components/funnel/GuideCapture.astro`, `src/scripts/guide-capture.ts`) is an underlined email field with an outlined square send; **GuideInvite** (`GuideInvite.astro`) is the compact hairline band for any page (small photo, "The sitting _guide_", one line, the capture on one line, "See what is inside").
- **Archive canvas** (`ArchiveCanvas.astro`): every photo on a draggable canvas; a plain grid on touch and under reduced motion.
- **Kind words** (`KindWords.astro`, block `kindWords`, 2026-11-20): clients' words as ruled editorial rows under an ink rule, like a magazine's letters page: "No. 01", the client's square portrait (a labelled placeholder until there is one), the quote long and large in Bodoni Moda with a hanging Dusk italic quote mark, then the name in ink and the kind of sitting in muted ink after a short rule, both small tracked capitals. Read from Testimonial documents (picked, or all, featured first). A quote not ticked Confirmed carries "Placeholder: replace with a real client's words" in Dusk. "One at a time" stacks the rows and cross-fades every 8s over 1.6s, holding under the pointer or focus, with a Pause link; reduced motion, no JS and print show the list.
- **Back to top**: no floating button. The footer's small print ends with "Back to top" in ink capitals (a plain `#top` link).

## 6. Do's and Don'ts

Motion: slow optical easing `cubic-bezier(0.22, 1, 0.36, 1)`; scrolling stays native (rule 5). Every effect has a reduced-motion and a touch fallback, and hidden start states sit under `html.motion`, so the page reads without JavaScript. The inner pages' band hand-offs (colour bleed, shutter, stacked sheets; `src/scripts/jewel-motion.ts`, `docs/agent/animation.md`) still run on the retuned jewels.

**Do**

- Keep deep rose for booking actions only.
- Let two photographs sit side by side; cut copy wherever a photo can carry it.
- Use the pen face for a few words at a time: a sublabel, a heading's tail, an attribution.
- Keep placeholders visibly placeholders (prices `$[price]`, dates `[date]`, magazines `[Magazine]`) until Erin supplies them.
- Use stand-in photos that are labelled as stand-ins, never her photographs in the repo.

**Don't**

- Don't use rose for a heading, a band, a quote or decoration.
- Don't frame photos in cards, shadows or rounded corners; only buttons are round.
- Don't set a sentence in the pen face, and don't fake an italic for Marcellus.
- Don't use blush pink or wedding-template copy.
- Don't write an em-dash in public copy.
