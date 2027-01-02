// Safe to edit by hand
// The sitting guide's email capture (src/components/funnel/GuideCapture.astro). The behavior is
// capture.ts, shared with the mini session list. Two things are its own:
//   - "A copy is on its way" shows only when the route says an email really went out;
//   - when the request cannot go at all, the guide is offered anyway: it is a page anyone may read.
import { wireCapture } from '@/scripts/capture';

function init(): void {
  document.querySelectorAll<HTMLElement>('[data-guide-capture]').forEach((root) => {
    const emailed = root.querySelector<HTMLElement>('[data-gc-emailed]');
    const failed = root.querySelector<HTMLElement>('[data-gc-failed]');
    wireCapture(root, {
      formName: 'sitting_guide',
      onDone: (body) => {
        if (emailed) emailed.hidden = !body.emailed;
      },
      onTrouble: (why) => {
        if (failed) failed.hidden = !why;
      },
    });
  });
}

init();
document.addEventListener('astro:page-load', init);
