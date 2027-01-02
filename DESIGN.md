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
- **One edge.** Words start on the same left edge as the logo, on every page and at every width (2027-01-01). The page column (`--container-content` in `globals.css`) grows with the screen to 110rem, and a band that fills the screen places its words with `--page-edge`. Never give a full-width band its own side padding.
- **Short words.** About 45 words a screen. Words that are not ready never show (2027-01-01): `src/lib/public-words.ts` decides what a visitor may read, the preview shows the gap in place, and Studio Home lists it under "Still needed from you" (`src/lib/still-needed.ts`).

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

**One sage panel per page** (inner pages since 2026-12-02, PR A of the inner-page rebuild). The jewel cadence (`src/lib/jewel-cadence.ts`) no longer alternates colour bands: `assignJewels` gives the first row that may be a colour field the sage surface and every other row cream, and `jewelAt()` gives hand-built pages (the Stories, Press and Archive heads, the guide's pull, the booking path, a story's sticky panel) the same sage. The four keys stay (stored data and the measured surfaces name them): `magenta` is Sage `#DFE7DF` (sage ink), the one dealt; `wine` is Deep sage `#2F4A40` (cream ink, kept for the footer), `amber` is Linen `#E5D8C5`, `forest` is Walnut `#4A3A2F`. No rose band. How a band gets its colour is unchanged: never a colour field on a block (rule 9); `SectionRenderer` wraps the row in `<div class="jewel surface-jewel-*">` and `.jewel` re-points the tokens inside.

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

The home is seven page-builder blocks in this order (`DEFAULT_HOME_SECTIONS` in `src/data/defaultSections.ts`; `scripts/set-home-families.mjs` writes the same to the dataset). The first six live in `src/components/home/` and `src/sanity/schemaTypes/homeSections.ts` (kindQuote in `kindWordsSection.ts`). With no photograph set, each block draws a labelled Unsplash stand-in from `src/assets/placeholders/families/` (`src/lib/family-placeholders.ts`), never her work. What each one shows, the place it fills and its focal point are in `src/lib/stand-ins.ts`, and the Studio names every one that is showing: none may be left when the site opens.

