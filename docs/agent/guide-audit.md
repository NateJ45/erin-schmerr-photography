# Guide audit, 2026-12-19

Every guide and tour in this Studio, checked against the code and the test bench (`tools/studio-bench`, sample content, signed in as an administrator). It is the worklist for the rewrite into wiki pages. Delete this file when its points are done.

**Result: 29 of the 35 guides are out of date, and none covers the main jobs here: stories, covers, credits, magazines, mini dates, session prices, kind words.** One of the three tours needs a change. There were no video files; the wording, the empty clip examples and one recording script went in the same PR as this file.

## What the old guides get wrong again and again

| The guides say                            | The Studio has                                                                                                                       |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `Presentation`, in the bar at the top     | `Live preview`, in the side menu                                                                                                     |
| `Publish` at the bottom right             | `Publish` at the top right of the page being edited. A second, smaller one stays at the bottom                                       |
| The small arrow beside `Publish`          | The `...` menu beside the **bottom** `Publish`                                                                                       |
| `+ Add item` for a section                | `Add a section`, which opens a window with a search box                                                                              |
| `Insert a saved section` under the list   | `Saved sections`, inside the `Add a section` window                                                                                  |
| `Content`, then something                 | Most lists have a row of their own in the side menu. Smaller lists are links above a table                                           |
| The `+` or the pencil for something new   | `New` in the top bar, or the button above each list (`New story`, `New notice`)                                                      |
| Text, gallery, quote, video, embed blocks | Not offered. Pages offer the Portfolio, Home, About and Sessions blocks only (`SITE_BLOCK_TYPES`, `src/sanity/siteSectionLists.tsx`) |
| Vacation Bible School, prayer, choir      | Church examples on a photographer's site                                                                                             |

## Every guide

**Rewrite** = the steps are wrong. **Fix** = a wrong name or a missing part. **Keep** = true today. **Drop** = the job cannot be done here.

| Guide (slug)                                                | Verdict | Why                                                                                                                                                       |
| ----------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| How this all works (`start-here`)                           | Rewrite | `Publish` is in the wrong place. Keep the two best facts: nothing is live until Publish, and the website takes a few minutes                              |
| Change the words on a page (`edit-a-page`)                  | Rewrite | `Presentation` is gone. Nothing on the page outline, `Edit mode`, the `Desktop` and `Phone` buttons or the section window                                 |
| Add a new page (`add-a-page`)                               | Rewrite | New pages start from `New custom page`. It lists 4 starting points; there are 8, with longer names ("Basics: Simple page")                                |
| Start a page from a template (`page-templates`)             | Drop    | The templates are made of blocks this site no longer offers. See "Not guide problems"                                                                     |
| Reuse a section on other pages (`reuse-sections`)           | Rewrite | Wrong list, wrong buttons. Saved sections are above the Pages table and inside `Add a section`. Now also Copy and Paste                                   |
| Keep a section the same everywhere (`synced-sections`)      | Rewrite | Same buttons. Fold into the page above                                                                                                                    |
| Change how a section looks (`section-looks`)                | Drop    | No block offered here has a `Look`                                                                                                                        |
| Rename a page (`rename-a-page`)                             | Rewrite | Publishing a new web address now makes the redirect by itself. The fields are `Old address (that should forward)` and `Send them to`, not `From` and `To` |
| Add or change a picture (`images-and-alt`)                  | Rewrite | Speaks only of pages. Her photos live in stories. Keep the alt text part and "do not shrink pictures"                                                     |
| Change the logo or the icon (`logo-and-icon`)               | Keep    |                                                                                                                                                           |
| Reading your Report (`reading-your-report`)                 | Fix     | `Report` is in the side menu under `Looking after it`, not the top bar, and shows only when it is switched on                                             |
| Change the menu or the footer (`menus-and-footer`)          | Fix     | Name the tabs: `Navigation (menus)` and `Social & footer`                                                                                                 |
| Change your hours or address (`hours-and-address`)          | Rewrite | No page here shows opening hours, "Changes coming up" or "Open now". Cut to address, phone and email                                                      |
| What the SEO boxes do (`seo-fields`)                        | Fix     | On stories and custom pages the boxes are on the `Search & sharing` tab. A story with none uses its `Short line`                                          |
| How visitors search the site (`site-search`)                | Drop    | Search is off (`site.search.enabled`)                                                                                                                     |
| The occasional tidy-up (`housekeeping`)                     | Keep    | Move the "Remove field" warning to "Something's wrong?"                                                                                                   |
| Send the weekly newsletter (`send-the-newsletter`)          | Drop    | No newsletter has been written, the sign-up block is not offered, and it has no row in the menu                                                           |
| Let people RSVP (`rsvps`)                                   | Drop    | The RSVP block is not offered                                                                                                                             |
| What the Home page shows you (`home-page`)                  | Rewrite | Describes the old Home. Today: On the table, Stories in order, Waiting for you, Mini dates, Needs you, Recent edits, Your website, Finishing the website  |
| The line under the top bar (`website-status`)               | Fix     | The line is still there. Home's card is now `Your website`, not "Is it live?"                                                                             |
| Help for this page (`help-panel`)                           | Fix     | It is an icon (a question mark) at the top of the page, so the guide must show it                                                                         |
| Show someone a page before it goes live (`share-a-preview`) | Fix     | The menu is at the bottom. Does not say that stories have no `Share a preview`, only `Copy share link`                                                    |
| Read messages from the website (`messages`)                 | Rewrite | `Requests` is right, but the screen is headed "Messages". Prayer requests do not exist here. Nothing on answering someone who wants to book               |
| Add a widget from an AI (`add-a-widget`)                    | Drop    | `Custom code or embed` is not offered                                                                                                                     |
| Make a page private (`make-a-page-private`)                 | Fix     | "Private pages" is a link above the Pages table. The button is `Add a section`. Keep the photo warning                                                    |
| Keep links working (`keep-links-working`)                   | Keep    |                                                                                                                                                           |
| Get help with the words (`writing-help`)                    | Keep    |                                                                                                                                                           |
| Before you publish (`before-you-publish`)                   | Rewrite | `Ready to publish` now comes first, with a list made for stories, magazines and kind words                                                                |
| Put up a popup (`put-up-a-popup`)                           | Rewrite | The way in is `Notices and popups`, then `Popups`, then `New popup`. Join it to a page on notices, which have none                                        |
| The Studio on your phone (`studio-on-your-phone`)           | Keep    | Shared file. The iPhone and Android steps are the phones' own words and were not tested on a phone                                                        |
| Post a photo from your phone (`post-a-photo`)               | Drop    | Shared file. Ends nowhere: no page has a gallery, and there is no post type. Bring it back when it can add to a story                                     |
| Go back to an earlier version (`earlier-versions`)          | Fix     | Shared file. `History`, under `Publish`, now comes first; this is for older changes                                                                       |
| Add someone to help (`add-a-helper`)                        | Fix     | Calls the same row `People` and `Who can edit`. Only `Who can edit` is right                                                                              |
| Make a short link (`short-links`)                           | Keep    |                                                                                                                                                           |
| Make a QR code (`qr-codes`)                                 | Fix     | `QR code` is in the `...` menu at the bottom                                                                                                              |

