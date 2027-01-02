// Safe to edit by hand
// =============================================================================
// Site Guide: where to start, and what to do when something goes wrong
// =============================================================================
// content.ts puts these in order with the rest. How to write one:
// docs/agent/studio-guides.md.
// =============================================================================

import type { Guide } from './content.ts';

const CHECKED = '2026-12-19';

export const startGuides: Guide[] = [
  {
    slug: 'start-here',
    category: 'Start here',
    title: 'Start here: how this all works',
    icon: 'info',
    lead: 'Two minutes that make everything else make sense.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'This is the **Studio**: the private place where you edit the website. The **website** is what visitors see. You change things here, press `Publish`, and they show on the website a few minutes later.',
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'You cannot break the website by looking around.',
        text: 'Nothing changes for visitors until you press `Publish`. What you type is saved by itself as a private draft, so you can stop halfway and come back tomorrow.',
      },
      { kind: 'h', text: 'How a change reaches the website' },
      {
        kind: 'steps',
        items: [
          'Open what you want to change from the menu on the left: a story, a page, a date.',
          'Change the words or photos. A pill at the top says `Changes`: saved, but only you can see it.',
          'Press `Publish`.',
          'A note says `Published. Updating the website...`, and a few minutes later `Live on the website`.',
        ],
      },
      { kind: 'h', text: 'What the pills mean' },
      {
        kind: 'table',
        head: ['The pill says', 'What it means'],
        rows: [
          ['`Live`', 'On the website, with nothing waiting.'],
          ['`Changes`', 'On the website, but your newest changes are not published yet.'],
          ['`Draft`', 'Never published. Visitors cannot see it.'],
        ],
      },
      { kind: 'seealso', items: ['find-your-way', 'add-a-story', 'website-status'] },
    ],
  },
  {
    slug: 'home-page',
    category: 'Start here',
    title: 'What Home shows you',
    icon: 'home',
    lead: 'Home opens first every time. Here is what each part is for.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Home'], link: { tool: 'home' } },
      {
        kind: 'p',
        text: 'Home changes nothing by itself. Everything on it opens the thing it names. The buttons at the top are the jobs you do most: a new story, the requests, the mini dates.',
      },
      {
        kind: 'table',
        head: ['Part', 'What it shows'],
        rows: [
          ['`On the table`', 'The two stories you worked on last.'],
          ['`Waiting for you`', 'People who wrote to you and have no answer yet.'],
          ['`Mini dates`', 'The dates on the front page, and which are open.'],
          [
            '`People waiting for mini dates`',
            'Who asked to hear about the next ones. It shows once somebody has.',
          ],
          [
            '`Needs you`',
            'Drafts you have not published, and photos with no description. The button on a row opens it at the right spot.',
          ],
          ['`Recent edits`', 'The last things anyone changed.'],
          ['`Your website`', 'Whether the website has your latest changes.'],
        ],
      },
      { kind: 'p', text: 'A part with nothing to say may not show at all. That is normal.' },
      { kind: 'seealso', items: ['find-your-way', 'website-status', 'messages'] },
    ],
  },
  {
    slug: 'website-status',
    category: 'Start here',
    title: 'Publish, and when it shows on the website',
    icon: 'clock',
    lead: 'Press Publish, then give the website a few minutes.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'The small line at the top right says where your change is, wherever you are in the Studio.',
      },
      {
        kind: 'table',
        head: ['It says', 'What it means'],
        rows: [
          ['`Website up to date`', 'Everything you have published is on the website.'],
          [
            '`Updating the website, about 3 minutes`',
            'You published something and the website is being built again. You do not need to wait for it.',
          ],
          [
            '`The website update is taking longer than usual`',
            'It has been a while. Your change is safe. See [The website update is stuck](guide:update-failed).',
          ],
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'Why it is not instant',
        text: 'The website is built ahead of time so that it opens fast for visitors. Each time you publish, it is built again.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'I cannot press Publish',
        body: [
          {
            kind: 'p',
            text: 'If it says `Nothing new to publish`, there are no changes waiting. If it says `Not ready to publish yet`, a box still needs something: look down the page for a red note, fix that box, and the button works again.',
          },
        ],
      },
      { kind: 'seealso', items: ['nothing-changed', 'before-you-publish'] },
    ],
  },
  {
    slug: 'find-your-way',
    category: 'Start here',
    title: 'Find your way around',
    icon: 'menu',
    lead: 'What is in the menu on the left and the bar along the top.',
    diy: 'self',
    checked: CHECKED,
    was: ['help-panel', 'site-search'],
    body: [
      {
        kind: 'p',
        text: 'The quickest way to anything is `Search or jump to…` at the top: type part of a name and press Enter. On a keyboard, **Ctrl K** opens it (Command K on a Mac).',
      },
      { kind: 'h', text: 'The menu on the left' },
      { kind: 'p', text: 'On a phone it is behind the `Menu` button at the top.' },
      {
        kind: 'table',
        head: ['Open this', 'To do this'],
        rows: [
          ['`Stories`', 'Add a shoot, or change one.'],
          ['`Magazines`', 'Add a feature.'],
          ['`Requests`', 'Read what people sent through the booking form.'],
          ['`Sessions and prices`', 'Change what you offer and what it costs.'],
          ['`Home page and minis`', 'Change the front page and the mini dates.'],
          ['`Live preview`', 'Edit while you look at the real page.'],
          ['`Quick update`', 'Make a small change in a minute, on a phone too.'],
          ['`Looking after it`', 'Press it to see the Checkup, the Trash and the rest.'],
        ],
      },
      { kind: 'h', text: 'The bar along the top' },
      {
        kind: 'bullets',
        items: [
          '`New` makes something new: a story, a magazine, kind words, a notice or a page.',
          'The bell holds news: a request that came in, or your change going live.',
          'The round button with your initials holds `Appearance` (light or dark) and `Sign out`.',
        ],
      },
      { kind: 'h', text: 'Help while you edit' },
      {
        kind: 'p',
        text: 'Open anything for editing. In the row of small icons at its top right, click the question mark, `Help for this page`. The guides for that kind of page open beside your boxes.',
      },
      {
        kind: 'fold',
        title: 'I cannot see the question mark',
        body: [
          {
            kind: 'p',
            text: 'On a narrow screen the icons fold into the menu with three dots in the same place. `Help for this page` is in there.',
          },
        ],
      },
      { kind: 'seealso', items: ['start-here', 'home-page', 'studio-on-your-phone'] },
    ],
  },
];

