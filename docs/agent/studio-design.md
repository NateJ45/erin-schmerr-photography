# The Studio's design: the light table

**Status: built (2026-12-19).** The structure and behavior come from the shared `src/sanity/interface/` (PORTS.md card 241 in the starter, `docs/agent/studio-interface.md`; never edit those files here). What is this site's own: `src/sanity/studioInterface.config.ts` (menu, colors, Home, tables, editor, readiness rules), `src/sanity/lightTable/` (Home's cards, the covers grid, the wordmark, `lightTable.css`), `src/lib/studio-covers.ts` (the photo queries, unit tested), `src/sanity/brandIconArt.tsx` (icons), `src/sanity/studioPen.css` and `src/sanity/StudioSplashMotif.astro`. Where the build differs from the design below, "What came out differently" is right.

## What came out differently

- **Menu:** "Home page and minis" under The website replaces the Mini sessions row, and opens the home page at its sections (the kit has no count for dates marked open; Home's Mini dates card shows them). Business info has its own row. Looking after it folds shut and also holds All content, How the website works and Trash.
- **Stories has a second list, "Arrange the order".** Covers and List draw the website's order but cannot be dragged; the old drag list is one tab along (pane `portfolio;story-order`). `portfolio;story` still opens Stories.
- **Home:** the greeting is a band above the pair, and its weekday is plain words; the pen sits beside "On the table" instead. The pair and contact sheet take two thirds, with Needs you (the design's "Worth doing") and Recent edits under them. Waiting for you says how many and who has waited longest; the people themselves are rows in Needs you, so nobody is listed twice. It counts a request marked New and one marked Needs a person, which is how every request starts until the email is set up (`src/lib/requests-waiting.ts`, 2027-01-02); the shared Needs you, the menu's number and the bell count only New (PENDING 39).
- **Setup list:** replaced by "Still needed from you" (2027-01-01, `src/sanity/lightTable/StillNeeded.tsx`), the first card on Home. It lists every fact and photo only she can supply, grouped by page, one page open at a time, and each row opens the exact field. The list is `src/lib/still-needed.ts`: it reads what is published, so a row goes by itself. The Checkup's rule and the gaps in Live preview (`src/components/Gap.astro`) read the same list. To add a row, add it there and put `<Gap id="...">` where the words would be. **Stock pictures** are named one by one: a missing photograph shows a free stock picture on the website, so each photo row opens to say where each one sits and what it shows, each page says how many it has, and the Checkup lists them all (`stockPicturesRule`). `src/lib/stand-ins.ts` says which picture fills which place; a new place for a photograph gets a `slot()` in `still-needed.ts`.
- **People waiting for mini dates** (2027-01-02, `src/sanity/lightTable/MiniList.tsx`) sits above Mini dates while somebody is on the list: how many, "Copy the addresses" for the Bcc line of one email, "I have written to them" (asks once, then deletes the addresses, as the website promised), and the names with a Remove beside each. It is not rose: rose on Home is a booking request.
- **Tables show one extra column:** Photos, Story it ran, Usual role, Kind of sitting. The covers grid is two, three, four or five across (700, 1200, 1500px). Ticks and bulk actions are in List.
- **Post a photo stays off for stories.** The kit saves a plain `image`; a story's list holds `photo` items, so the result would be invalid.
- **"Add a section" offers this site's own blocks,** and on Sessions only the Sessions blocks. The limit is `sections.allow` in `src/sanity/studioInterface.config.ts`; the form, a paste and the outline beside Live preview all follow it. `src/sanity/siteSectionLists.tsx` narrows the form's own list as well and keeps blocks already on a page, so their rows are drawn. Both use `src/lib/section-choices.ts` (tested).
- **Off:** Sanity's comments, tasks, releases and scheduled drafts. Nothing in this repo or its guides uses them.

Site design it answers to: `DESIGN.md` (Side by Side) and `brand/brand.config.json`. Not PORTABLE.

## The idea in one paragraph

A photographer's Studio should look like a table with prints on it. The website puts one sage panel beside a stream of photographs; the Studio does the same. The **menu is the sage panel**, the page beside it is cream, and the photographs are the only other color. Stories open as covers, not as rows of words. Photographs are square-cornered and unframed, at the 4:5 the website uses. Rose keeps the one meaning it has on the website: somebody wants to book.

## Who edits, and what they do

Erin edits. The studio that built the site helps. The list below is read from the schema, the dataset and `docs/PENDING.md`; the weekly rhythm is an assumption until she confirms it.

| How often            | The job, in her words       | What it touches today                                             |
| -------------------- | --------------------------- | ----------------------------------------------------------------- |
| When one arrives     | Answer a booking request    | Messages tool (the request form posts there)                      |
| After a shoot        | Add a story                 | `story`: cover, photos in order, credits (20 stories, 120 photos) |
| After a shoot        | Credit the people           | `collaborator` (23)                                               |
| A few times a season | Open or close a mini date   | `homePage` page builder, the `miniSessions` block (three tiles)   |
| When one comes out   | Add a magazine              | `publication` (10): issue, date, link, tear sheet                 |
| When one is sent     | Add kind words              | `testimonial` (3), with its Confirmed tick                        |
| Now and then         | Change photos on the home   | `homePage`: hero pairs, Meet Erin, the session, the wall          |
| Now and then         | Change sessions or prices   | `page-sessions` (a Custom page) and the home's session block      |
| Rarely               | Notices, menus, search text | `announcement`, `popup`, `siteSettings`, the SEO fields           |

Counts are from the public dataset on 2026-12-18. Documents, Forms, Newsletter, Popups, RSVP sections and Private pages exist as features and are empty today, so they are reachable but never in front.

## Menu

The menu names the work directly. There is no "Content" item to open first: the collections are the menu.

| Group                | Item                | Goes to (existing tool or desk path)           | Count beside it   |
| -------------------- | ------------------- | ---------------------------------------------- | ----------------- |
| (none)               | Home                | `home`                                         |                   |
| **The work**         | Stories             | `portfolio;story`                              | published stories |
|                      | Photo library       | `media`                                        |                   |
|                      | Magazines           | `press;publication`                            | published         |
|                      | People credited     | `portfolio;collaborator`                       | published         |
| **Bookings**         | Requests            | `messages`                                     | new ones, in rose |
|                      | Mini sessions       | `homePage`, opened at its Mini sessions block  | dates marked open |
|                      | Sessions and prices | the Sessions page document                     |                   |
|                      | Booking page        | `contactPage`                                  |                   |
|                      | Kind words          | `content;testimonial`                          | published         |
| **The website**      | Pages               | `pages;page`, header links to the rest         |                   |
|                      | Live preview        | `presentation`                                 |                   |
|                      | Quick update        | `quick-update`                                 |                   |
|                      | Notices and popups  | `content;announcement`, header links to popups |                   |
|                      | Settings            | `siteSettings`, header links to Business info  |                   |
| **Looking after it** | Checkup             | `checkup`                                      | things to fix     |
|                      | Report              | `report` (only while the build switches it on) |                   |
|                      | RSVPs               | `rsvps`                                        |                   |
|                      | Who can edit        | `people` (administrators only, as now)         |                   |
|                      | Trash               | the kit's Trash list                           |                   |
| Foot                 | Site Guide          | `site-guide`                                   |                   |
|                      | View the website    | the site address                               |                   |
|                      | Collapse, Shortcuts | the shared shell                               |                   |

"People credited" and "Who can edit" are worded apart on purpose: both would otherwise be "People".

**The seldom-used lists stay one click further**, as links in a table's header:

- **Stories:** Stories, Arrange the order (the drag list).
- **Pages:** Custom pages, Built-in pages (Home, About, Contact, Page not found, Privacy policy), Private pages, Saved sections, Redirects, Short links, Documents, Forms.
- **Notices and popups:** Notices, Popups, Newsletter.
- **Settings:** Site settings, Business info, Brand kit, Your business at a glance. ("How the website works" left the menu on 2026-12-19; its pane still opens.)

**Names used everywhere** (menu, top bar, palette, empty states): Stories, Magazines, People credited, Requests, Kind words, Notices. Schema titles do not change.

### Every tool and feature today, and where it goes

The "before" list. Phase 2 ends by walking it.

| Today                                                                                                                                                                                                                         | After                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Tools: Home, Report, Content, Live preview, Messages, RSVPs, Site Guide, Checkup, Media, Quick update, People; Vision in development                                                                                          | All above. Content has its overview page; Vision falls under "More" in development |
| Desk: Help & Guide                                                                                                                                                                                                            | Site Guide; the old paths still open                                               |
| Desk: Start Here (How the website works, At a glance, Brand kit)                                                                                                                                                              | Settings header links, and the Content overview                                    |
| Desk: Site Settings, Pages, Content, Portfolio, Press, Trash                                                                                                                                                                  | Every pane id is unchanged, so saved links, guides and intents still work          |
| Desk: Newsletter (falls to the bottom of the list today)                                                                                                                                                                      | Notices and popups header                                                          |
| Document actions: Publish with the redirect on a renamed page, Unpublish, Discard, Duplicate page, Archive, Save section, Check this page, Undo, Redo, Share draft link, private preview link, QR code, Move to Trash, Delete | The editor's one bar and its "..." menu                                            |
| Panels: Before you publish, Help for this page, Earlier versions, writing help                                                                                                                                                | Same, opened from the editor bar; History joins them                               |
| Badges: Featured, Needs a photo, Add SEO                                                                                                                                                                                      | Same facts, in the one status language                                             |
| Home: quick actions, Your pages, is it live, fix-it, recent edits, visitors, newsletter, ask for help, tour, What's new                                                                                                       | Home below; Your pages becomes the menu and the Content overview                   |
| Page templates in the New menu, page-builder picker, section looks, saved and synced sections                                                                                                                                 | Unchanged                                                                          |
| Live preview: page picker, click to edit, in-canvas controls                                                                                                                                                                  | Unchanged, plus the shared page outline                                            |
| Phone: the Studio as an app, Quick update, Post a photo                                                                                                                                                                       | Unchanged                                                                          |
| Simple view for helpers, and what it hides                                                                                                                                                                                    | Unchanged, plus the one addition under "Decisions"                                 |
| Appearance: System, Light, Dark                                                                                                                                                                                               | Kept, in the account menu                                                          |
| Media library, stock photo source                                                                                                                                                                                             | Kept                                                                               |

## Home

Photographs first, then people waiting, then the rest. Not Auburn's order and not its shapes.

1. **The pair.** Two story covers side by side at 4:5, 4px apart, square corners: the two stories edited most recently. Each is a link to that story, with its title in Marcellus underneath and its status. To their left, on cream: "Good evening, Erin" in Marcellus, the date, one line ("Nothing is public until you press Publish.") and the quick actions. This is the website's hero pair, made of her own current work. With no stories yet, two empty hairline frames and "Add your first story".
2. **Waiting for you.** New booking requests: name, what they asked about, how long ago, Open. The only rose on Home, and only while there is one. Empty: "No one is waiting." in one line, no card.
3. **The contact sheet.** Every story's cover in the website's own order, small, in one strip that wraps (two rows on a wide screen, then "All 20 stories"). Under each: title, photo count, and a pill only when it is not simply Live. The last frame is empty and says "New story". The strip scrolls by itself on a phone; the page never moves sideways.
4. **Mini dates.** The home page's three tiles as they stand: photo, name, when and where, and the site's own three states (Spots open, Waitlist, Fully booked). "Change these" opens the block. The date is free text in the schema, so nothing here guesses whether one has passed.
5. **Worth doing.** One list: Checkup findings, changes not yet published, photos with no description, kind words not ticked Confirmed, and words still carrying a bracket placeholder such as `[price]`. Six, then "Show all".
6. **The website.** Live, Updating or Failed; when it last updated; View the website; visitors and Google clicks when those are connected.
7. **Recent edits**, five, each with its photograph.
8. **Foot:** Site Guide, ask for help, Show me around, How this screen works, What's new, the Simple view switch.

Wide (1440 and up): the pair spans the full width of row one; the contact sheet takes two thirds and Waiting, Mini dates and Worth doing the other third; the website and recent edits close. 760 to 1439: two columns. Below 760: one column in the order greeting, quick actions, pair, Waiting, contact sheet, Mini dates, Worth doing, Website, Recent.

**Quick actions**, pills, in this order: **New story** (the one solid pill), **Answer requests**, **Change mini dates**, **Add a magazine**, **Add kind words**. Each hides when the person lacks the tool.

**Top bar New menu:** Story, Magazine, Person to credit, Kind words, Notice, Page (with its templates).

**Setup list:** see "Still needed from you" above; it took this list's place on 2027-01-01.

Switched off: This Sunday, Rota, Contacts, Church accounts, Requests as a separate tool, Calendar. "Requests" on this site is only the name of the existing Messages tool.

## Collections

**Stories open as a contact sheet**, with a Covers / List switch remembered per browser. Covers: a 4:5 grid, two across on a phone, three from 700px, four from 960px, five from 1280px, 6px apart. Title, year and photo count sit under each; a pill only when it is not Live; the select box and "..." appear on hover or focus and are always visible on touch. The same tabs, search, bulk bar and row menu as the table, because it draws the same rows. Default sort: the website's own order.

| Collection      | Picture               | Columns                              | Tabs                             | Opens sorted by |
| --------------- | --------------------- | ------------------------------------ | -------------------------------- | --------------- |
| Stories         | cover, 4:5            | Shot, Photos, Published in, Featured | All, Live, Drafts, Featured      | website order   |
| Magazines       | tear sheet, 4:5       | Issue date, Issue, Story it ran      | All, Live, Drafts                | newest issue    |
| People credited | none                  | Usual role, Stories they are on      | All, Live, Drafts                | name            |
| Kind words      | client photo, square  | When, Kind of sitting, Confirmed     | All, Confirmed, Waiting on a yes | newest          |
| Pages           | none                  | In the menu                          | All, Live, Drafts, Scheduled     | title           |
| Notices         | none                  | Showing from and to, Message         | All, Live, Drafts, Ended         | newest          |
| The rest        | picture if it has one | the shared defaults                  | All, Live, Drafts                | last changed    |

"Stories they are on" is counted from the stories, never typed (rule 13). Move to Trash covers exactly the types `kit.config.ts` lists now.

## The editor

The shared bar (back link, title, status, History, Ready to publish, Publish) and two columns from 1000px. Publish is the solid deep sage pill.

| Type                                          | Left, in order                         | Right                                                                                                                                              |
| --------------------------------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Story                                         | Title, short line, **Photos**, Credits | Status (Featured); Cover (and its automatic cut-out, folded); Web address; The shoot (date, place, where the idea came from); Published in; Google |
| Magazine                                      | Magazine, what ran (excerpt)           | Status; Tear sheet; Issue (issue, date, link)                                                                                                      |
| Person credited                               | Name, usual role                       | Status; Links (website, Instagram)                                                                                                                 |
| Kind words                                    | Quote, name                            | Status (Confirmed, Featured); Photo; About it (sitting, date, place); Source (source, type, link)                                                  |
| Custom page                                   | Title, sections                        | Status (archived, publish time); Web address; Menu (placement, label, footer); Google                                                              |
| Notice                                        | Message, link                          | Status (on or off); Showing (from, to); Style and internal name                                                                                    |
| Popup                                         | Title, words, button                   | Status; Picture; Showing (from, to); Where and how often                                                                                           |
| Home, About, Contact, Privacy, Page not found | Sections, or the page's fields         | Status; Google                                                                                                                                     |
| Everything else                               | One column                             | Status in the bar                                                                                                                                  |

- **Photos belong on a story's first tab.** Today they sit behind a second tab. Phase 2 lists `photos` in both the `story` and `photos` groups. That is a change of tab only: no field, name or value moves.
- **The photo grid** (not built: Sanity's own grid is used) **is large** inside a story: 4:5 cells, her caption under each, and a plain "Needs a description" note on any photo with no alt text.
- **Ready to publish, for a story:** title, web address, cover, at least one photo, every photo described, at least one credit, Google description at most 160 characters. For kind words: confirmed, name, quote. For a magazine: name, date, tear sheet. It advises; it never blocks.
- **Live preview:** stories, people and magazines have no preview route today, so their bar says "Shows on the website after you publish" and offers no preview button.

## Color

Light first, as now. Dark stays available because the Studio has it today, although the website is light only.

| Role                     | Light                            | Contrast               | Dark                       | Contrast     |
| ------------------------ | -------------------------------- | ---------------------- | -------------------------- | ------------ |
| Page ground              | Cream `#F1E9DD`                  |                        | `#12100E`                  |              |
| Cards, table, editor     | `#FBF8F3`                        |                        | `#1C1916`                  |              |
| **Menu ground**          | **Sage `#DFE7DF`**               |                        | `#24332C`                  |              |
| Words on the page        | Ink `#2A2420`                    | 12.71 page, 14.45 card | `#EEE7DD`                  | 15.47, 14.26 |
| Quiet words              | `#5D534B`                        | 6.22 page, 7.07 card   | `#A99F94`                  | 7.30, 6.73   |
| Menu words               | Ink `#2A2420`                    | 12.13                  | `#EEE7DD`                  | 10.80        |
| Menu group names         | Sage ink `#2F4A40`               | 7.65                   | `#B9CCBF`                  | 7.86         |
| Menu counts              | `#5D534B`                        | 5.93                   | `#B9CCBF`                  | 7.86         |
| Current menu item        | cream, sage ink words            | 8.02                   | `#12100E`, `#B9CCBF` words | 11.26        |
| Publish, main button     | Deep sage `#2F4A40`, white words | 9.66                   | `#B9CCBF`, `#12100E` words | 11.26        |
| Links, focus ring        | `#2F4A40`                        | 8.02, 9.12             | `#B9CCBF`                  | 11.26, 10.38 |
| A booking request        | Rose `#A8434F`, white words      | 5.86                   | the same                   | 5.86         |
| Rose as words, on a card | `#A8434F`, 14px or larger        | 5.54                   | `#D6A898`                  | 8.26         |
| Edge of an input         | `#8A7C6C`                        | 3.83 card, 3.37 page   | `#8A7C6C`                  | 4.32, 4.68   |
| Hairline                 | `#D9CDBD`                        | decorative             | the brand's dark border    | decorative   |

Two rules hold it together:

1. **One sage panel.** The menu is it. No card, band or header on the page is filled with sage.
2. **Rose is a booking request and nothing else.** Not Publish, not errors, not "New". Errors and Delete keep Sanity's own red, always with a word beside them, so red and rose are never told apart by color alone.

**Status pills**, on the shared five tones: Live green (`#1E5A3C` on `#DDEBDD`, 6.58); Changes and Scheduled linen (`#4A3A2F` on `#E5D8C5`, 7.72); Draft hollow with the input edge; Ended, Archived and Waiting on a yes quiet (`#5D534B` on `#EBE3D6`, 5.88); Needs a fix solid ink (white on `#2A2420`, 15.31); a new request solid rose (5.86). Every pill has its word. In dark the same tones come from the shared file and are measured when built. New values above that are not in `brand.config.json` go in the Studio's own config, and the unit tests that hold Studio colors to AA must cover them.

## Type

- **Marcellus 400** for screen names, group names, story titles and empty states. Never bolded, never italic, never all capitals. Group names are 17px in sentence case, which alone sets this menu apart from a small-capitals one.
- **Karla** for everything you read, press or type. Menu items 15px, table rows 15px, quiet text no smaller than 13px, tabular figures for counts.
- **The wordmark** is the site's own stacked TATE lockup (`src/assets/logo-light.svg` on sage, `logo-dark.svg` in dark), not a round mark beside a line of text. Collapsed, the menu shows the T from `public/favicon.svg`.
- **The pen face** (Mrs Saint Delafield) appears in two places: the tail of Home's greeting (the weekday) and an empty state's tail. One per screen, decorative, hidden from screen readers, with the same fact in plain Karla. It is already a dependency; the Studio needs its one `@import` in a file of its own, because `studioFonts.css` is generated.
- Big Shoulders stays out of the Studio except inside the drawn wordmark.

## Shape, icons and movement

- Photographs: square corners, no frame, no shadow, 4:5 for covers and tear sheets, the photographer's crop and hotspot respected, the file's real shape inside a story.
- Cards: square corners, one hairline, no shadow. Buttons and pills: fully round. Only buttons are round, as on the website.
- The current menu item takes the page's cream and runs to the menu's right edge, so it reads as a tab open onto the page. No side marker and no lifted block.
- **Icons:** a small set drawn for this site in `brandIconArt.tsx`, 24px, 1.5px line, square joins, from a photographer's table: two frames side by side (Home), a stack of prints (Stories), a contact strip (Photo library), an open magazine (Magazines), a credit line (People credited), an envelope (Requests), three small frames (Mini sessions), a price card (Sessions), a quotation mark (Kind words). The rest stay `@sanity/icons`. Each is checked at 16, 20 and 24px in light and dark.
- **Empty states:** two empty hairline frames side by side, the right one dropped a step, with one line in Marcellus, a few pen words and one button. Stories: "No stories yet" / "the first one". Requests: "No one is waiting". Magazines: "Nothing published here yet". Trash: "Nothing in the Trash".
- **Large drawings (card 249):** one drawn object, pencil lines in the site's sage, cream and rose, at the top of Home, the empty lists, the welcome window and the finished screens. Files are in `public/studio-art/large/` (four per object: light, dark, and a 48px cut of each), set by `largeArt` in `studioInterface.config.ts`. The contact sheet (`edit`) stands for Stories through `{ story: 'edit' }`; without that it never shows. Where a drawing shows in an empty list it wins over the frames above. Never in a menu, a row or a button, or beside an error, and the label always shows. The files are not edited by hand; they are redrawn from the studio's drawing code.
- **Loading:** a thumbnail starts as Sanity's own small blur and sharpens, as on the website. Where there is no photo yet, a still `#EBE3D6` block in the photo's shape. No shimmer.
- **Opening screen:** the two frames in `StudioSplashMotif.astro`, filling one after the other.
- Movement is 150 to 200ms, opacity and transform only, and off under reduced motion, where pictures are sharp at once.

## Phones

The job on a phone is answering a request or posting a photograph. Bar: menu, wordmark, search, New. The menu sheet is the same sage with the same groups. Home opens on the greeting and quick actions as a two-up grid of 44px pills, then the pair, then Waiting for you. Stories are two covers across. The editor is one column with the bar stuck to the top. Nothing scrolls sideways at 320px except the contact strip inside its own box.

**Post a photo** can add to a story, not only to a gallery on a page: the kit already has the setting (`postPhoto.stories` in `kit.config.ts`). Switch it on for `story.photos`, as a draft, with its description required, once it is checked against that field's shape.

## Wording

Plain and short, American English, no em-dashes. Say what she would say: "story", "cover", "credits", "mini date", "kind words". The tour's first stops are Home's pair, the menu, a story's photos, Publish, the Site Guide; its stop for "Content in the top bar" goes, because the menu replaces it. Tours, welcome, What's new and the Site Guide pages that name the old top bar change in the same PR.

## Decisions made here

- **No Content item.** Her collections are the first level of the menu. The Content overview still exists for old links and as a map of everything.
- **Helpers see the Photo library and Quick update.** Today the Simple view hides both; a photographer's helper needs them. It adds two tools and removes none. Report and Who can edit stay as they are.
- **Mini sessions stay a block on the home page.** A document type of their own would allow real dates and reminders, but that is a schema and content change, not an interface one.
- **The photo grid view is this site's own** if the shared tables have no slot for it.

## Left out, and why

- **Calendar:** nothing here has a real date ahead except notices, popups and timed pages.
- **Contacts:** client details stay out of the Studio; requests already live outside the dataset.
- **Client galleries:** the provider is not chosen.
- **Anything needing a new Cloudflare resource, secret, account or dependency.**
- **Live preview for stories:** worth having, but it needs new preview routes, which is its own piece of work.

## What this asks of the shared files

If one of these has no seam in the shared code, use the fallback and list it in `docs/PENDING.md`; never edit a PORTABLE file to get it.

| Needed                                                         | Fallback                                             |
| -------------------------------------------------------------- | ---------------------------------------------------- |
| A menu group may mix tools with desk paths and document fields | A "Content" item whose sub-links are the collections |
| Menu ground light or dark, per appearance                      | Deep sage `#2F4A40` in both, cream words (8.02)      |
| Current item style as a setting                                | This site's own CSS after the shared sheet           |
| The menu's brand slot takes an image lockup                    | The T mark with the name in Marcellus                |
| Home cards in a site's order, with room for a site's own card  | The shared cards, with the pair in the greeting band |
| A table view slot (grid of covers) and 4:5 thumbnails          | The table with 48 by 60 thumbnails                   |
| Site-given tabs, columns and sort, including `orderRank`       | The shared tabs, sorted by date shot                 |
| A labeled count for new requests from the Messages tool        | No count                                             |
| Corner radius, icon set and empty-state art per site           | Square corners through the theme; the shared icons   |

## Checking it

Build, type check, lint, format, unit tests; then the Studio test harness at 320, 375, 1280 and 1440, light and dark: no sideways scroll, every item reachable by keyboard, focus visible on sage and on cream, reduced motion respected. Use labeled stand-in photographs in the harness, never hers. Then walk the "before" table above line by line.