Totals: 12 to rewrite, 10 to fix and 7 to drop (29 out of date), and 6 to keep.

## The tours and the welcome

| Tour                                | State                                                                                                                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A quick tour (`first-run`)          | All anchors are real. One wrong line: "Press a heading to fold or open a group". Only `Looking after it` folds. The Publish stop could light the real button |
| How this screen works, Home         | Anchors real. The card it calls "Is it live?" is headed `Your website`                                                                                       |
| How this screen works, Quick update | Right                                                                                                                                                        |
| Welcome, What's new                 | Right. The line about videos is gone                                                                                                                         |
| Missing                             | A tour of a story (photos, cover, credits, `Ready to publish`), the covers table, and Live preview                                                           |

## Proposed section tree

One job per page. New pages are marked *.

1. **Start here**
   - How this all works
   - What Home shows you
   - Publish, and when it shows on the website (takes in the line under the top bar)
   - Find your way around: the menu, search and `New` *
   - The Studio on your phone
2. **Stories and photographs**
   - Add a story *
   - Add photos, and put them in order *
   - Choose the cover, and keep faces in the frame *
   - Describe a photo (alt text)
   - Credit the people who helped *
   - Put the stories in order, and feature one *
   - Take a story off the website, or bring it back *
   - Keep a photo out of the archive *
   - The Photo library *
3. **Magazines and kind words**
   - Add a magazine, and link it to a story *
   - Add kind words, and when to tick Confirmed *
4. **Bookings**
   - Answer a request
   - Change the mini session dates *
   - Change your sessions and prices *
   - Change the Booking page *
5. **Pages and words**
   - Change the words on a page, in Live preview
   - Add, move or remove a section
   - Use a section again (saved, copied and synced)
   - Add a page, or rename one
   - Show someone a page first
   - Make a page private
   - Notices and popups
   - Short links and QR codes
6. **Looking after it**
   - Before you publish
   - The Checkup, and links that stop working
   - What Google shows
   - The menu, the footer and your contact details
   - The logo and the icon
   - Get help with the words
   - Add someone to help
   - Once or twice a year
   - Reading your Report (only while the Report is on)
7. **Something's wrong?**
   - I published and nothing changed
   - Undo a change, or go back to an earlier version
   - I deleted something (the Trash) *
   - The website update failed *
   - A box says "Remove field": leave it

**Pictures worth taking on the bench:** a story open for editing, the cover's focal point, the covers table, `Ready to publish`, the `Add a section` window, Live preview with its outline, and the two `Publish` buttons with the `...` menu. Sample pictures only, never her photographs.

**When the slugs change:** `GUIDES_FOR_TYPE` has no entry for `story`, `publication`, `collaborator`, `testimonial`, `announcement`, `contactPage` or `aboutPage`, so "Help for this page" on a story shows the guide about pages. `GUIDE_FOR_FIELD` sends a story's web address to the guide on renaming a page, and `look` to a guide being dropped. Both maps are in `src/sanity/guides/content.ts`.

## Not guide problems, found on the way

Nothing here was changed.

- **"How the website works" is the starter's text, and it is live.** The `studioGuide` document in Sanity opens with "Welcome to Studio Starter" and explains services and a journal this site does not have. It is in the side menu, and it repeats the Site Guide. Best answer: take the row out of the menu and drop the document. The document is a dataset change, so it needs an OK.
- **Page templates use blocks that are not offered.** A page made from "Simple page" starts with starter sections that nobody can add again.
- **`Post a photo` in Quick update has nowhere to put a photo.** Already in `docs/PENDING.md`. Until the shared code can add to a story, the tile could be hidden.
- **`Change the hours for a day` in Quick update changes nothing a visitor can see.**
- **`Help & Guide` in All content lists every guide a second time.**
- **RSVPs and Newsletter still have screens,** though neither can be used. `OWN_NEWSLETTER` turns the second one off.
- **The Requests screen is headed "Messages"** (shared file), though the menu says `Requests`.
