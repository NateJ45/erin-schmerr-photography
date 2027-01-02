// Safe to edit by hand
// Opens and closes "That did not send." (src/components/funnel/DidNotSend.astro), for every form
// on the site that can fail to go: the booking request and the mini session list.
import { NOT_SENT } from '@/data/funnel';

/** Why it did not go: no connection at all, one that dropped, or a fault at our end. */
export type Trouble = 'offline' | 'dropped' | 'broke';

/** Never reached the site: say whether the phone itself is offline or the line dropped. */
export const unreachable = (): Trouble => (navigator.onLine === false ? 'offline' : 'dropped');

/** Show the panel inside `root` with the right sentence, or put it away again with `null`. */
export function showTrouble(root: ParentNode, why: Trouble | null): void {
  const panel = root.querySelector<HTMLElement>('[data-dns]');
  const said = panel?.querySelector<HTMLElement>('[data-dns-said]');
  if (!panel || !said) return;
  const line = said.querySelector<HTMLElement>('[data-dns-line]');
  const ways = panel.querySelector<HTMLElement>('[data-dns-ways]');
  // Put away first: a second failure with the same words is then announced again.
  said.hidden = true;
  if (ways) ways.hidden = true;
  if (!why) return;
  if (line) line.textContent = NOT_SENT[why];
  said.hidden = false;
  if (ways) ways.hidden = false;
  // It opens under the button, which on a phone is often the last thing on the screen.
  panel.scrollIntoView({ behavior: 'instant', block: 'nearest' });
}
