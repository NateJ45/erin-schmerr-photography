// Safe to edit by hand
// =============================================================================
// capture.ts - the small forms that ask for an email and little else
// =============================================================================
// GuideCapture.astro ("Send me the guide") and MiniList.astro ("Put me on the list") share one
// behavior: check the address, post JSON to the form's own `action`, and turn the form into its
// answer in place. Without JavaScript the form posts itself to the same address.
// =============================================================================
import { track } from '@/lib/track';
import { unreachable, type Trouble } from '@/scripts/did-not-send';

export interface Capture {
  /** `form_name` of the generate_lead event. */
  formName: string;
  /** It went. Fill in what the answer needs before it shows. */
  onDone?: (body: Record<string, unknown>) => void;
  /** It did not go, and why; `null` puts the message away again. */
  onTrouble: (why: Trouble | null) => void;
  /** The button's words after a failure; without it the button keeps its own. */
  again?: string;
}

const looksLikeEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export function wireCapture(root: HTMLElement, options: Capture): void {
  if (root.dataset.gcReady) return;
  root.dataset.gcReady = '1';
  const form = root.querySelector<HTMLFormElement>('[data-gc-form]');
  const done = root.querySelector<HTMLElement>('[data-gc-done]');
  const error = root.querySelector<HTMLElement>('[data-gc-error]');
  const send = root.querySelector<HTMLButtonElement>('[data-gc-send]');
  if (!form || !done) return;

  form.noValidate = true;
  const rendered = form.querySelector<HTMLInputElement>('[data-gc-rendered]');
  if (rendered) rendered.value = String(Date.now());
  const emailInput = form.querySelector<HTMLInputElement>('input[name="email"]');
  const label = send?.textContent ?? '';

  /** A problem with the address itself, under the box; `null` clears everything. */
  const say = (message: string | null) => {
    options.onTrouble(null);
    if (send && !sending) send.textContent = label;
    if (error) {
      error.textContent = message ?? '';
      error.hidden = !message;
    }
    if (message) emailInput?.setAttribute('aria-invalid', 'true');
    else emailInput?.removeAttribute('aria-invalid');
  };

  let sending = false;
  emailInput?.addEventListener('input', () => say(null));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    const email = emailInput?.value.trim() ?? '';
    if (!looksLikeEmail(email)) {
      say(email ? 'That email address does not look right.' : 'Please give me your email.');
      emailInput?.focus();
      return;
    }
    say(null);
    sending = true;
    form.setAttribute('aria-busy', 'true');
    if (send) {
      send.disabled = true;
      send.textContent = 'Sending';
    }

    let trouble: Trouble = 'broke';
    let refused: string | undefined;
    try {
      const res = await fetch(form.getAttribute('action') ?? '', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const body = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        errors?: Record<string, string>;
      };
      if (res.ok && body.ok) {
        track('generate_lead', {
          form_name: options.formName,
          form_location: root.dataset.location ?? 'unknown',
        });
        options.onDone?.(body);
        form.hidden = true;
        done.hidden = false;
        done.focus();
        return;
      }
      refused = body.errors?.email;
    } catch {
      trouble = unreachable();
    } finally {
      sending = false;
      form.setAttribute('aria-busy', 'false');
      if (send) {
        send.disabled = false;
        send.textContent = label;
      }
    }

    if (refused) {
      say(refused);
      emailInput?.focus();
      return;
    }
    options.onTrouble(trouble);
    if (options.again && send) send.textContent = options.again;
    // A button switched off while it sends drops the focus; hand it back for another try.
    send?.focus({ preventScroll: true });
  });
}
