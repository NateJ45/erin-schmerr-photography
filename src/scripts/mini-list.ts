// Safe to edit by hand
// "Tell me when the next dates are out" (src/components/funnel/MiniList.astro). The behavior is
// capture.ts, shared with the sitting guide's form; a failure opens "That did not send."
import { NOT_SENT } from '@/data/funnel';
import { wireCapture } from '@/scripts/capture';
import { showTrouble } from '@/scripts/did-not-send';

function init(): void {
  document.querySelectorAll<HTMLElement>('[data-mini-list]').forEach((root) => {
    const form = root.querySelector<HTMLFormElement>('[data-gc-form]');
    if (!form) return;
    wireCapture(root, {
      formName: 'mini_list',
      onTrouble: (why) => showTrouble(form, why),
      again: NOT_SENT.again,
    });
  });
}

init();
document.addEventListener('astro:page-load', init);
