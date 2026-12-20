// Safe to edit by hand
// =============================================================================
// The Studio's interface for this site (PORTS.md card 241): "the light table"
// =============================================================================
// The ONE site-owned settings file for src/sanity/interface/ (which is PORTABLE and names no
// site). What every key does: docs/agent/studio-interface.md. Why these choices, with the contrast
// figures: docs/agent/studio-design.md.
//
// In short: the menu is the website's sage panel, the page beside it is cream, photographs are the
// only other color, and rose means a booking request and nothing else.
// This site's own parts: src/sanity/lightTable/ (Home cards, the covers grid, the lockup and
// lightTable.css) and src/sanity/brandIconArt.tsx (icons).
// =============================================================================
import type { StudioInterfaceConfig } from '../lib/studio-interface';
import { offeredTypes } from '../lib/section-choices';
import { MAGAZINE_COVERS, STORY_COVERS } from '../lib/studio-covers';
import { site } from '../data/site';
import {
  CreditIcon,
  MagazineIcon,
  MinisIcon,
  PairIcon,
  PriceCardIcon,
  PrintsIcon,
  QuoteIcon,
  RequestIcon,
  StripIcon,
} from './brandIconArt';
import { makeCoverGrid } from './lightTable/CoverGrid';
import { largeArtFrom } from '../lib/studio-large-art';
import { FramesArt } from './lightTable/Empty';
import { MiniDates, Stories, Waiting } from './lightTable/HomeCards';
import { Lockup } from './lightTable/Lockup';
import { SESSIONS_SLUG } from './components/SessionsPageBuilderInput'; // scaffold: sessions
import { SITE_BLOCK_TYPES } from './schemaTypes/sections';
import { SESSION_SECTION_TYPES } from './schemaTypes/sessionSections'; // scaffold: sessions

/** Her lists, named as she names them. The same names head the menu, the tables and the search. */
const STORIES = { pane: 'portfolio;story', title: 'Stories' };
const MAGAZINES = { pane: 'press', title: 'Magazines' };
const PEOPLE = { pane: 'portfolio;collaborator', title: 'People credited' };
const KIND_WORDS = { pane: 'content;testimonial', title: 'Kind words' };
const PAGES = { pane: 'pages', title: 'Pages' };
const NOTICES = { pane: 'content;announcement', title: 'Notices and popups' };

/** The home page's mini sessions block. Should it ever be rebuilt, the link opens the page instead. */
const MINIS = { doc: 'homePage', field: 'pageBuilder[_key=="home-minis"]' };

/** "12 photos": a story's one extra column. */
const photoCount = `string(count(coalesce(photos, []))) + " photos"`;

