// Safe to edit by hand
// =============================================================================
// Site Guide: pages and words
// =============================================================================
// content.ts puts these in order with the rest. How to write one:
// docs/agent/studio-guides.md.
// =============================================================================

import type { Guide } from './content.ts';

const CHECKED = '2026-12-19';

export const pageGuides = (contactName: string): Guide[] => [
  {
    slug: 'edit-a-page',
    category: 'Pages and words',
    title: 'Change the words on a page',
    icon: 'document',
    lead: 'Click the words on the real page, type, and publish.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Live preview'], link: { tool: 'presentation' } },
      {
        kind: 'steps',
        items: [
          'Open `Live preview` in the menu.',
          'Click `All pages` and pick the page. The real page opens, with your unpublished changes on it.',
          'Turn on `Edit mode`, above the page.',
          'Click the words you want to change. The box that holds them opens beside the page.',
          'Type. The page changes as you go.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Change a photo on a page' },
      {
        kind: 'p',
        text: 'Click the photo in the preview. Click the three dots on it, then `Upload` or `Select` to put another in its place. Then [describe it](guide:images-and-alt).',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I click words in the preview and nothing opens',
        body: [
          {
            kind: 'p',
            text: 'Check that `Edit mode` is on. When it is off, the page works like the website, so a click follows the link instead. If the page looks stuck, press the round arrow, `Reload the preview`.',
          },
        ],
      },
      { kind: 'seealso', items: ['add-a-section', 'images-and-alt', 'before-you-publish'] },
    ],
  },
  {
    slug: 'add-a-section',
    category: 'Pages and words',
    title: 'Add, move or remove a section',
    icon: 'blocks',
    lead: 'Sections are the bands a page is built from. Change their order any time.',
    diy: 'self',
    checked: CHECKED,
    was: ['section-looks', 'add-a-widget'],
    body: [
      { kind: 'h', text: 'Add one' },
      {
        kind: 'steps',
        items: [
          'Open the page and go to its list of sections.',
          'Click `Add a section`, at the end of the list. To put it between two others, point at the gap and click `Add a section here`.',
          'A window shows a picture of every kind this page can hold. Click one.',
          'It goes on the page and its boxes open. Fill it in, then press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Move one' },
      {
        kind: 'p',
        text: 'Drag it by the dots at its left edge, or use its arrows, `Move up` and `Move down`.',
      },
      { kind: 'h', text: 'Copy or remove one' },
      {
        kind: 'p',
        text: 'Click the three dots on the section. `Duplicate` puts a copy below it. `Remove` takes it off the page. Nothing changes for visitors until you publish.',
      },
      { kind: 'h', text: 'Do it beside the real page' },
      {
        kind: 'p',
        text: 'In `Live preview`, open the page and click `This page`. The same list sits beside the page, and you see each move as you make it.',
      },
      {
        kind: 'fold',
        title: 'Why some pages offer only a few kinds',
        body: [
          {
            kind: 'p',
            text: `The home page and the Sessions page have sections of their own. A page you make yourself is offered only the ones that work anywhere. Colors are part of the design, so there is nothing to pick. If you need a kind that is not there, ask ${contactName}.`,
          },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I removed the wrong section',
        body: [
          {
            kind: 'p',
            text: 'Click the three dots beside `Publish` at the bottom right and choose `Undo last change`. It steps back one change at a time.',
          },
        ],
      },
      { kind: 'seealso', items: ['reuse-sections', 'edit-a-page'] },
    ],
  },
  {
    slug: 'reuse-sections',
    category: 'Pages and words',
    title: 'Use a section again',
    icon: 'copy',
    lead: 'Save a section once. Then add a copy anywhere, or keep it the same on every page.',
    diy: 'self',
    checked: CHECKED,
    was: ['synced-sections'],
    body: [
      { kind: 'h', text: 'Save one' },
      {
        kind: 'steps',
        items: [
          'Open the page that has the section you like.',
          'Click the three dots beside `Publish` at the bottom right, and choose `Save a section as preset...`.',
          'Pick the section and give it a name you will know later.',
          'Click `Save section`.',
        ],
      },
      { kind: 'h', text: 'Add it to a page' },
      {
        kind: 'steps',
        items: [
          'Open the other page and click `Add a section`.',
          'On the left of the window, click `Saved sections`.',
          'Find yours and click `Add a copy` or `Add synced`.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'table',
        head: ['Choose', 'What happens later'],
        rows: [
          ['`Add a copy`', 'It is separate. Changing it here changes nothing else.'],
          [
            '`Add synced`',
            'It stays the same as the saved one. Change that once and every page follows.',
          ],
        ],
      },
      { kind: 'h', text: 'Change a synced one everywhere' },
      {
        kind: 'path',
        items: ['Pages', 'Saved sections'],
        link: { pane: 'pages;sectionPreset' },
      },
      {
        kind: 'p',
        text: 'Open the saved section, change it and publish. Every page that shows it follows at the next website update.',
      },
      {
        kind: 'fold',
        title: 'Add synced is greyed out',
        body: [
          {
            kind: 'p',
            text: 'The saved section has not been published yet. Open it, press `Publish`, and come back.',
          },
        ],
      },
      { kind: 'seealso', items: ['add-a-section', 'add-a-page'] },
    ],
  },
  {
    slug: 'add-a-page',
    category: 'Pages and words',
    title: 'Add a page, or rename one',
    icon: 'add',
    lead: 'Start from a short layout with example words, then make it yours.',
    diy: 'self',
    checked: CHECKED,
    was: ['page-templates', 'rename-a-page'],
    body: [
      { kind: 'path', items: ['New', 'Page'], link: { create: 'page' } },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Page`.',
          'Pick a starting point. `Short page` is a heading, a few sentences and a button.',
          'Type the `Page title`.',
          {
            text: 'Under `Web address`, click `Generate`.',
            see: 'the end of the address, made from the title.',
          },
          'Type over everything that starts with **Example:**.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'This is for small pages.',
        text: 'A page you make yourself can hold kind words, magazines and a signed note. For new work, [add a story](guide:add-a-story). It has a page of its own.',
      },
      { kind: 'h', text: 'Put it in the menu' },
      {
        kind: 'p',
        text: 'On the page, click the `Menu placement` tab. Turn on `Show in the top menu` or `Show in the footer`, and publish. Turn it off again to take it out.',
      },
      { kind: 'h', text: 'Change a name or an address' },
      {
        kind: 'p',
        text: 'For the name, change the title and publish. The address stays as it was.',
      },
      {
        kind: 'p',
        text: 'For the address, change `Web address` and publish. A note says `Old link kept working`: anyone using the old address is sent to the new one. This works on stories too.',
      },
      {
        kind: 'fold',
        title: 'Send some other address to a page',
        body: [
          {
            kind: 'p',
            text: 'For an address from your old website, or a misspelling on a card. Open `Pages`, then `Redirects`, and start a new one. `Old address` is what people are using, starting with a slash. `Send them to` is where they should go. Publish it, and it works after the next website update.',
          },
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'It says the web address is already used',
        body: [
          {
            kind: 'p',
            text: 'Another page has that address, or the website keeps it for a page of its own. Add a word to make it different.',
          },
        ],
      },
      { kind: 'seealso', items: ['add-a-section', 'share-a-preview', 'page-off-the-website'] },
    ],
  },
  {
    slug: 'page-off-the-website',
    category: 'Pages and words',
    title: 'Take a page off the website',
    icon: 'hide',
    lead: 'Archive a page you built. It stays here in case you want it again.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open the page and click the three dots beside `Publish` at the bottom right.',
          'Choose `Archive`. The page says `Archived, but still on the website until you publish`.',
          'Press `Publish`. Visitors stop seeing it a few minutes later.',
        ],
      },
      { kind: 'h', text: 'Bring it back' },
      {
        kind: 'p',
        text: 'Open `Pages` and click the `Archived` tab. Open the page, choose `Restore` in the same menu, and publish.',
      },
      { kind: 'seealso', items: ['add-a-page', 'make-a-page-private', 'bring-it-back'] },
    ],
  },
  {
    slug: 'share-a-preview',
    category: 'Pages and words',
    title: 'Show someone a page or story first',
    icon: 'play',
    lead: 'Send a private link to your draft. They need no login.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'A story' },
      {
        kind: 'steps',
        items: [
          'Open the story.',
          'Click the three dots beside `Publish` at the bottom right and choose `Copy share link`.',
          'Paste it into an email or a message. It works for about an hour.',
        ],
      },
      { kind: 'h', text: 'A page' },
      { kind: 'p', text: 'A link to a page can last for days.' },
      {
        kind: 'steps',
        items: [
          'Open the page.',
          'Click the three dots beside `Publish` at the bottom right and choose `Share a preview`.',
          'Pick how long the link should work.',
          'Click `Make the link`, then `Copy`, and paste it into an email or a message.',
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'The link is shown once.',
        text: 'Copy it right away. If you lose it, make another.',
      },
      { kind: 'h', text: 'Stop a link early' },
      {
        kind: 'p',
        text: 'Open `Share a preview` on the same page. Under `Links for this page that still work`, click `Stop this link`.',
      },
      {
        kind: 'fold',
        title: 'It says preview links are not set up',
        body: [
          {
            kind: 'p',
            text: 'Use `Copy share link` instead, the same way as for a story.',
          },
        ],
      },
      { kind: 'seealso', items: ['before-you-publish', 'make-a-page-private'] },
    ],
  },
  {
    slug: 'make-a-page-private',
    category: 'Pages and words',
    title: 'Make a page private',
    icon: 'privacy',
    lead: 'Keep a page off Google and the menus, or put it behind a password.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Hidden: anyone with the link can open it' },
      {
        kind: 'p',
        text: 'Good for a page you only send to some people. It stays off Google and the menus, but it is not secret.',
      },
      {
        kind: 'steps',
        items: [
          'Open the page and click its `Search & sharing` tab.',
          'Turn on `Hide this page from Google and the menus`.',
          'Press `Publish`, and send people the address.',
        ],
      },
      { kind: 'h', text: 'Private: only people with the password can see it' },
      {
        kind: 'path',
        items: ['Pages', 'Private pages'],
        link: { pane: 'pages;privatePage' },
      },
      {
        kind: 'steps',
        items: [
          'Start a new private page. Give it a title, and click `Generate` under `Web address`.',
          'Add sections, the same way as on any other page.',
          'Click the `Password` tab, type a password and click `Save password`. Write it down somewhere safe: nobody can look it up later.',
          'Press `Publish`. Copy the address shown under the password and send both to the people who need them.',
        ],
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Do not count on this to protect photos.',
        text: 'The words are locked away, but a picture could still be found by somebody determined. Do not use it for client galleries.',
      },
      {
        kind: 'fold',
        title: 'Change the password',
        body: [
          {
            kind: 'p',
            text: 'Type a new one and click `Change password`. Everybody is asked for it again. Somebody who gets it right is not asked again on that device for two weeks.',
          },
        ],
      },
      { kind: 'seealso', items: ['share-a-preview', 'seo-fields'] },
    ],
  },
  {
    slug: 'put-up-a-notice',
    category: 'Pages and words',
    title: 'Put up a notice or a popup',
    icon: 'notice',
    lead: 'A notice is one line across the top of every page. A popup is a box over the page.',
    diy: 'self',
    checked: CHECKED,
    was: ['put-up-a-popup', 'post-an-announcement', 'send-the-newsletter'],
    body: [
      { kind: 'h', text: 'A notice' },
      { kind: 'path', items: ['Quick update'], link: { tool: 'quick-update' } },
      {
        kind: 'steps',
        items: [
          'Open `Quick update` and pick `Put up a banner message`. That is a notice.',
          'Type the message. One sentence is plenty.',
          'Under `Take it down after`, pick when it should go.',
          'Press `Put it on the website`. It shows on every page after the next update.',
        ],
      },
      {
        kind: 'p',
        text: 'To add a link or take it down early, open `Notices and popups` in the menu and click the notice. Turn off `Enabled` and publish, and it is gone.',
      },
      { kind: 'h', text: 'A popup' },
      { kind: 'path', items: ['Popups'], link: { pane: 'content;popup' } },
      {
        kind: 'steps',
        items: [
          'Start a new popup.',
          'Type a short `Heading` and a `Message` of a sentence or two. Add a `Button` or a `Picture` if you like.',
          'Set `Show until` to the last day it should show.',
          'Under `Which pages` and `How often`, say where and how many times.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Use popups rarely.',
        text: 'They interrupt somebody looking at your photographs. Keep them for something like mini sessions opening, and always set an end.',
      },
      { kind: 'seealso', items: ['mini-sessions', 'short-links'] },
    ],
  },
];
