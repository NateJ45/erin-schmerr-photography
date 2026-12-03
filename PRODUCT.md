# Product

Design context for the Tate Fine Art Photography site (Erin Schmerr). Visual system: `DESIGN.md`. Facts that are still waiting on the client are marked **[open]**; do not design around a guess for them.

## Register

brand

A portfolio, not an app. The pictures are the product; the interface stays out of their way.

## Users

- **Primary (since 2026-12-02): parents booking a family or children's session** in and around West Chester and Cincinnati, Ohio. They arrive from Instagram, Facebook, a friend's recommendation or a search for a family photographer near them. Mostly on a phone. The decision the site helps them make: "would she photograph my family like this, what does it cost, and when can we go?" The home leads with them (direction E, `DESIGN.md`).
- **Also: people looking for a fine-art portrait session**, who find the editorial work one line down the home and under "Editorial" in the menu.
- **Secondary: creative collaborators and editors** (models, makeup artists, stylists, designers, magazine editors). They arrive from a credit or a shared story. They want to see the work, the credits and the publications, and to share the page that names them.

## Product Purpose

A families-first booking site for Erin Schmerr, whose work is dreamy and ethereal. The home shows families and children side by side, one whole session start to finish, the mini-session dates and the wall art; the editorial stories, the publications they appeared in and the people who made each one stay one click away. A good visit ends in a session booking or a mini-session request, or in a collaborator sharing the story that credits them. Prices, mini dates, magazine names and the client gallery provider are **[open]**.

## Brand Personality

Sunlit, playful, crafted. The voice is warm and first person, short sentences, no hard sell. The work does the impressing; the copy says who, where and how to book.

Brand name: **Tate Fine Art Photography** (decided 2026-11-18; she renamed the business from Stellina Fine Art Photography in 2022, after her dad). Her own name, Erin Schmerr, stays on the About page and in the Person structured data. Domain is **[open]**. Every place the name appears reads from `brand/brand.config.json` and Site settings; the drawn wordmark comes from `node scripts/build-wordmark.mjs`.

## Content model, in plain words

- **Story:** one shoot or editorial. Cover, a sequence of photos, the credit block, and the publication it ran in, if any.
- **Photo:** one image with its alt text, caption, credits and camera details.
- **Publication:** a magazine feature (title, issue, date, link, tear sheet).
- **Collaborator:** a person credited on a story (name, role, link).
- **The home's blocks:** the paired hero (photo pairs), Meet Erin, one session (frames in order, the sessions and their "from" prices), mini sessions (tiles with a status: open, fully booked, join the list), wall art, one kind quote and the magazine line. All edited in the Studio's Home page.

Placeholder pictures stand in for every image until originals arrive. They are licence-free and labelled as placeholders.

## Anti-references

- Wedding-photographer templates: script logos, blush pink, "capturing your forever" copy. (A pen face is allowed for a few words at a time, never the logo or a sentence.)
- Tech-portfolio gimmicks that distort photos (3D globes, pixel shaders, image drums).
- Heavy chrome: card shadows or rounded corners around photos, more than one coloured panel on a screen, rose used for anything but booking.
- Instagram embeds as the portfolio.

## Design Principles

1. **The picture first, side by side.** Two photographs together tell the family's story; full bleed or generous whitespace, never a frame that competes.
2. **One colour means book.** Deep rose is only ever a booking action, so the next step is never in doubt.
3. **Credit every hand.** Each story carries a magazine-style credit block with linked names.
4. **Quiet chrome.** Type and space do the structure, not boxes and colour.
5. **Survive real content.** Portrait and landscape photos in any order, long and short titles, a story with no publication.

## Accessibility & Inclusion

The starter's floor: WCAG AA (the site is light only since 2026-11-18) (`src/lib/theme-tokens.test.ts` is a gate), axe and reflow suites, visible focus, 44px tap targets. Every effect has a `prefers-reduced-motion` and a touch fallback, and every page reads with JavaScript off. Alt text describes the picture and names the people credited in it.
