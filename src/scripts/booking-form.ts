// Safe to edit by hand
// The consultation request's behaviour (src/components/booking/BookingForm.astro, DESIGN.md
// "Booking funnel"). Vanilla TypeScript, no dependency.
//
// - The branch: choosing who it is for (chapter I) shows that kind's questions in chapter II
//   and hides and disables the others (a disabled control neither tabs nor posts), so only the
//   chosen kind's answers are sent. "Something else" makes the story in chapter III required.
//
// - One chapter at a time. Continue checks the chapter it is on, Back never checks, the thin
//   progress line and "Chapter II of IV" follow along, and focus moves to each chapter's
//   heading. Enter in a text box acts as Continue until the last chapter. Reduced motion takes
//   the glide and the fades away and changes nothing else (2027-01-02; it used to show all four
//   chapters and every kind's questions at once, 4,400px of form).
// - Errors are written under their own field (aria-invalid, aria-describedby),
//   focus goes to the first one, and the answers go to /api/contact/ as one message through
//   sendContactSubmission() (the contact form's own backend, honeypot and timing check). On
//   success: generate_lead, the draft is cleared and the page turns to "Thank you, <name>".
// - When it could not go, "That did not send." opens under the button, which now says "Try
//   again": what happened, that the answers are still there, and her own pages as a way out
//   (did-not-send.ts). The shared transport's own sentences are never shown.
// - The unsent draft lives in sessionStorage (this tab only, never localStorage), as the old
//   contact form's did. ?topic=<word> picks a sitting, ?about=<text> starts the story.
//
// Without JavaScript none of this runs and the form posts to /api/booking/ (see the component).

import { BOOK_SUBMIT } from '@/data/booking-label';
import { NOT_SENT } from '@/data/funnel';
import { firstName } from '@/lib/first-name';
import { sendContactSubmission, type ContactResult } from '@/lib/contact-transport';
import { track } from '@/lib/track';
import { showTrouble, unreachable, type Trouble } from '@/scripts/did-not-send';
import {
  BOOKING_FIELD_NAMES,
  composeBooking,
  isKind,
  type BookingAnswers,
} from '@/lib/booking-message';

const ROMAN = ['I', 'II', 'III', 'IV'];
const DRAFT_KEY = 'consultation-draft';
const DRAFT_FIELDS = BOOKING_FIELD_NAMES;
const WEB3FORMS_KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined;

