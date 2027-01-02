// Safe to edit by hand
// =============================================================================
// Site Guide: the work and the bookings (stories, photographs, magazines, kind
// words, requests, minis, prices)
// =============================================================================
// The pages that are only true of this site. content.ts puts them in order with
// the rest. How to write one: docs/agent/studio-guides.md.
// =============================================================================

import type { Guide } from './content.ts';

const CHECKED = '2026-12-19';

const STORIES = { pane: 'portfolio;story' };
const MINIS = { doc: 'homePage', field: 'pageBuilder[_key=="home-minis"]' };

export const storyGuides: Guide[] = [
  {
    slug: 'add-a-story',
    category: 'Stories and photographs',
    title: 'Add a story',
    icon: 'add',
    lead: 'One shoot, from its title to the website.',
    diy: 'self',
    checked: CHECKED,
    takes: 'About 15 minutes',
    ready: [
      'The finished photos, as large as you have them',
      'Who did the makeup, the styling and the rest',
      'One sentence about the shoot',
    ],
    body: [
      { kind: 'path', items: ['New', 'Story'], link: { create: 'story' } },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Story`. Home has a `New story` button too.',
          'Type the `Title`.',
          {
            text: 'Under `Web address`, click `Generate`.',
            see: 'the end of the address, made from the title.',
          },
          'Type a `Short line`: one sentence that goes under the title. Google shows it too.',
          'Pick the `Cover photo`. See [Choose the cover](guide:choose-a-cover).',
          'Add the rest under `Photos`. See [Add photos, and put them in order](guide:add-photos).',
          'Add the people who helped under `Credits`. See [Credit the people who helped](guide:credit-people).',
          'Click `Ready to publish`, in the small icons at the top right, to see if anything is missing.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'The boxes you can leave empty' },
      {
        kind: 'table',
        head: ['Box', 'What it adds'],
        rows: [
          ['`Date`', 'When it was shot.'],
          ['`Location`', 'A town, a studio or a landscape.'],
          [
            '`Where the idea came from`',
            'The decade, book or film behind the shoot. It shows at the end of the story.',
          ],
          [
            '`Published in`',
            'The magazine that ran it. See [Add a magazine](guide:add-a-magazine).',
          ],
        ],
      },
      { kind: 'seealso', items: ['add-photos', 'choose-a-cover', 'order-stories'] },
    ],
  },
  {
    slug: 'add-photos',
    category: 'Stories and photographs',
    title: 'Add photos, and put them in order',
    icon: 'image',
    lead: 'Drop them all in at once, then drag them into the order people should see.',
    diy: 'self',
    checked: CHECKED,
    was: ['post-a-photo'],
    body: [
      { kind: 'path', items: ['Stories'], link: STORIES },
      {
        kind: 'steps',
        items: [
          'Open the story and go to `Photos`.',
          'Drag the files from your computer onto the list. Several at once is fine.',
          'Drag a photo by the dots at its edge to move it. The website follows this order.',
          'Click each photo and fill in `Alt text`. See [Describe a photo](guide:images-and-alt).',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'positive',
        title: 'Upload the biggest ones you have.',
        text: 'The website makes every size it needs. A photo you shrank first only looks softer.',
      },
      { kind: 'h', text: 'Use a photo you uploaded before' },
      {
        kind: 'p',
        text: 'Click `Add item` under the list, then `Select` in the empty box, and pick it from the [Photo library](guide:photo-library).',
      },
      { kind: 'h', text: 'Take a photo out' },
      {
        kind: 'p',
        text: 'Click the three dots on the photo, then `Remove`. It leaves the story and stays in the Photo library, so you can put it back.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'A photo will not upload',
        body: [
          {
            kind: 'p',
            text: 'Save it as a JPG and try again. Raw files from the camera do not work on a website.',
          },
        ],
      },
      { kind: 'seealso', items: ['choose-a-cover', 'images-and-alt', 'leave-out-of-archive'] },
    ],
  },
  {
    slug: 'choose-a-cover',
    category: 'Stories and photographs',
    title: 'Choose the cover, and keep faces in the frame',
    icon: 'image',
    lead: 'The cover opens the story and stands for it everywhere else.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Open the story and find `Cover photo`.',
          'Drag a photo onto the box, or click `Select` to use one you have uploaded.',
          'Fill in its `Alt text`.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Keep the face in the frame' },
      {
        kind: 'p',
        text: 'The website crops a cover to fit each place it is used. Tell it which part must always show.',
      },
      {
        kind: 'steps',
        items: [
          'Point at the photo in its box and click the crop button, `Crop image`.',
          'Move the circle onto the face, and make it about the size of the face.',
          'Look at the small previews, which show the photo in different shapes.',
          'Close the window and press `Publish`.',
        ],
      },
      {
        kind: 'fold',
        fix: true,
        title: 'The website cuts off a face',
        body: [
          {
            kind: 'p',
            text: 'Open the story, or the page with the photo, and [move the circle onto the face](guide:choose-a-cover#Keep the face in the frame). Then publish.',
          },
        ],
      },
      {
        kind: 'fold',
        title: 'What Cover cut-out is',
        body: [
          {
            kind: 'p',
            text: 'The person in the cover with the background taken away. It is made for you, and made again when the cover changes, so leave that box alone.',
          },
        ],
      },
      { kind: 'seealso', items: ['add-photos', 'order-stories', 'images-and-alt'] },
    ],
  },
  {
    slug: 'images-and-alt',
    category: 'Stories and photographs',
    title: 'Describe a photo',
    icon: 'post',
    lead: 'One plain sentence for people who cannot see it. Google reads it too.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'steps',
        items: [
          'Click the photo in the story or on the page.',
          'Type one sentence in `Alt text`.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'What to write' },
      {
        kind: 'p',
        text: 'Say who is in it, what they are doing and where. You do not need "photo of".',
      },
      {
        kind: 'table',
        head: ['Instead of', 'Write'],
        rows: [
          ['IMG_4471', 'A girl in a white dress walking through tall grass at sunset'],
          ['Beautiful family', 'Two parents on a porch swing with a baby between them'],
        ],
      },
      {
        kind: 'p',
        text: '`Caption` is a different box. It shows under the photo for everyone, and it can stay empty.',
      },
      {
        kind: 'fold',
        title: 'Find the photos with no description',
        body: [
          {
            kind: 'p',
            text: 'On Home, look under `Needs you`. The `Checkup` has the whole list, with a button that opens each one.',
          },
        ],
      },
      { kind: 'seealso', items: ['add-photos', 'writing-help'] },
    ],
  },
  {
    slug: 'credit-people',
    category: 'Stories and photographs',
    title: 'Credit the people who helped',
    icon: 'people',
    lead: 'Add a person once, then pick them on any story.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'Add a person' },
      {
        kind: 'path',
        items: ['People credited'],
        link: { pane: 'portfolio;collaborator' },
      },
      {
        kind: 'steps',
        items: [
          'Open `People credited` and click `New person`.',
          'Type their `Name`, the way they like to be credited.',
          'Type their `Usual role`, like **Makeup**.',
          'Add their `Website` or their `Instagram handle`, without the @. Their name links there.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Put them on a story' },
      {
        kind: 'steps',
        items: [
          'Open the story and go to `Credits`.',
          'Click `Add item`.',
          'Under `Person`, start typing their name and pick them.',
          'Leave `Role` empty to use their usual one, or type what they did this time.',
          'Drag the rows into the order you want, then press `Publish`.',
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Change a name once.',
        text: 'A new name or link on the person shows on every story that credits them.',
      },
      { kind: 'seealso', items: ['add-a-story', 'add-a-magazine'] },
    ],
  },
  {
    slug: 'order-stories',
    category: 'Stories and photographs',
    title: 'Put the stories in order, and feature one',
    icon: 'menu',
    lead: 'The Stories page shows them in the order you drag them into.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'path',
        items: ['Stories', 'Arrange the order'],
        link: { pane: 'portfolio;story-order' },
      },
      {
        kind: 'steps',
        items: [
          'Open `Stories` and click `Arrange the order`.',
          'Drag a story up or down.',
          'Press `Publish` on a story if it says it has changes waiting.',
        ],
      },
      { kind: 'h', text: 'Which stories stand large' },
      {
        kind: 'p',
        text: 'The first story is shown large, as its cover and the next photo side by side, with your line beside them. Four small ones follow, then the next large one, and so on. So the sixth and the eleventh story are large too. Put a story you are proud of there.',
      },
      { kind: 'h', text: 'Feature a story' },
      {
        kind: 'p',
        text: 'Open the story, turn on `Featured`, and publish. Where the website shows only a few stories, it picks the featured ones first. With none featured, it takes them from the top of your order.',
      },
      {
        kind: 'p',
        text: 'To see which are featured now, open `Stories` and click the `Featured` tab.',
      },
      { kind: 'seealso', items: ['choose-a-cover', 'take-it-down'] },
    ],
  },
  {
    slug: 'take-it-down',
    category: 'Stories and photographs',
    title: 'Take a story off the website',
    icon: 'hide',
    lead: 'Hide it and keep the work, or throw it out. Magazines, kind words and notices work the same way.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'table',
        head: ['Choose', 'When'],
        rows: [
          [
            '`Take off the website`',
            'You may want it again. Visitors stop seeing it, and everything stays here as a draft.',
          ],
          ['`Move to Trash`', 'You are done with it. It leaves the list and waits in the Trash.'],
        ],
      },
      {
        kind: 'steps',
        items: [
          'Open the story.',
          'Click the three dots at the bottom right.',
          'Choose `Take off the website` or `Move to Trash`, and say yes.',
          'It leaves the website a few minutes later.',
        ],
      },
      { kind: 'h', text: 'Put it back' },
      {
        kind: 'p',
        text: 'If you took it off, open it and press `Publish`. If it is in the Trash, see [Bring back something you deleted](guide:bring-it-back).',
      },
      {
        kind: 'fold',
        title: 'It says this cannot go in the Trash yet',
        body: [
          {
            kind: 'p',
            text: 'Something else on the website still uses it, and the message names what. A person is often still credited on a story, for example. Take them off there, publish that, then try again.',
          },
        ],
      },
      { kind: 'seealso', items: ['bring-it-back', 'order-stories', 'page-off-the-website'] },
    ],
  },
  {
    slug: 'leave-out-of-archive',
    category: 'Stories and photographs',
    title: 'Keep a photo out of the archive',
    icon: 'hide',
    lead: 'The photo stays in its story. It only leaves the wall of everything.',
    diy: 'self',
    checked: CHECKED,
    body: [
      {
        kind: 'p',
        text: 'The Archive page on the website shows the photos from every story together.',
      },
      {
        kind: 'steps',
        items: [
          'Open the story and go to `Photos`.',
          'Click the photo.',
          'Turn off `Show in the archive`.',
          'Press `Publish`.',
        ],
      },
      { kind: 'p', text: 'Turn it on again and publish to bring the photo back.' },
      { kind: 'seealso', items: ['add-photos', 'photo-library'] },
    ],
  },
  {
    slug: 'photo-library',
    category: 'Stories and photographs',
    title: 'Find a photo in the Photo library',
    icon: 'search',
    lead: 'Every picture you have uploaded, in one place.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Photo library'], link: { tool: 'media' } },
      {
        kind: 'p',
        text: 'Open `Photo library` in the menu to look through everything. You do not have to come here to add photos: dropping them on a story puts them here too.',
      },
      {
        kind: 'p',
        text: 'To use one of these photos, go to the story or page it belongs on and click `Select` in the photo box.',
      },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Deleting here is for good.',
        text: 'A photo deleted from the library does not go to the Trash. To take a photo off the website, take it out of its story instead.',
      },
      { kind: 'seealso', items: ['add-photos', 'leave-out-of-archive'] },
    ],
  },
];

export const pressGuides: Guide[] = [
  {
    slug: 'add-a-magazine',
    category: 'Magazines and kind words',
    title: 'Add a magazine',
    icon: 'document',
    lead: 'Put a feature on the website, and link it to the story it ran.',
    diy: 'self',
    checked: CHECKED,
    ready: ['The name and the month of the issue', 'A photo or scan of the page'],
    body: [
      { kind: 'path', items: ['New', 'Magazine'], link: { create: 'publication' } },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Magazine`.',
          'Type the name under `Magazine or outlet`.',
          'Fill in `Issue` and `Date`. The Press page shows the newest first.',
          'Add the photo of the page under `Tear sheet`, with its `Alt text`. It is shown large and whole, so cut away anything around the page with the crop tool.',
          'If people can read it online, paste the address under `Link`. Without an address or a story, visitors see the page but cannot open it.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'Link it to the story it ran' },
      {
        kind: 'steps',
        items: [
          'Open the story.',
          'Under `Published in`, pick the magazine.',
          'Press `Publish`. The story now names the magazine.',
        ],
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Publish the magazine first.',
        text: 'A story can only point at a magazine that is already published.',
      },
      { kind: 'seealso', items: ['add-a-story', 'take-it-down'] },
    ],
  },
  {
    slug: 'add-kind-words',
    category: 'Magazines and kind words',
    title: 'Add kind words',
    icon: 'quote',
    lead: 'What somebody wrote to you, shown with their name once they say yes.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['New', 'Kind words'], link: { create: 'testimonial' } },
      {
        kind: 'steps',
        items: [
          'Click `New` at the top, then `Kind words`.',
          'Paste what they wrote into `Quote`. Keep their own words and punctuation.',
          'Type their name under `Attribution`, the way they want it shown.',
          'Fill in `Date` and `Source`. Both are needed before you can publish.',
          'Turn on `Confirmed` once they have said you may use it.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'When to tick Confirmed' },
      {
        kind: 'p',
        text: 'Tick it when the words are really theirs and they are happy to be quoted. Until then the website does not show the quote.',
      },
      {
        kind: 'p',
        text: 'To see who you are still waiting on, open `Kind words` and click the `Waiting on a yes` tab.',
      },
      {
        kind: 'fold',
        title: 'The boxes you can leave empty',
        body: [
          {
            kind: 'bullets',
            items: [
              '`Kind of sitting` shows under their name, like **Family sitting**.',
              '`Photo` is a picture of them. Ask first.',
              '`Featured` puts this one ahead of the others. Turn it on for one at a time.',
            ],
          },
        ],
      },
      { kind: 'seealso', items: ['take-it-down', 'edit-a-page'] },
    ],
  },
];

export const bookingGuides = (contactName: string): Guide[] => [
  {
    slug: 'messages',
    category: 'Bookings',
    title: 'Answer a request',
    icon: 'mail',
    lead: 'Everyone who sends the booking form is listed here, newest first.',
    diy: 'self',
    checked: CHECKED,
    was: ['rsvps'],
    body: [
      { kind: 'path', items: ['Requests'], link: { tool: 'messages' } },
      {
        kind: 'steps',
        items: [
          'Open `Requests` in the menu. Home also shows who is waiting, under `Waiting for you`.',
          'Click a name to read what they wrote.',
          'Click their email address beside `Reply to:`. Your own email program opens, ready to write.',
          'When you have answered, come back and mark it `Replied`.',
        ],
      },
      { kind: 'h', text: 'What the marks mean' },
      {
        kind: 'table',
        head: ['Mark', 'What it means'],
        rows: [
          ['`New`', 'Nobody has answered it yet.'],
          [
            '`Needs a person`',
            'Somebody has to look at it. A request whose email did not go out starts here.',
          ],
          ['`Replied`', 'You have answered.'],
          ['`Spam`', 'Junk. Leave it there.'],
        ],
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'The answer goes from your email.',
        text: 'The Studio keeps the list. It does not send your reply or keep a copy of it.',
      },
      {
        kind: 'callout',
        tone: 'primary',
        title: 'No email comes yet.',
        text: 'Until the website has its own address, a new request does not reach your inbox. Look here, or under "Waiting for you" on Home.',
      },
      {
        kind: 'fold',
        fix: true,
        title: 'Requests says forms are not set up yet',
        body: [
          {
            kind: 'p',
            text: `The booking form is not connected, so nothing is listed. Ask ${contactName}.`,
          },
        ],
      },
      { kind: 'seealso', items: ['booking-page', 'mini-sessions'] },
    ],
  },
  {
    slug: 'mini-sessions',
    category: 'Bookings',
    title: 'Change the mini session dates',
    icon: 'calendar',
    lead: 'Up to three dates on the front page, each open, booked or not open yet.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Home page and minis', 'Mini sessions'], link: MINIS },
      {
        kind: 'steps',
        items: [
          'On Home, click `Change mini dates`.',
          'Under `Dates`, click the one you want to change.',
          'Type its `Name`, and the day and place under `When and where`.',
          'Pick a `Status`.',
          'Press `Publish`.',
        ],
      },
      {
        kind: 'table',
        head: ['Status', 'What visitors see'],
        rows: [
          ['`Open: "Book now"`', 'They can ask for a place.'],
          ['`Fully booked`', 'The date stays up, marked as booked. It leads to the list below.'],
          ['`Not open yet: "Join the list"`', 'They can ask to hear when it opens.'],
        ],
      },
      { kind: 'h', text: 'Add or remove a date' },
      {
        kind: 'p',
        text: 'Click `Add item` under `Dates`. There is room for three, so remove an old one first: the three dots on it, then `Remove`.',
      },
      {
        kind: 'callout',
        tone: 'tip',
        title: 'Change the mark when a date fills.',
        text: 'The website does not count bookings, so it will not say `Fully booked` until you do.',
      },
      { kind: 'h', text: 'Write to the people who are waiting' },
      {
        kind: 'p',
        text: 'Under the dates, a visitor can leave an email address to hear when the next ones are out. The website promises each of them one email from you, and then no more.',
      },
      {
        kind: 'steps',
        items: [
          'Publish the new dates first.',
          'On Home, find `People waiting for mini dates` and press `Copy the addresses`.',
          'Start a new email. Paste the addresses into **Bcc**, not To, so nobody sees the others. Send it.',
          'Back on Home, press `I have written to them`, then `Yes, take them off`.',
        ],
      },
      {
        kind: 'p',
        text: 'If somebody asks to come off sooner, open `See who is on it` and press `Remove` beside the name.',
      },
      { kind: 'seealso', items: ['sessions-and-prices', 'messages'] },
    ],
  },
  {
    slug: 'sessions-and-prices',
    category: 'Bookings',
    title: 'Change your sessions and prices',
    icon: 'cost',
    lead: 'Prices are typed in two places. Change both.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'h', text: 'On the Sessions page' },
      {
        kind: 'path',
        items: ['Sessions and prices'],
        link: { doc: 'page-sessions', type: 'page' },
      },
      {
        kind: 'steps',
        items: [
          'Open `Sessions and prices` in the menu.',
          'Click the section with your offers. Under `Offers`, click the kind of session to change.',
          'Change its `Name`, the words or `Price from`. The website shows it exactly as you type it.',
          'If the offer has `Tiers`, each one has a `Price from` of its own.',
          'Press `Publish`.',
        ],
      },
      { kind: 'h', text: 'On the home page' },
      {
        kind: 'steps',
        items: [
          'Open `Home page and minis` in the menu.',
          'Click the section with your sessions, then the session under `Sessions`.',
          'Change its `Starting price`, then press `Publish`.',
        ],
      },
      {
        kind: 'p',
        text: 'Leave a price empty and the website shows nothing there.',
      },
      {
        kind: 'fold',
        title: 'The session fee and payment plans',
        body: [
          {
            kind: 'p',
            text: 'They are on the Sessions page too, in the note on investment: `Typical spend`, `Session fee` and `A note on payment plans`.',
          },
        ],
      },
      { kind: 'seealso', items: ['mini-sessions', 'booking-page', 'edit-a-page'] },
    ],
  },
  {
    slug: 'booking-page',
    category: 'Bookings',
    title: 'Change the Booking page',
    icon: 'contact',
    lead: 'The words above the form, the pictures, your answers, and the thank-you.',
    diy: 'self',
    checked: CHECKED,
    body: [
      { kind: 'path', items: ['Booking page'], link: { doc: 'contactPage' } },
      {
        kind: 'table',
        head: ['To change', 'Open the tab', 'Look for'],
        rows: [
          ['The big line at the top', '`Hero`', '`Hero headline`'],
          ['How soon you reply, and other facts', '`Your answers`', 'The question you know'],
          ['The portrait of you', '`The form and after`', '`Portrait beside the form`'],
          [
            'What it says after they send it',
            '`The form and after`',
            '`Thank-you note` and `Signature`',
          ],
          ['The pictures in the sitting guide', '`The sitting guide`', 'The chapter'],
        ],
      },
      {
        kind: 'p',
        text: 'The pictures people pick from are the ones on your Sessions page, and the one they pick shows large beside the form. Change them there, under `Sessions and prices`.',
      },
      { kind: 'p', text: 'Then press `Publish`.' },
      {
        kind: 'callout',
        tone: 'caution',
        title: 'Leave the Page layout tab empty.',
        text: 'Sections there replace the whole booking page, the form included.',
      },
      {
        kind: 'fold',
        title: 'Change the questions on the form',
        body: [
          {
            kind: 'p',
            text: `The questions are part of the website's design. Ask ${contactName}.`,
          },
        ],
      },
      {
        kind: 'fold',
        title: 'Test the form',
        body: [
          {
            kind: 'p',
            text: 'Send yourself a request from the website. It should arrive in your email and show under `Requests`. Mark it `Spam` afterwards.',
          },
        ],
      },
      { kind: 'seealso', items: ['messages', 'sessions-and-prices'] },
    ],
  },
];