- **Paired hero** (`PairedHero.astro`, `pairedHero`): full height, two photographs side by side that change together, the right half 450ms after the left, a 1.6s crossfade then a hold. Three tall Big Shoulders words sit on the seam and rise in on load (`aria-hidden`; the h1 is the Marcellus line at the foot). One white pill "Book a session" bottom left, an `01` to `05` pager bottom right with a Pause button (WCAG 2.2.2), and a scrim at the foot. On a phone, or any screen taller than it is wide, each half is a narrow strip with the faces in its upper part, so the words, the pager and the line stack up from the foot instead (2027-01-01). The first pair is server-rendered visible and eager; the rest stay `display:none` until the page has loaded (or the pager is used), because lazy loading alone fetches every stacked slide at once and pushed the largest paint past the 4.5s Lighthouse gate. Motion runs only under `html.motion` and not in automated browsers; Pause shows only when something moves. Up to five pairs.
- **Meet band** (`MeetBand.astro`, `meetBand`): on the shared `.split` with the picture first, a 4:5 portrait with "Meet Erin" over a scrim, a lead sentence in Marcellus, two short paragraphs, a rose pill and a ghost pill.
- **Session scroll** (`SessionScroll.astro`, `sessionScroll`, `id="work"`): the sage panel, sticky full height from 54rem, beside one unbroken stream of one session's photographs. The panel holds the heading with its pen words, a line, the sessions (name, note, and the starting price once the Sessions page has one) between hairlines and the rose "Book your session" pill. Frames are full width or half; two halves in a row pair up. Each frame rises in as it scrolls into view. Below 54rem the panel sits above the stream, static.
- **Mini sessions** (`MiniSessions.astro`, `miniSessions`, `id="minis"`): an uppercase Marcellus heading, one line, three 4:5 tiles, each one link (a single `<a>`, 44px or more, visible focus ring) into `/contact/?topic=&about=<title>` via `sessionBookingHref()`. A status chip in the photo's top-left corner, derived from `bookingStatus` (open: rose "Spots open"; booked: ink "Fully booked"; list: white "Waitlist"), then the title, when and where, and a small underlined action line (open: the booking label; booked: "Hear about the next date"; list: "Join the waitlist"). Only an open date goes into the booking form; the other two lead to the box below. The tile's own link field is no longer read. A tile shows only with a real date (2027-01-01); one with a date and no photograph shows the date large instead. With no dates at all the block is a short band: the heading and its pen line in the narrow track, one sentence and the box in the wide one. **The box** (`src/components/funnel/MiniList.astro`, 2027-01-02, after two first-time visitors were sent from here into the four-chapter form): "Tell me when the next dates are out", an email, an optional first name and the ink pill "Put me on the list" on one line, then exactly what happens (one email, then off the list). It sits under the tiles too, on a hairline. The words are `MINI_LIST` in `src/data/funnel.ts`.
- **Wall feature** (`WallFeature.astro`, `wallFeature`, `id="wall"`): one full-bleed photograph, the tall Big Shoulders heading, one line and a white pill over a scrim that darkens from the left.
- **Kind quote** (`KindQuote.astro`, `kindQuote`): one family's words centred in Marcellus with the attribution in the pen face, sage ink. It reads one Testimonial (the one picked, else the first featured) through `src/lib/kind-words.ts`. A quote not ticked Confirmed is left out of the public page, and the block with it when none is left. An optional `photo` (2026-12-06) puts a 4:5 portrait beside the words on the shared `.split--media-first` (picture on the narrow track, words left-aligned, stacked below 64rem); empty keeps the centred quote alone.
- **As published in** (`PressContents.astro` with `variant="line"` on the home): one ruled line, "As published in", the magazine names, a "Placeholder titles" note while they are placeholders, and "See the editorial work" to `/press/`.

### The quiet pages (direction E)