function store(): Storage | null {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

function looksLikeEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

function init(): void {
  const root = document.querySelector<HTMLElement>('[data-booking]');
  if (!root || root.dataset.bkReady) return;
  root.dataset.bkReady = '1';

  const form = root.querySelector<HTMLFormElement>('[data-bk-form]');
  if (!form) return;
  const chapters = [...form.querySelectorAll<HTMLFieldSetElement>('[data-bk-chapter]')];
  const sendButton = form.querySelector<HTMLButtonElement>('[data-bk-send]');
  const sent = root.querySelector<HTMLElement>('#booking-sent');

  // Our own messages replace the browser's bubbles once the script runs.
  form.noValidate = true;
  const rendered = form.querySelector<HTMLInputElement>('[data-bk-rendered]');
  if (rendered) rendered.value = String(Date.now());

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let sending = false;

  // ---- Values -------------------------------------------------------------------------
  const field = (name: string) => form.elements.namedItem(name);
  const inputsOf = (name: string): HTMLInputElement[] => [
    ...form.querySelectorAll<HTMLInputElement>(`[name="${name}"]`),
  ];
  /** Ticked boxes of a "tick any that apply" group. */
  const ticked = (name: string): string[] =>
    inputsOf(name)
      .filter((i) => i.type === 'checkbox' && i.checked && !i.disabled)
      .map((i) => i.value);
  const value = (name: string): string => {
    const boxes = inputsOf(name);
    if (boxes[0]?.type === 'checkbox') return ticked(name).join(', ');
    const el = field(name);
    if (!el) return '';
    if (el instanceof RadioNodeList) return el.value.trim();
    return (el as HTMLInputElement).value.trim();
  };

  // ---- The branch ---------------------------------------------------------------------
  const branches = [...form.querySelectorAll<HTMLElement>('[data-bk-branch]')];
  const storyOptional = form.querySelector<HTMLElement>('[data-bk-story-optional]');
  function applyBranch(): void {
    const kind = value('kind');
    branches.forEach((b) => {
      const mine = !kind || b.dataset.bkBranch === kind;
      b.hidden = !mine;
      if (b instanceof HTMLFieldSetElement) b.disabled = !mine;
    });
    if (storyOptional) storyOptional.hidden = kind === 'other';
    root!.dataset.bkKind = kind || '';
  }
  form.addEventListener('change', (e) => {
    if ((e.target as HTMLInputElement).name !== 'kind') return;
    applyBranch();
    // On a phone or a low window "Continue" is under the fold: bring it up, no further than that.
    const nav = chapters[0].querySelector('[data-bk-nav]');
    nav?.scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth', block: 'nearest' });
  });

  // ---- Errors -------------------------------------------------------------------------
  function setError(name: string, message: string | null): void {
    const line = form!.querySelector<HTMLElement>(`[data-bk-error-for="${name}"]`);
    if (line) {
      line.textContent = message ?? '';
      line.hidden = !message;
    }
    for (const input of inputsOf(name)) {
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
      // A radio points at its group's line; text boxes already do in the markup.
      if (input.type === 'radio' && line) {
        const ids = new Set((input.getAttribute('aria-describedby') ?? '').split(' '));
        ids.add(line.id);
        input.setAttribute('aria-describedby', [...ids].filter(Boolean).join(' '));
      }
    }
  }

  /** The problems in one chapter, as name to message, in the order they appear. */
  function problems(index: number): [string, string][] {
    const out: [string, string][] = [];
    if (index === 0 && !value('kind')) out.push(['kind', 'Please choose who it is for.']);
    if (index === 1 && value('kind') === 'creative') {
      const board = value('moodboard');
      if (board && !/^https?:\/\/\S+\.\S+/i.test(board))
        out.push(['moodboard', 'Please paste the whole link, starting with https://']);
    }
    if (index === 2 && value('kind') === 'other' && !value('story'))
      out.push(['story', 'Please tell me a little about what you have in mind.']);
    if (index === 3) {
      if (!value('name')) out.push(['name', 'Please tell me your name.']);
      const email = value('email');
      if (!email) out.push(['email', 'Please give me an email address so I can reply.']);
      else if (!looksLikeEmail(email))
        out.push(['email', 'That email address does not look right.']);
    }
    return out;
  }

  const CHAPTER_FIELDS = [['kind'], ['moodboard'], ['story'], ['name', 'email']];

  /** Write a chapter's errors; true when it is clean. Focus goes to the first problem. */
  function check(index: number, focus = true): boolean {
    const found = problems(index);
    for (const name of CHAPTER_FIELDS[index]) setError(name, null);
    for (const [name, message] of found) setError(name, message);
    if (found.length && focus) {
      const first = inputsOf(found[0][0]);
      const target = first.find((i) => i.checked) ?? first[0];
      target?.focus();
    }
    return found.length === 0;
  }

  // Clear a line as soon as it is answered.
  form.addEventListener('input', (e) => {
    const name = (e.target as HTMLInputElement).name;
    if (name && form.querySelector(`[data-bk-error-for="${name}"]:not([hidden])`)) {
      const index = CHAPTER_FIELDS.findIndex((f) => f.includes(name));
      if (index >= 0 && !problems(index).some(([n]) => n === name)) setError(name, null);
    }
    saveDraft();
  });
  form.addEventListener('change', saveDraft);

  // ---- Chapters -----------------------------------------------------------------------
  const progressLabel = form.querySelector<HTMLElement>('[data-bk-progress-label]');
  // The rail of four steps (BookingForm.astro): done ones tick, the current one goes ink.
  const steps = Array.from(form.querySelectorAll<HTMLElement>('[data-bk-step]'));

  function show(index: number, moveFocus: boolean): void {
    if (index !== current) setTrouble(null);
    current = index;
    chapters.forEach((ch, i) => {
      ch.hidden = i !== index;
      ch.classList.toggle('is-entering', i === index && moveFocus);
    });
    if (progressLabel) progressLabel.textContent = `Chapter ${ROMAN[index]} of IV`;
    steps.forEach((step, i) => {
      step.classList.toggle('is-done', i < index);
      step.classList.toggle('is-current', i === index);
    });
    if (moveFocus) {
      const heading = chapters[index].querySelector<HTMLElement>('[data-bk-chapter-heading]');
      // Bring the chapter's top into view (native scroll, rule 5), then focus its heading. The
      // sticky header covers the top of the window, so "in view" starts under it: the page's own
      // scroll padding (globals.css). Measured from 0, "Chapter III of IV" stayed hidden there.
      const room = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const top = form!.getBoundingClientRect().top;
      if (top < room) form!.scrollIntoView({ behavior: 'instant', block: 'start' });
      heading?.focus({ preventScroll: true });
    }
  }

  root.classList.add('bk--stepped');
  for (const el of form.querySelectorAll<HTMLElement>('[data-bk-nav], [data-bk-progress]')) {
    el.hidden = false;
  }
  show(0, false);

  form.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    if (t.closest('[data-bk-next]')) {
      if (check(current)) show(Math.min(current + 1, chapters.length - 1), true);
    } else if (t.closest('[data-bk-back]')) {
      show(Math.max(current - 1, 0), true);
    }
  });

  // ---- Draft and prefill ---------------------------------------------------------------
  function saveDraft(): void {
    const draft: Record<string, string> = {};
    for (const name of DRAFT_FIELDS) {
      const v = value(name);
      if (v) draft[name] = v;
    }
    // Ticked boxes are kept as a list, so a reload ticks them again.
    for (const name of ['included', 'goal']) {
      const t = ticked(name);
      if (t.length) draft[name] = JSON.stringify(t);
    }
    try {
      if (Object.keys(draft).length) store()?.setItem(DRAFT_KEY, JSON.stringify(draft));
      else store()?.removeItem(DRAFT_KEY);
    } catch {
      /* storage blocked: the form still works */
    }
  }

  function put(name: string, v: string): void {
    let list: string[] = [];
    try {
      list = v.startsWith('[') ? (JSON.parse(v) as string[]) : [];
    } catch {
      /* not a list */
    }
    for (const input of inputsOf(name)) {
      if (input.type === 'radio') input.checked = input.value === v;
      else if (input.type === 'checkbox') input.checked = list.includes(input.value);
      else if (!input.value) input.value = v;
    }
    const area = form!.querySelector<HTMLTextAreaElement>(`textarea[name="${name}"]`);
    if (area && !area.value) area.value = v;
  }

  try {
    const raw = store()?.getItem(DRAFT_KEY);
    if (raw) {
      const draft = JSON.parse(raw) as Record<string, string>;
      for (const name of DRAFT_FIELDS) if (draft[name]) put(name, draft[name]);
    }
  } catch {
    /* a broken draft is ignored */
  }

  const params = new URLSearchParams(window.location.search);
  const topic = params.get('topic')?.trim().toLowerCase();
  if (topic && !value('kind')) {
    const match = form.querySelector<HTMLInputElement>(`[data-bk-topic*="${CSS.escape(topic)}"]`);
    if (match) {
      match.checked = true;
      // Arrived from a session tier ("/contact/?topic=family", 2026-12-06): who it is for is
      // already answered, so open on chapter II. Back still reaches chapter I.
      applyBranch();
      show(1, false);
    }
  }
  const about = params.get('about')?.trim().slice(0, 120);
  const story = form.querySelector<HTMLTextAreaElement>('[data-bk-story]');
  if (about && story && !story.value) story.value = `About ${about}: `;
  applyBranch();

  // ---- Sending ------------------------------------------------------------------------
  const compose = () => {
    const answers: BookingAnswers = {};
    for (const n of DRAFT_FIELDS) answers[n] = value(n);
    return composeBooking(answers);
  };

  /** Opens "That did not send." under the button, which turns into "Try again". */
  function setTrouble(why: Trouble | null): void {
    showTrouble(form!, why);
    if (sendButton && !sending) sendButton.textContent = why ? NOT_SENT.again : BOOK_SUBMIT;
  }

  /** The server's own objections to an answer, under that answer. False when it named none. */
  function showServerErrors(errors: Record<string, string> | undefined): boolean {
    const named = Object.entries(errors ?? {})
      .map(([name, text]) => [name === 'message' ? 'story' : name, text] as const)
      .filter(([name]) => CHAPTER_FIELDS.some((fields) => fields.includes(name)));
    if (!named.length) return false;
    const index = CHAPTER_FIELDS.findIndex((fields) => fields.includes(named[0][0]));
    if (index !== current) show(index, true);
    for (const [name, text] of named) setError(name, text);
    inputsOf(named[0][0])[0]?.focus();
    return true;
  }

  function showSent(): void {
    const heading = root!.querySelector<HTMLElement>('[data-bk-sent-heading]');
    const first = firstName(value('name'));
    if (heading && first) heading.textContent = `Thank you, ${first}.`;
    root!.classList.add('is-sent');
    sent?.scrollIntoView({ behavior: 'instant', block: 'start' });
    sent?.focus({ preventScroll: true });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;

    // Enter in a text box on an earlier chapter means Continue.
    if (current < chapters.length - 1) {
      if (check(current)) show(current + 1, true);
      return;
    }

    // Every chapter, first problem first: back to the chapter it is in.
    for (let i = 0; i < chapters.length; i++) {
      if (!problems(i).length) continue;
      if (i !== current) show(i, true);
      check(i, true);
      for (let j = i + 1; j < chapters.length; j++) check(j, false);
      return;
    }

    setTrouble(null);
    sending = true;
    form.setAttribute('aria-busy', 'true');
    if (sendButton) {
      sendButton.disabled = true;
      sendButton.textContent = 'Sending';
    }
    const { subject, message } = compose();
    let trouble: Trouble | null = null;
    let refused: Record<string, string> | undefined;
    try {
      // Stays true when the site answered; the fallback below only runs when it could not.
      let reached = true;
      const result: ContactResult = await sendContactSubmission(
        {
          name: value('name'),
          email: value('email'),
          subject,
          message,
          company: value('company'),
          renderedAt: Number(rendered?.value) || undefined,
        },
        // The site could not be reached. On a host with no Worker, Web3Forms takes it when a
        // key is set (contact-transport.ts); here it is a dropped connection.
        async () => {
          reached = false;
          if (!WEB3FORMS_KEY) return { ok: false };
          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              access_key: WEB3FORMS_KEY,
              subject,
              name: value('name'),
              email: value('email'),
              message,
            }),
          });
          return { ok: res.ok };
        },
      );
      if (result.ok) {
        const kind = value('kind');
        track('generate_lead', {
          form_name: 'contact',
          form_location: 'contact_page',
          lead_type: isKind(kind) ? kind : 'unknown',
        });
        try {
          store()?.removeItem(DRAFT_KEY);
        } catch {
          /* ignore */
        }
        showSent();
        return;
      }
      refused = result.errors;
      trouble = reached ? 'broke' : unreachable();
    } catch {
      trouble = unreachable();
    } finally {
      sending = false;
      form.setAttribute('aria-busy', 'false');
      if (sendButton) {
        sendButton.disabled = false;
        sendButton.textContent = BOOK_SUBMIT;
      }
    }
    if (showServerErrors(refused)) return;
    setTrouble(trouble);
    // A button switched off while it sends drops the focus; hand it back to "Try again".
    sendButton?.focus({ preventScroll: true });
  });
}

init();
document.addEventListener('astro:page-load', init);
