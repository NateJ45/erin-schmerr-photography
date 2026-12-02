# Design directions: families first (2026-12-02)

Throwaway static mockups for the Tate Fine Art Photography homepage, reworked so that parents booking a family or children's session are the main visitor. Nothing here is site code. Open `index.html` to compare.

## Decision

### 2026-12-02: picked direction E, Split-screen

Why: Nathan, "Go with E". E was built from the references he sent himself (Avagyan, Jovana Rikalo, Brett Stanley), after round 2. Rejected: A The Gallery (too quiet and formal for families); B Wordmark and Strip (spends the first screen on the name); C Bright Rooms (loud, heavy slideshow on phones); D Contact Sheet (busy, sells the craft over the children).

Carry forward:

- **Type:** Big Shoulders Display 900 for the stacked wordmark and the tall hero words; Marcellus for headings; Karla for body; Mrs Saint Delafield only for short pen sublabels (nav, "start to finish", the quote's attribution), never for sentences.
- **Palette role:** warm cream ground (#f1e9dd), one pale sage panel (#dfe7df, ink #2f4a40), deep rose (#a8434f) for every booking action and nothing else. Light only.
- **Shape:** pill buttons (radius 999px); photos square-cornered, no shadows, no frames.
- **Header:** stacked wordmark top-left over the hero; links with pen sublabels; rose "Book your session" pill; "Client galleries" as its own link; nav follows what parents look for (Sessions, Minis, Wall art, About, Editorial).
- **Hero:** two full-height photos side by side that change together (the right half a beat later), three tall words on the seam, a short line and one "Book a session" button bottom-left, a 01 to 05 pager bottom-right. Needs a bottom scrim for text contrast.
- **Sections, in order:** Meet Erin (portrait plus three short paragraphs, two pills); "One afternoon, start to finish" (sticky sage panel with sessions and starting prices beside one unbroken scroll of a single session); Mini sessions as three photo tiles with a status label; Made for your walls (one full-bleed photo); one kind-words quote; an "As published in" line linking to the editorial work.
- **Density:** light, about 45 words a screen; copy is cut wherever a photo can carry it.
- **Motion:** paired crossfade with a slow zoom-out (1.6s fade, 7s settle), words rise in on load, gallery figures rise in on scroll. All of it off under reduced motion.

## Brief

- **Who:** Erin Schmerr, Tate Fine Art Photography, fine-art portrait photographer in West Chester and Cincinnati, Ohio.
- **Visitor:** a parent, mostly on a phone, deciding "do I want my kids to look like this, and how do I book?" Secondary: editors and collaborators who want the editorial work and press.
- **Personality:** artful, bright, unhurried. The feeling to leave with: "she'd make my children look like a painting, and booking her is easy."
- **Must appear on the homepage:** one booking path in the header and the hero; "West Chester and Cincinnati" in plain words; session types (family, little ones, signature fine-art); how a session works in a few steps; place-named kind words; the magazine work as proof ("as published in"), with a way into the stories and press, but never leading.
- **Style asked for:** full-bleed, bold, arty, bright and airy, stylistic. Light only (rule 3).
- **References:** M. Fisher (oversized serif wordmark over an edge-to-edge photo), House of Honey (bold wordmark mixing a heavy sans with an italic, bright and joyful; the layout, not the pink), FC Porto memorial (light half with big serif beside a changing photo half), Martín Briceno (full-screen showcase with a strip of entries).
- **Avoid:** wedding-template script logos and blush pink, "capturing your forever" copy, card shadows around photos, Instagram embeds.
- **Must NOT look like:** the current Tate site (dark cinematic film reel with magazine covers) or the starter's own homepage.

Business facts confirmed 2026-12-02 and built into every direction: sessions show a starting-at price (figure still to come), the product is wall art and heirloom albums chosen at a viewing, mini sessions run a few dates a year, and sessions happen outdoors or in the family's home (no studio).

Photos are Unsplash stand-ins (`photos/`, sources in `photos/SOURCES.txt`), chosen to show the kind of light and moment Erin's own work would fill. Publication names, prices and quotes are placeholders until Erin confirms them.

Round 2 (same day): the first four mockups read as generic templates, so all four were rebuilt, each around one real reference from the Details library and one art concept, with real photographs and motion. Motion is skipped for automated screenshots and when the visitor asks for reduced motion.

| Direction | Details reference (what was taken)                                                                                                                                                                                                                                                    |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A         | M. Fisher "Discover Work": split serif title at opposite edges with a crosshair, numbered figure grid, rise-in                                                                                                                                                                        |
| B         | Goodside: giant wordmark, bordered intro band, drifting photo strip that eases to a stop on hover                                                                                                                                                                                     |
| C         | House of Honey: heavy wordmark with an italic accent, corner tags, full-bleed slideshow with a clip wipe                                                                                                                                                                              |
| D         | No site reference: a photographer's own contact sheet, grease-pencil picks and taped proofs                                                                                                                                                                                           |
| E         | Nathan's picks: Avagyan (paired photos, tall words on the seam, one unbroken gallery), Jovana Rikalo (photos that change on their own with a numbered pager, cream "Meet" band, pen-script sublabels, workshop tiles), Brett Stanley (stacked wordmark, "Book your shoot" in the nav) |

## Archetype assignment

| Direction | Archetype             | Working name               |
| --------- | --------------------- | -------------------------- |
| A         | Editorial / magazine  | The Gallery                |
| B         | Poster / typographic  | The Wordmark and the Strip |
| C         | Image-led / cinematic | Bright Rooms               |
| D         | Index / directory     | The Contact Sheet          |
| E         | Split-screen          | Side by Side               |

## Divergence table

| Axis              | A The Gallery                                         | B Wordmark and Strip                                   | C Bright Rooms                                         | D Contact Sheet                                           | E Side by Side                                                   |
| ----------------- | ----------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------ | --------------------------------------------------------- | ---------------------------------------------------------------- |
| Layout structure  | Asymmetric numbered figure grid, ruled catalogue rows | Full-width bands stacked between hairline rules        | Full-bleed colour-field bands, staggered three columns | Light-table grid with film strips and an index table      | Split hero, then a sticky panel beside one unbroken photo scroll |
| Nav pattern       | Fixed mix-blend header over everything                | Three-part bar with a centred "T" roundel              | Top bar of links ending in a "Book" arrow              | No nav bar: name and one boxed "Book" button              | Overlay links with pen-script sublabels, rose "Book" pill        |
| Hero structure    | Full-width photo, then a split title across the page  | Type-only: the wordmark fills the screen               | Full-bleed slideshow under a heavy wordmark            | Statement headline with a drawn circle, then film strips  | Split: two photos side by side, tall words on the seam           |
| Type pairing      | Cormorant Garamond + EB Garamond (all serif)          | Gloock + Schibsted Grotesk (display serif + grotesque) | Archivo Expanded 900 + Bodoni Moda italic              | Instrument Sans + IBM Plex Mono + Caveat for pencil notes | Big Shoulders Display + Marcellus + Karla, pen script accents    |
| Density           | Medium (about 70 words a screen, 7 sections)          | Airy (about 30 words a screen, 6 sections)             | Very airy, image first (about 20 words a screen, 7)    | Dense (about 130 words a screen, 8 sections)              | Light (about 45 words a screen, 7 sections)                      |
| Imagery treatment | Framed figures with numbers, one print hung on a wall | A drifting strip of uncropped photos, photo pills      | Edge-to-edge photographs wiping across the screen      | Contact-sheet frames, marked picks, taped proofs          | Paired photos changing together, one session in order            |
| Colour role       | Warm paper ground, one painted sage wall, no accent   | Pure white, black type, the photos are the only colour | Several bright grounds (sky, apricot, butter), tomato  | Grid-paper ground, one grease-pencil red for marks only   | Cream ground, one sage panel, rose for every booking action      |

## The directions

### A: The Gallery (editorial)

- **Bet:** parents pay for art, so the homepage should feel like walking through her exhibition, with each session a work in the catalogue.
- **Rejects:** no buttons in the hero, no cards, no bright colour; the only accent is a painted wall.
- **Costs:** the quietest of the four; the serif-only type can read formal; the figure grid needs careful photo choice.

### B: The Wordmark and the Strip (poster)

- **Bet:** a confident name and a stream of real moments sells better than any headline.
- **Rejects:** no hero photo, no buttons, no cards, no colour but the photographs.
- **Costs:** the strip needs a dozen strong photos; the giant wordmark spends the first screen on the name.

### C: Bright Rooms (image-led)

- **Bet:** joy is contagious; big bright photographs moving across colour fields make a parent feel the day before they read a word.
- **Rejects:** no white page, no small photos, no serious editorial tone; press sits in one dark strip near the end.
- **Costs:** loud; the slideshow is heavy on a phone; the colours must be retuned to her photographs.

### D: The Contact Sheet (index)

- **Bet:** showing the craft (the roll, the picks, the print) makes parents trust the artist and want the wall piece.
- **Rejects:** no hero photo, no polished cards, no centred text; the page is a working surface.
- **Costs:** busy; the hand-drawn marks must stay crisp; needs a run of photos from one session to read as a roll.

### E: Side by Side (split-screen)

Added after round 2 from references Nathan sent (Avagyan, Jovana Rikalo, Brett Stanley).

- **Bet:** the photographs do the selling, so the page is mostly pictures that change on their own and one unbroken session to scroll through.
- **Rejects:** no long copy, no cards with shadows, no white page; the nav follows what parents look for (sessions, minis, wall art, client galleries), not genres.
- **Costs:** needs about twenty strong photos, including one whole session in order; the hero must be curated as pairs.