export const studioInterfaceConfig: StudioInterfaceConfig = {
  timeZone: site.timeZone,

  menu: {
    treatment: 'light',
    marker: 'fill',
    headings: 'plain',
    density: 'compact',
    width: 252,
    brand: Lockup,
    mark: '/favicon.svg',
    markShape: 'plain',
    recent: 0,
    foot: ['site-guide'],
    icons: {
      home: PairIcon,
      media: StripIcon,
      messages: RequestIcon,
    },
    hints: {
      media: 'Every photograph you have uploaded',
      messages: 'People who asked to book, newest first',
      structure: 'Every list and page in one place',
    },
    // The collections ARE the menu, so each list is named here once and never repeated under
    // "All content".
    listItems: [STORIES, MAGAZINES, PEOPLE, KIND_WORDS, PAGES, NOTICES],
    groups: [
      { title: '', tools: ['home'] },
      {
        title: 'The work',
        tools: [
          { title: STORIES.title, to: { pane: STORIES.pane }, icon: PrintsIcon },
          'media',
          { title: MAGAZINES.title, to: { pane: MAGAZINES.pane }, icon: MagazineIcon },
          { title: PEOPLE.title, to: { pane: PEOPLE.pane }, icon: CreditIcon },
        ],
      },
      {
        title: 'Bookings',
        tools: [
          'messages',
          {
            title: 'Sessions and prices',
            to: { doc: 'page-sessions', type: 'page' },
            icon: PriceCardIcon,
            hint: 'The Sessions page: what each one is, and what it costs',
          },
          {
            title: 'Booking page',
            to: { doc: 'contactPage' },
            hint: 'The page with the request form',
          },
          { title: KIND_WORDS.title, to: { pane: KIND_WORDS.pane }, icon: QuoteIcon },
        ],
      },
      {
        title: 'The website',
        tools: [
          {
            title: 'Home page and minis',
            to: { doc: 'homePage', field: 'pageBuilder' },
            icon: MinisIcon,
            hint: 'The front page, with the mini session dates',
          },
          { title: PAGES.title, to: { pane: PAGES.pane } },
          'presentation',
          'quick-update',
          { title: NOTICES.title, to: { pane: NOTICES.pane } },
          { title: 'Site settings', to: { doc: 'siteSettings' } },
          { title: 'Business info', to: { doc: 'businessInfo' } },
        ],
      },
      {
        title: 'Looking after it',
        fold: 'closed',
        tools: [
          'checkup',
          'report',
          'rsvps',
          { title: 'Who can edit', to: { tool: 'people' } },
          'structure',
          { title: 'Trash', to: { pane: 'trash' } },
        ],
      },
    ],
  },

  // The website's palette with the jobs moved: sage ink is every button and link, so rose is
  // left for a person who wants to book (lightTable.css).
  colors: {
    light: {
      ground: '#F1E9DD',
      card: '#FBF8F3',
      ink: '#2A2420',
      muted: '#5D534B',
      rule: '#D9CDBD',
      soft: '#EBE3D6',
      tint: '#EBE3D6',
      accent: '#2F4A40',
      accentDark: '#243A32',
      onAccent: '#FFFFFF',
      link: '#2F4A40',
      ring: '#2F4A40',
      rail: '#DFE7DF',
      railInk: '#2A2420',
      railMark: '#2F4A40',
      railEdge: '#DFE7DF',
    },
    dark: {
      ground: '#12100E',
      card: '#1C1916',
      ink: '#EEE7DD',
      muted: '#A99F94',
      rule: '#37312B',
      soft: '#28231F',
      tint: '#28231F',
      accent: '#B9CCBF',
      accentDark: '#CFDDD3',
      onAccent: '#12100E',
      link: '#B9CCBF',
      ring: '#B9CCBF',
      rail: '#24332C',
      railInk: '#EEE7DD',
      railMark: '#B9CCBF',
      railEdge: '#24332C',
    },
    tones: {
      light: {
        ok: { fg: '#1E5A3C', bg: '#DDEBDD', bd: '#BFD6C1' },
        warn: { fg: '#4A3A2F', bg: '#E5D8C5', bd: '#CDBB9F' },
        info: { fg: '#4A3A2F', bg: '#E5D8C5', bd: '#CDBB9F' },
        quiet: { fg: '#5D534B', bg: '#EBE3D6', bd: '#D9CDBD' },
        draft: { fg: '#2A2420', bg: '#FBF8F3', bd: '#8A7C6C' },
        alert: { fg: '#FFFFFF', bg: '#2A2420', bd: '#2A2420' },
      },
      dark: {
        ok: { fg: '#B9D8C2', bg: '#1E3327', bd: '#35533F' },
        warn: { fg: '#E5D3B8', bg: '#352C21', bd: '#5A4B38' },
        info: { fg: '#E5D3B8', bg: '#352C21', bd: '#5A4B38' },
        quiet: { fg: '#C4B9AC', bg: '#28231F', bd: '#453D35' },
        draft: { fg: '#EEE7DD', bg: '#1C1916', bd: '#8A7C6C' },
        alert: { fg: '#12100E', bg: '#EEE7DD', bd: '#EEE7DD' },
      },
    },
  },

  // Photographs and cards are square; only buttons are round, as on the website.
  type: { corners: 0, buttonCorners: 999, pictureCorners: 0, headingWeight: 400, scale: 1.04 },

  // What "Add a section" offers, in the form, in a paste and in the outline beside the live
  // preview: this site's own blocks, and on the Sessions page its own short list.
  sections: {
    allow: ({ type, slug, present }) => {
      // scaffold:start sessions
      if (type === 'page' && slug === SESSIONS_SLUG)
        return offeredTypes(SITE_BLOCK_TYPES, SESSION_SECTION_TYPES, present);
      // scaffold:end
      return offeredTypes(SITE_BLOCK_TYPES);
    },
  },

  home: {
    arrangement: 'split',
    greeting: 'plain',
    thumbnail: false,
    cards: [
      [Stories, 'needs', 'recent'],
      [Waiting, MiniDates, 'website', 'checklist', 'visitors', 'newsletter'],
    ],
    actions: [
      { title: 'New story', target: { create: 'story' }, icon: PrintsIcon, main: true },
      { title: 'Answer requests', target: { tool: 'messages' }, icon: RequestIcon },
      {
        title: 'Change mini dates',
        target: MINIS,
        icon: MinisIcon,
      },
      { title: 'Add a magazine', target: { create: 'publication' }, icon: MagazineIcon },
      { title: 'Add kind words', target: { create: 'testimonial' }, icon: QuoteIcon },
      { title: 'Quick update', target: { tool: 'quick-update' } },
    ],
    // Only what Erin can supply. Each step ticks itself from what is published.
    checklist: {
      title: 'Finishing the website',
      intro: 'The last things only you can supply.',
      done: 'Everything you needed to supply is in.',
      steps: [
        {
          id: 'prices',
          title: 'Type your session prices',
          why: 'The home page still says [price] where a number goes.',
          check: `count(*[_id == "homePage"]) > 0 && count(*[_id == "homePage"][0].pageBuilder[].sessions[price match "price"]) == 0`,
          target: { doc: 'homePage', field: 'pageBuilder' },
        },
        {
          id: 'minis',
          title: 'Type your mini dates',
          why: 'The three tiles still say [date] and [place].',
          check: `count(*[_id == "homePage"]) > 0 && count(*[_id == "homePage"][0].pageBuilder[].tiles[when match "date"]) == 0`,
          target: MINIS,
        },
        {
          id: 'kind-words',
          title: 'Confirm your first kind words',
          why: 'Until a quote is ticked Confirmed, the website marks it as a placeholder.',
          check: `count(*[_type == "testimonial" && confirmed == true])`,
          target: { pane: KIND_WORDS.pane },
        },
      ],
    },
  },

  content: {
    homes: { portfolio: 'story', press: 'publication', content: 'announcement', pages: 'page' },
    overview: [
      'story',
      'publication',
      'collaborator',
      'testimonial',
      'page',
      'announcement',
      'popup',
      'libraryDocument',
    ],
    newItems: [
      { type: 'story', title: 'Story', icon: PrintsIcon },
      { type: 'publication', title: 'Magazine', icon: MagazineIcon },
      { type: 'collaborator', title: 'Person to credit', icon: CreditIcon },
      { type: 'testimonial', title: 'Kind words', icon: QuoteIcon },
      { type: 'announcement', title: 'Notice' },
      { type: 'page', title: 'Page' },
    ],
    icons: {
      story: PrintsIcon,
      publication: MagazineIcon,
      collaborator: CreditIcon,
      testimonial: QuoteIcon,
    },
    collections: {
      story: {
        title: 'Stories',
        noun: 'stories',
        one: 'story',
        newLabel: 'New story',
        explain: 'Every shoot on the website, in the order visitors see them.',
        emptyLead: 'Add your first one and its cover shows here.',
        dateLabel: 'Shot',
        extraLabel: 'Photos',
        hasThumb: true,
        defaultSort: { key: 'rank', dir: 'asc' },
        tabs: [
          'all',
          'live',
          'drafts',
          { key: 'featured', label: 'Featured', filter: 'featured == true' },
        ],
        groq: { thumb: 'cover.asset->url', extra: photoCount, date: 'date', rank: 'orderRank' },
        view: { label: 'Covers', component: makeCoverGrid(STORY_COVERS), first: true },
      },
      publication: {
        title: 'Magazines',
        noun: 'magazines',
        one: 'magazine',
        newLabel: 'New magazine',
        explain: 'Where the work has been published, newest first.',
        emptyLead: 'Add the first one, with a photo of the page.',
        dateLabel: 'Issue date',
        extraLabel: 'Story it ran',
        hasThumb: true,
        defaultSort: { key: 'date', dir: 'desc' },
        tabs: ['all', 'live', 'drafts'],
        groq: {
          title: 'magazine',
          date: 'date',
          extra:
            '*[_type == "story" && publication._ref == string::split(^._id, "drafts.")[-1]][0].title',
          thumb: 'tearSheet.asset->url',
        },
        view: { label: 'Covers', component: makeCoverGrid(MAGAZINE_COVERS), first: true },
      },
      collaborator: {
        title: 'People credited',
        noun: 'people',
        one: 'person',
        newLabel: 'New person',
        explain:
          'Everyone who helped make a story. Add a person once, then pick them on any story.',
        emptyLead: 'Add the first person and you can credit them on a story.',
        extraLabel: 'Usual role',
        defaultSort: { key: 'title', dir: 'asc' },
        tabs: ['all', 'live', 'drafts'],
        groq: { title: 'name', extra: 'defaultRole' },
      },
      testimonial: {
        title: 'Kind words',
        noun: 'kind words',
        one: 'quote',
        newLabel: 'New quote',
        explain:
          'What people wrote to you. A quote shows as a placeholder until you tick Confirmed.',
        emptyLead: 'Paste in the first one someone sends you.',
        dateLabel: 'When',
        extraLabel: 'Kind of sitting',
        hasThumb: true,
        defaultSort: { key: 'date', dir: 'desc' },
        tabs: [
          'all',
          { key: 'confirmed', label: 'Confirmed', filter: 'confirmed == true' },
          { key: 'waiting', label: 'Waiting on a yes', filter: 'confirmed != true' },
        ],
        groq: { title: 'attribution', extra: 'sessionType', thumb: 'photo.asset->url' },
      },
      announcement: {
        title: 'Notices',
        noun: 'notices',
        one: 'notice',
        newLabel: 'New notice',
        explain: 'The line across the top of every page.',
      },
    },
  },

  editor: {
    layouts: {
      story: {
        cards: {
          status: ['featured'],
          web: ['slug'],
          image: ['cover', 'coverCutout'],
          organize: ['date', 'location', 'startedFrom', 'publication'],
        },
      },
      publication: { cards: { image: ['tearSheet'], organize: ['issue', 'date', 'url'] } },
      collaborator: { cards: { organize: ['url', 'instagram'] } },
      testimonial: {
        cards: {
          status: ['confirmed', 'featured'],
          image: ['photo'],
          organize: ['sessionType', 'date', 'location', 'source', 'sourceType', 'reviewUrl'],
        },
      },
    },
  },

  ready: {
    placeholder: /\[(price|date|name|place|month|number)[^\]]*\]/i,
    rules: {
      story: [
        { field: 'title', kind: 'filled', what: 'the title' },
        { field: 'slug', kind: 'slug', what: 'the story' },
        {
          field: 'cover',
          kind: 'filled',
          what: 'the cover',
          todo: 'Pick a cover photo',
          detail: 'It opens the story and is its picture everywhere else.',
        },
        {
          field: 'photos',
          kind: 'filled',
          what: 'the photos',
          todo: 'Add the photos',
          detail: 'Drop them all on the list at once, then drag them into order.',
        },
        {
          field: 'credits',
          kind: 'filled',
          what: 'the credits',
          todo: 'Credit at least one person',
        },
        {
          field: 'seoDescription',
          kind: 'google',
          what: 'the Google description',
          fallback: 'dek',
        },
      ],
      publication: [
        { field: 'magazine', kind: 'filled', what: 'the magazine' },
        {
          field: 'date',
          kind: 'filled',
          what: 'the issue date',
          detail: 'The press page groups by its year.',
        },
        {
          field: 'tearSheet',
          kind: 'filled',
          what: 'the tear sheet',
          todo: 'Add a photo of the page',
        },
      ],
      testimonial: [
        { field: 'quote', kind: 'filled', what: 'the quote' },
        { field: 'attribution', kind: 'filled', what: 'the name' },
        {
          field: 'confirmed',
          kind: 'filled',
          todo: 'Tick Confirmed once they have said yes',
          ok: 'They are happy to be quoted',
          detail: 'Until then the website marks this as a placeholder.',
        },
      ],
    },
  },

  preview: {
    // Header.astro adds every page with "Show in the top menu" on, so "Add to menu" turns that on.
    menu: 'switch',
    pages: [
      { type: 'homePage', label: 'Home' },
      { type: 'aboutPage', label: 'About' },
      { type: 'contactPage', label: 'Booking page' },
      { type: 'privacyPage', label: 'Privacy policy' },
      { type: 'notFoundPage', label: 'Page not found' },
    ],
  },

  // Her large drawings (card 249). The contact sheet (edit) stands for stories, what she edits most.
  largeArt: largeArtFrom('/studio-art/large', undefined, { story: 'edit' }),

  emptyArt: { image: FramesArt, post: FramesArt, page: FramesArt, message: FramesArt },
};