export const fixGuides = (contactName: string): Guide[] => [
  {
    slug: 'nothing-changed',
    category: 'When something goes wrong',
    title: 'I published and nothing changed',
    icon: 'bulb',
    lead: 'Check the line at the top right first.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Look at the line at the top right. If it says `Updating the website, about 3 minutes`, the change is on its way.',
          'When it says `Website up to date`, open the page on the website and reload it.',
          'Still the old words? Open it here. If its pill says `Changes`, it was not published: press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'If the line says the update is taking longer than usual, see [The website update is stuck](guide:update-failed).',
      },
      { kind: 'seealso', items: ['website-status', 'update-failed'] },
    ],
  },
  {
    slug: 'bring-it-back',
    category: 'When something goes wrong',
    title: 'Bring back something you deleted',
    icon: 'restore',
    lead: 'Anything you moved to the Trash can come back.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Trash'], link: { pane: 'trash' } },
      {
        kind: 'steps',
        items: [
          'Open `Looking after it` in the menu, then `Trash`.',
          'Open the thing you want and press `Bring it back`.',
          'It goes back where it was, and back on the website if it was there before.',
        ],
      },
      { kind: 'p', text: 'Only just deleted it? The note that came up has an `Undo` button.' },
      {
        kind: 'p',
        text: `If it is not in the Trash, ask ${contactName}. Photos deleted from the Photo library do not go to the Trash.`,
      },
      { kind: 'seealso', items: ['earlier-versions', 'take-it-down'] },
    ],
  },
  {
    slug: 'update-failed',
    category: 'When something goes wrong',
    title: 'The website update is stuck',
    icon: 'sync',
    lead: 'Your change is safe. The website shows the last good version until it catches up.',
    diy: 'mixed',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Give it an hour. Another update may be finishing first.',
          'If there is a `Try again` button, press it once.',
          `Still stuck? Ask ${contactName}. Nothing you published is lost.`,
        ],
      },
      { kind: 'seealso', items: ['nothing-changed', 'website-status'] },
    ],
  },
  {
    slug: 'remove-field',
    category: 'When something goes wrong',
    title: 'A box says "Remove field"',
    icon: 'bulb',
    lead: 'Leave it alone. It deletes what is in that box for good.',
    diy: 'ask',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: `It can appear when a page still holds something the design no longer uses. It does no harm there, and visitors never see it. Tell ${contactName} which page it is on.`,
      },
      { kind: 'seealso', items: ['bring-it-back'] },
    ],
  },
];
