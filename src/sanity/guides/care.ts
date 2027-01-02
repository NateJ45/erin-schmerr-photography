// Safe to edit by hand
// =============================================================================
// Site Guide: looking after the website
// =============================================================================
// content.ts puts these in order with the rest. How to write one:
// docs/agent/studio-guides.md.
// =============================================================================

import type { Guide } from './content.ts';

const CHECKED = '2026-12-19';

export const careGuides = (contactName: string): Guide[] => [
  {
    slug: 'before-you-publish',
    category: 'Looking after it',
    title: 'Before you publish',
    icon: 'activity',
    lead: 'A last look that catches what is easy to miss. None of it stops you publishing.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open the story or page. If something is left to do, a small pill at its foot says how many things.',
          'Click it, or click `Ready to publish` in the row of icons at the top right.',
          'A list opens beside it: what is done, and what is worth fixing.',
          'Click `Show me` on a line to jump to the box it means.',
          'Press `Publish` when you are happy.',
        ],
      },
      { kind: 'h', text: 'Read it through yourself' },
      {
        kind: 'checklist',
        items: [
          'The names, dates and prices are right.',
          'Everyone who helped is credited.',
          'Each photo has a line saying what it shows.',
          'It looks good on a phone. In `Live preview`, switch to `Phone`.',
        ],
      },
      { kind: 'seealso', items: ['website-status', 'share-a-preview'] },
    ],
  },
  {
    slug: 'keep-links-working',
    category: 'Looking after it',
    title: 'The Checkup, and links that stop working',
    icon: 'redirect',
    lead: 'The Checkup reads the whole website and lists what needs a look.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Checkup'], link: { tool: 'checkup' } },
      {
        kind: 'p',
        text: 'Open `Looking after it` in the menu, then `Checkup`. Start with `Needs doing`. Each row has a button that opens the place to fix it.',
      },
      {
        kind: 'table',
        head: ['What it found', 'What to do'],
        rows: [
          ['`A link to another website is broken`', 'Put in the right address, or take it out.'],
          [
            '`Links to a page that is not there`',
            'Pick the page from the list instead of typing its address.',
          ],
          [
            '`Link words do not say where they go`',
            'Change "click here" to words like "See the sessions".',
          ],
          [
            '`Google title or description too long`',
            'Shorten it so the important words come first.',
          ],
        ],
      },
      {
        kind: 'fold',
        title: 'Links it cannot test',
        body: [
          {
            kind: 'p',
            text: 'Some websites, social media among them, turn automatic checks away. Those are not listed as broken. Open them yourself now and then.',
          },
        ],
      },
      { kind: 'seealso', items: ['housekeeping', 'images-and-alt'] },
    ],
  },
  {
    slug: 'seo-fields',
    category: 'Looking after it',
    title: 'What Google shows',
    icon: 'search',
    lead: 'The title and the lines under it, and the card when somebody shares a link.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'A story already has something to show: its title and its `Short line`. Fill these in only when you want different words.',
      },
      {
        kind: 'steps',
        items: [
          'Open the story or page and click its `Search & sharing` tab. On the main pages the tab is called `SEO`.',
          'Type a `SEO description`: one or two sentences to a person, about 150 characters.',
          'Leave `SEO title` empty unless you want something other than the title.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'When somebody sends a link to a friend, the message shows a card with your name and two photographs. A story shows its own first two. Every other page shows the pair you choose in `Site settings`, under `The two photographs on a shared link`.',
      },
      {
        kind: 'fold',
        title: 'Google shows something else',
        body: [
          {
            kind: 'p',
            text: 'It can take days to notice a change, and it sometimes picks its own words when it thinks they answer the search better.',
          },
        ],
      },
      { kind: 'seealso', items: ['writing-help', 'images-and-alt'] },
    ],
  },
  {
    slug: 'menus-and-footer',
    category: 'Looking after it',
    title: 'The menu, the footer and your contact details',
    icon: 'menu',
    lead: 'All in Site settings, typed once and used on every page.',
    diy: 'self',
    checked: CHECKED,
    was: ['hours-and-address'],
    body: [
      { kind: 'path', items: ['Site settings'], link: { doc: 'siteSettings' } },
      {
        kind: 'table',
        head: ['To change', 'Open the tab', 'Look for'],
        rows: [
          ['The links across the top', '`Navigation (menus)`', '`Top menu links`'],
          ['The button beside them', '`Navigation (menus)`', '`Header button`'],
          ['The links at the foot', '`Social & footer`', '`Footer link columns`'],
          ['Instagram and the rest', '`Social & footer`', '`Social links`'],
          ['Your email and phone', '`Identity & contact`', '`Public email` and `Phone`'],
        ],
      },
      {
        kind: 'p',
        text: 'Click a row to change it and drag rows to change the order. To take one out, click the three dots on it, then `Remove`. Then press `Publish`.',
      },
      { kind: 'h', text: 'Where you are, and where you travel' },
      { kind: 'path', items: ['Business info'], link: { doc: 'businessInfo' } },
      {
        kind: 'p',
        text: 'The town, the service areas and the address are in `Business info`. Leave `Street address` empty if you would rather not show it.',
      },
      { kind: 'seealso', items: ['add-a-page', 'logo-and-icon'] },
    ],
  },
  {
    slug: 'logo-and-icon',
    category: 'Looking after it',
    title: 'The logo and the icon',
    icon: 'brandKit',
    lead: 'Only needed if your logo changes. The website already has one.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Site settings', 'Identity & contact'],
        link: { doc: 'siteSettings', field: 'logo' },
      },
      {
        kind: 'steps',
        items: [
          'For the logo at the top of every page, upload it to `Logo`. An SVG file is best, or a PNG at least 560 pixels wide with the spare space trimmed off.',
          'For the small picture in a browser tab and on a phone, upload a square one to `Square icon`, at least 512 by 512 pixels.',
          'Look at the preview under each box.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'To go back, empty the box and publish. The website returns to the one it came with.',
      },
      {
        kind: 'fold',
        title: 'The browser tab still shows the old icon',
        body: [
          {
            kind: 'p',
            text: 'Browsers hold on to that picture for a day or so. Give it time, or look on another device.',
          },
        ],
      },
      { kind: 'seealso', items: ['menus-and-footer'] },
    ],
  },
  {
    slug: 'writing-help',
    category: 'Looking after it',
    title: 'Get help with the words',
    icon: 'post',
    lead: 'A suggested description or a tidier paragraph, for you to use, change or ignore.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Under the box you are filling in, click the button that starts with Suggest, like `Suggest a Google description`.',
          'Read the suggestion, and change any of it in the box it comes in.',
          'Click `Use this` to put it in, `Try again` for another, or `No thanks`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Check the facts.',
        text: 'An AI writes these from your own words. It is told not to invent anything, but read each one before you use it, above all names and dates.',
      },
      {
        kind: 'fold',
        title: 'I do not see the buttons',
        body: [
          {
            kind: 'p',
            text: `Not every box has one, and writing help may not be switched on for this website. Ask ${contactName} if you would like it.`,
          },
        ],
      },
      { kind: 'seealso', items: ['seo-fields', 'images-and-alt'] },
    ],
  },
  {
    slug: 'housekeeping',
    category: 'Looking after it',
    title: 'Once or twice a year',
    icon: 'check',
    lead: 'Ten minutes to keep the website up to date.',
    diy: 'self',
    checked: CHECKED,
    was: ['reading-your-report'],
    body: [
      {
        kind: 'checklist',
        items: [
          'Open the `Checkup` and fix what is under `Needs doing`.',
          'Read `Sessions and prices`. Are the prices still right?',
          'Take down mini dates that have passed.',
          'Feature your newest favorite story.',
          'Send yourself a request through the booking form, and check it arrives.',
          'Look at the front page on a phone.',
        ],
      },
      { kind: 'p', text: 'Your ticks are kept in this browser, so you can stop and come back.' },
      { kind: 'seealso', items: ['keep-links-working', 'sessions-and-prices'] },
    ],
  },
  // No page about the Report: it is switched off here (PUBLIC_BOARD_REPORT). Switch it on and
  // write one; the starter's is 'reading-your-report'.
];