Privacy, the 404, the sitting guide's read view (`/guide/read/`), the newsletter archive and issues, and the email landing pages (`/email/confirmed/`, `/email/unsubscribe/`, `/email/link-problem/`) share one grammar (2026-12-02, PR E; styles `src/styles/page-quiet.css`): a cream page; a Marcellus h1 (capped at 4.5rem, leading 1.05) with a few words in the pen script on their own line under it (`.q-pen`, sage ink); a Karla lede; one reading column of about 40rem; and one pill from cta.css, ghost ink unless it books, rose when it does. At most one sage panel: Privacy's date and contents, the guide's close, an issue's note. **404**: the words and two pills, home (ink) and "Book your session" (rose), beside one photo pair (the two the Sessions page opens with; the 404 document's own image takes the left place when set), the second photo dropped a step; the site search field under the pills when search is on. **Privacy**: the masthead, then the policy as ruled, numbered sections in the reading column, the date and contents above it in the sage panel. **Guide read view**: the masthead and the chapter list, then each chapter's number, title, lede, one 3:2 photograph and its notes as ruled rows (a note that needs her answer waits for it: `src/lib/answers.ts`); it closes in the sage panel with the rose "Reserve a complimentary consultation". **Newsletter**: ruled lists of issues and items. **Email pages**: the note, then one ghost pill (on the unsubscribe page, the unsubscribe button itself).

### Chrome

- **Header** (`Header.astro`, `src/styles/chrome-header.css`, "Direction E" section): server-rendered (rule 4). The stacked wordmark (`Wordmark.astro`: the name's first word in Big Shoulders 900 capitals over the rest at 0.42 of its size, 700, tracked 0.12em; live text, ink on cream, white over the hero). Inline links from 1024px, each with its pen sublabel under it (`navLink.sublabel`, optional, at most 24 characters; `aria-hidden`, the label carries the name; 1.55 to 1.9rem, because this script stands a quarter of its size). The booking pill ends on the page's right edge. The rose "Book your session" pill. Below 1024px a "Menu" button opens the phone menu. Over the paired hero the bar is see-through with white words and sits over the photographs (`data-over`, the bar's negative margin); it turns solid cream once scrolled. The default menu (no Site settings items): Sessions, Minis, Wall art, About, Editorial. "Client galleries" waits for the gallery provider (PENDING 37).
- **The menu** (`MobileNav.astro`, "the jewel flood", 2026-11-20): unchanged in structure; its sheets and panel take the retuned jewel tokens (deep sage, sage, linen). Huge display names now set in Marcellus. It is up in 0.8s and gone in 0.7s, and a tap on a name works from the first frame, before the panel has risen (2027-01-02).
- **Footer, "the jewel close"** (`Footer.astro`, `src/styles/chrome-footer.css`): unchanged in structure, now on the deep sage field with cream type and linen for the accent word: the reveal, the huge "Book a complimentary consultation" link, the index, "Tate" across the column with her photographs inside the letters, the cursor trail, the small print. The accent word no longer slants (Marcellus has no italic). Its top space belongs to the panel, so it is the same with or without the big booking line, and while the panel grows into place its rounded sides stay narrower than the page's margin, so no word is cut (2027-01-01). Its labels are the plain Karla label, in sentence case.
- **One booking label** (2026-12-06): every link to the request says "Book a consultation" (`src/data/booking-label.ts`; the headline form is "Book a complimentary consultation", the send button "Book my consultation"). A label typed in the Studio still wins; `scripts/set-booking-label.mjs` moved the stored ones.
- **Frosted header and phone booking bar** (2026-12-06): once the page has moved, the header is paper at 86% with a 14px backdrop blur (solid paper where unsupported). Below 768px the family phone action bar (`ActionBar.astro`, card 191) defaults to a booking bar ("Complimentary, no obligation" and the rose pill) when Site settings chooses none, restyled in `chrome-header.css`; it hides at the footer and on the booking page, and steps aside while the page's own booking button is on the screen, so the same button never shows twice (2027-01-02).
- **See it, read it, then book** (2027-01-02, after two first-time visitors): the menu's "Sessions" and the home's "See the sessions" open `/sessions/`, and each of the home's session rows opens that session's own part of it (`/sessions/#families`, the name made into an address by `sessionAnchor()`). Only the offers on the Sessions page open the request, on chapter II with the session chosen: `/contact/?topic=<kind>&about=<name>` (`src/lib/booking-link.ts`). A creative session also has two plain links, to the stories and to the archive by decade. The request shows its four chapters as a rail that ticks (`.bk__steps`), and on a phone the request comes before the photo.
- **Buttons** (rule 17, one family, `src/styles/cta.css`): every button is a pill (radius 999px, Karla 600, sentence case, 44px tall). `.tate-cta` (CtaLink) and `.fam-pill` (the home's blocks) are two names for it. Rose fills a button only when it books: CtaLink asks `isBookingHref()` (`src/lib/booking-href.ts`: `/contact/`, `/guide/`, a `#book` anchor) and draws the rose pill (`--book`) or the filled ink pill (`--ink`); the outline pill (`--ghost`) is ink, rose only on a booking link; `--light` is white with ink text over a photograph. The home's blocks pick `--ink` / `--book` with the same helper. The header's `.fam-book` is the rose pill; the header's other `.bq-button`, the phone menu's `.jw-button`, Sessions' `.sx-button`, the booking and guide sends (`.bk__send`, `.gc__send`, `.fc-jump`, rose: they book) are drawn to the same metrics in their own files.

### Retired from the home (kept in the block library)

The Cinema (`coverHero`), the proof strip, the craft notes, the crew list and the signed close are no longer on the home. Their block types, components and documents are untouched, so any of them can be added back from "+ Add item"; their descriptions below are kept for the inner pages that still use them. The Cinema's own description lives in git history (DESIGN.md before 2026-12-02).

### Inner pages rebuilt in E's idiom

PR B of the inner-page rebuild (2026-12-02, PENDING 37) rebuilt About and Sessions. The shared pieces are in `src/styles/inner-e.css` and `src/components/shared/`, for the later PRs to take: the **photo-pair opener** (`PhotoPairOpener.astro`, the still form of PairedHero: two photos side by side, square-cornered, then the h1 in Marcellus with a few words in the pen script as its tail and one line in Karla, all on the cream under the photos, no scrim, no motion), the **panel and stream** (`PanelStream.astro`, SessionScroll's shape: a sticky sage panel, #dfe7df with ink #2f4a40, beside photographs that scroll by, captions over a scrim; `flip` puts the panel on the right; below 54rem the panel sits on top), **numbered lines** (`.e-lines`: "01" in Marcellus, the line beside it, hairlines between; `--cream` on the page ground), the **hairline accordion** (`.e-qa`, native `<details>`, a thin plus that turns to a minus) and the **closing ask** (`.e-close`, centred, one pill). A block that draws its own sage panel (`OWN_SAGE_BLOCKS` in `src/lib/jewel-cadence.ts`) stops the cadence dealing another, so the page keeps one. A few blocks borrow a photo from a sibling block in `SectionRenderer`, so no field was added (rule 1).

- **About page** (`/about/`, blocks in `src/components/about/`, styles `page-about.css`). **Opening** (`AboutOpening`): the photo pair (the block's own photo and the Approach's), the headline as h1 (underscores dropped, no italic) with the eyebrow as its pen tail, the line under it. **Story** (`AboutStory`): the shared split like MeetBand, her portrait 4:5 in the narrow track, the heading with the eyebrow as a pen tail, the story in Karla. **Approach** (`AboutApproach`): the page's one sage panel, through PanelStream: the eyebrow, the statement, her approach as numbered lines (one per paragraph) and her own words with the credit in the pen script; beside it the Process figures scroll by, captioned "Fig 01." onwards (the `processFigures` block then draws nothing; alone it draws its own PanelStream). **As seen in**: the one-line press contents (`PressContents variant="line"`). **Kind words**: on About the `kindWords` block draws one quote through `KindQuote`. **Signed close**: unchanged. No motion; `about-motion.ts` is gone.
- **Sessions page** (`/sessions/`, blocks in `src/components/sessions/`, styles `page-sessions.css`, placeholder data at `/styleguide/sessions/`). **Opening** (`sessionsOpening`): the photo pair (its own photo and the Experience's), the line as h1 with the turn ("a story") as its pen tail, the intro under it. **The experience** (`sessionExperience`): the shared split, the signature step's photo held still beside six numbered lines (name, when, words), the signature step marked in the pen script. **The ways in** (`sessionOffers`): the heading on cream, then each session as a PanelStream, sides alternating: kicker, name, line, "Sessions from $[price]" (the Studio's figure once typed) and the rose "Book this session" pill in the sticky sage panel, the session's photograph beside it with what it includes, or its tiers as numbered lines with their rows, under the photo. **A note on investment** (`investmentNote`): the split, her note signed in the pen script, the ledger as hairline rows (a figure hidden while empty). **Heirlooms** (`heirloomsSpec`): WallFeature's pattern, one photo full bleed with the heading in Big Shoulders, the intro and a white "Ask about prints" pill; under it on cream the pieces as numbered lines with their specs, and the wall sizes as hairline rows. **The team** (`sessionTeam`): the split, one hairline row per collaborator, the role where the number goes. **Questions** (`sessionQuestions`): worries as numbered lines, then the questions as the hairline accordion beside the heading and a quiet "Book a session" link. **The close** (`sessionsClose`): centred, the heading with the big word as its pen tail, a line, one rose pill (the Studio's label) and the reply note; the page's `[data-final-cta]`. Money is only ever a Studio field. `sessionSittings` (not on the page) keeps its columns, restyled plainly.

### Editorial pages (direction E, 2026-12-02, PR D of the inner-page rebuild)

Families come first; the editorial work stays one link down ("Editorial" in the menu goes to `/stories/`). These four pages share `src/styles/magazine.css` and the helpers in `src/lib/magazine.ts` (`pairUp()`, `storyPen()`, `streamRows()`, `byDecade()`, `plateNo()`), with the same cream ground, one sage panel, Marcellus titles and the pen script only for a year or a decade.

- **Stories** (`/stories/`, `src/components/magazine/StoriesContents.astro`): the sage head ("Stories" with its count and a line in her voice), then the archive's decades (`DecadeDoors.astro`, 2027-01-02: "Every photograph, by decade", each a small square photograph, the decade in Marcellus and how many photos it holds, two by two on a phone, one row from 64rem; each opens its own part of `/archive/`; the picture is the cover of the decade's last story, never one of the two covers right under the row; fewer than two decades and the row is not there), then every story's cover at 4:5, two side by side from a phone up, 6px apart. Under each cover the title in Marcellus, then the year in the pen script (`storyPen()`: the year it was made, else "the 1950s" from the decade its look comes from) and the magazine it ran in, small. The Studio's drag order. Grid only: the List / Grid toggle, the floating cover and the decade chapters were retired (the list's one extra, the magazine, now sits under the cover). Each cover carries `transition:name` `story-cover-<slug>` (`view-transition-class: story-cover`, a 700ms morph, none under reduced motion) and grows into the story's opener.
- **A story** (`/stories/<slug>/`): THE OPENER, the cover and the next photo as a pair at 4:5 (sized to the screen's height from 54rem so the title shows; the cover alone when the story has one photo), the cover holding the shared transition name; under it, centred on cream, "Stories" (a link), the title in Marcellus with the year in the pen script beneath, and her line. THE STORY, the home's session-scroll pattern: one unbroken scroll of the remaining photos (`streamRows()`: two portraits in a row side by side, anything wider, or a lone portrait, full width; each keeps its shape) with the plate number, her caption and the camera line under each, beside the page's one sage panel, sticky from 54rem (`top: 6rem`, clear of the header; a panel taller than the screen sticks by its foot instead, so the pill is always on screen: a few lines of script on the page set `--ed-panel-top`, and without JavaScript the pill shows at the story's end). The panel: "Credits" (Photography, then the cast and crew, linked), then Published in, Issue, Published, Started from, Place, Photographed, then the ask, "Want a sitting like this one?", a line and the rose "Plan your sitting" pill. Below 54rem the photos come first and the panel follows them. THE TURN: Previous and Next as a pair of covers with their titles (the first story follows the last), carrying the same transition names. The magazine spread (masthead, blurred surround, two-layer title), the editorial runs and the jewel ask band were retired; no film, slideshow or jewel hand-off plays here.
- **Press** (`/press/`): the sage head reads "As published in", the words of the home's closing line, with the count. Then one ruled list, newest first: each entry the tear sheet at 4:5 (6rem, 9rem from 48rem) beside the story it ran (else the issue) in Marcellus, "Magazine, Month Year · Read the story", and the year in the pen script. An entry links to its story (derived in `getPublications()`), else the feature, else is plain text. The first entry of each year carries `id="press-<year>"` (or `press-undated`), the About page's contents anchors. Hover underlines the title; nothing fills or floats.
- **Archive** (`/archive/`): the sage head with the count, then every archived photo as a square grid (two across, three from 48rem, four from 64rem, 6px apart), in decades oldest first with each decade's name in the pen script ("the 1950s", `byDecade()` over each photo's story decade). Each photo opens its story. The draggable canvas was retired.

### Shared pieces and the block library

Every page is in E's idiom since 2026-12-02 (PRs A to E of the inner-page rebuild), so the "carried over" section is gone. What stays here is shared by several pages, or is a block kept in the library (several have been off the home since direction E). The block entries were written for Soft Focus Editorial: read "Bodoni Moda" as Marcellus, "Jost" as Karla, "Dusk" as sage ink, any "italic" as upright, any "huge" size as capped at 4.5rem, and any "jewel band" as the page's one sage panel (or cream), and restyle one fully in E's idiom before it goes back on a page.

- **Proof strip** (`ProofStrip.astro`, block `proofStrip`): one slow line under the slides: the press features from Publications (the magazine in the display face, what ran small beside it) with quotes in her own words between them, set in the display italic with where she said them. It is the Published marquee's machinery (pausable, still under reduced motion, without JS or with fewer than four items).
- **Craft notes** (`CraftNotes.astro`, block `craftNotes`): "How I get the look". The heading in the text track of the shared split, held in view from 1024 up; numbered notes (an italic numeral, a title, a sentence) parted by hairlines in the other track.
- **Crew list** (`CrewList.astro`, block `crewSection`): a short paragraph beside a crew list set like a story credit (role small, name in the display face), on the shared split.
- **Signed close** (`SignedClose.astro`, block `signedClose`): the last band, on paper, not a dark panel. A large heading, then the note, the page's one filled Dusk button and "Signed," with her name in Bodoni Moda italic (never a script font).
- **Focus image** (`FocusImage.astro`): every photo renders over its own LQIP blur and resolves to sharp as it loads and enters view. Reduced motion shows it sharp at once.
- **Credit block** (`CreditBlock.astro`): a two-column definition list (role, then linked name), set like a magazine credit.
- **Story index** (`StoryIndex.astro`): selected stories as a grid or a list, with a toggle; in list view, hovering a title reveals its cover.
- **Published marquee** (`PublishedMarquee.astro`): "As published in" on the left and the magazine names in one line beside it (stacked on phones). From four names up it scrolls slowly (at least 40s a lap), pausing on hover, keyboard focus and its Pause button; fewer names, JS off or reduced motion keep the still line.
- **Tear-sheet stack** (`TearSheetStack.astro`): the newest tear sheets fanned and overlapping like prints on a table, with the list of features beside them; pointing at a feature or a sheet lifts that sheet. Reduced motion keeps the overlap and drops the turn and lift.
- **Booking funnel, direction E** (2026-12-02, PR C of the inner-page rebuild; `/contact/` and `/guide/`). **The opener** (`src/components/funnel/SplitOpener.astro`, `src/styles/funnel-opener.css`): on the shared `.split`, the label, the Marcellus headline (capped at 4.5rem, its `_word_` roman and sage), optional pen words under it, the line and a short list between hairlines in the wide track; ONE tall photograph (3:4, never taller than the window) in the narrow track, sticky under the header from 64rem, 4:3 between the words and the rest on a phone, a labelled family stand-in when no photo is set. No veil, no overlap twin. **`/contact/`**: the opener's list is the three promises, and the request (`BookingForm.astro`) runs under it in the same track, so the whole form sits beside the one photo; the four chapters keep their behaviour; inputs are the card cream `#F6F0E7` in a hairline box with a muted-ink rule at the foot (3:1 for the edge), ink on hover and focus; Continue is the ink pill, Back the outline ink pill, "Reserve my consultation" the rose pill. Then **What happens next**, three short steps in the page's one sage panel (numeral, name, a line, each under a sage-ink hairline; pen words "after you send"), then **Before you ask**, the questions as a ruled list in the reading column (44rem). After sending, the opener, form and questions hide and the thank-you takes their place above the sage steps. **`/guide/`**: the same opener (the four chapters as the list, the rose "Send me the guide" pill to `#guide-ask`), the body in one reading column whose parts end in pen-script tails (the contents as ruled rows, a taste of chapter I), her pull line beside two photographs side by side on the `.split` with the attribution in the pen face, then the capture (`GuideCapture.astro`) in the sage panel, its inputs cream and its send the rose pill. **Its pictures (2027-01-01):** each card in chapter I shows the photo of the session it leads to, chosen once on the Sessions page (`src/lib/booking-photos.ts`); families show a labelled stand-in until a family photo of hers is there, never a model shoot. The guide's five pictures (front, wear, prepare, expect, after) are the `guidePhotos` field on the Booking page. **When a request cannot go (2027-01-02):** the send pill turns into "Try again" where it is, and `DidNotSend.astro` opens under it on the soft cream: a Marcellus title, one sentence for what happened and that the answers are still there, then her own pages as outline pills. No red box, no icon, and never a dead end. The same component answers without JavaScript (`#booking-failed`); its words are `NOT_SENT` in `src/data/funnel.ts`. The 2026-11-20 overlap cover (`OverlapCover`, `funnel-cover.css`, `funnel-motion.ts`) is retired: nothing used it once PR E moved `/guide/read/` to its quiet page.
- **The sitting guide's capture and invite**: **GuideCapture** (`src/components/funnel/GuideCapture.astro`, `src/scripts/guide-capture.ts`) is an optional first name and the email on one line, inputs on cream in a hairline box, the rose pill to send (the look is `src/styles/capture.css` and the behavior `src/scripts/capture.ts`, shared with the mini session list, whose pill is ink because it books nothing); **GuideInvite** (`GuideInvite.astro`) is the compact hairline band for any page (small photo, "The sitting _guide_", one line, the capture on one line, "See what is inside").
- **Kind words** (`KindWords.astro`, block `kindWords`, 2026-11-20): clients' words as ruled editorial rows under an ink rule, like a magazine's letters page: "No. 01", the client's square portrait (a labelled placeholder until there is one), the quote long and large in Bodoni Moda with a hanging Dusk italic quote mark, then the name in ink and the kind of sitting in muted ink after a short rule, both small tracked capitals. Read from Testimonial documents (picked, or all, featured first). A quote not ticked Confirmed carries "Placeholder: replace with a real client's words" in Dusk. "One at a time" stacks the rows and cross-fades every 8s over 1.6s, holding under the pointer or focus, with a Pause link; reduced motion, no JS and print show the list.
- **Back to top**: no floating button. The footer's small print ends with "Back to top" in ink capitals (a plain `#top` link).

## 6. Do's and Don'ts

Motion: slow optical easing `cubic-bezier(0.22, 1, 0.36, 1)`; scrolling stays native (rule 5). Every effect has a reduced-motion and a touch fallback, and hidden start states sit under `html.motion`, so the page reads without JavaScript. The inner pages' band hand-offs (colour bleed, shutter, stacked sheets; `src/scripts/jewel-motion.ts`, `docs/agent/animation.md`) still run on the retuned jewels.

**Do**

- Keep deep rose for booking actions only.
- Let two photographs sit side by side; cut copy wherever a photo can carry it.
- Use the pen face for a few words at a time: a sublabel, a heading's tail, an attribution.
- Leave a line out while the fact behind it is missing, and list it on Studio Home (`src/lib/still-needed.ts`). Never print a placeholder, and never fill one with a guess.
- Use stand-in photos that are labelled as stand-ins, never her photographs in the repo.

**Don't**

- Don't use rose for a heading, a band, a quote or decoration.
- Don't frame photos in cards, shadows or rounded corners; only buttons are round.
- Don't set a sentence in the pen face, and don't fake an italic for Marcellus.
- Don't use blush pink or wedding-template copy.
- Don't write an em-dash in public copy.
