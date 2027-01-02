// Safe to edit by hand
// =============================================================================
// Home's "Still needed from you" (docs/agent/studio-design.md, "Home")
// =============================================================================
// Everything the website is waiting for from Erin, by page, each row opening the exact field.
// The list itself is src/lib/still-needed.ts, which the Checkup and the Live preview also read;
// this only draws it. It works itself out from what is PUBLISHED, so a row goes a few seconds
// after she publishes the thing, and there is nothing to tick.
//
// One page is open at a time (native <details name>), so sixteen rows stay one short card.
// =============================================================================
import type { SanityClient } from 'sanity';
import { useWorkspace } from 'sanity';
import {
  allNeeds,
  NEEDS_QUERY,
  publishedOnly,
  type Need,
  type NeedDoc,
} from '../../lib/still-needed';
import { useStudioLink } from '../kit/shared';
import { useQueue } from '../interface/home/useQueue';

const readNeeds = (client: SanityClient) =>
  client
    .fetch<NeedDoc[]>(NEEDS_QUERY, {}, { perspective: 'published' })
    .then((docs) => allNeeds(publishedOnly(docs)));

export function StillNeeded() {
  const structure = useWorkspace().tools.some((t) => t.name === 'structure');
  return structure ? <StillNeededRead /> : null;
}

function StillNeededRead() {
  const state = useQueue<Need[]>(readNeeds);
  const link = useStudioLink();
  if (state.kind === 'loading') return null;
  if (state.kind === 'failed') {
    return (
      <p className="ahm-calm" style={{ order: -4 }}>
        The list of what is still needed could not load just now.
      </p>
    );
  }
  const left = state.data.filter((n) => !n.done);
  if (!left.length) {
    return (
      <p className="lt-quiet" style={{ order: -4 }}>
        Everything the website needed from you is in.
      </p>
    );
  }
  const pages = [...new Set(left.map((n) => n.page))];
  const inSoFar = state.data.length - left.length;
  return (
    <section className="asu-card lt-needed" style={{ order: -4 }} aria-labelledby="lt-needed">
      <header className="lt-head lt-head--row">
        <h2 className="lt-head__words" id="lt-needed">
          Still needed from you
        </h2>
        <span className="lt-needed__count">
          {inSoFar} of {state.data.length} in
        </span>
      </header>
      <p className="lt-needed__line">
        Only you can supply these. Until one is in, the website leaves its words out and shows a
        stock picture in place of a missing photo.
      </p>
      {pages.map((page, i) => {
        const rows = left.filter((n) => n.page === page);
        return (
          <details key={page} name="lt-needed" open={i === 0} className="lt-needed__page">
            <summary>
              <span>{page}</span>
              <span className="lt-needed__left">{rows.length} left</span>
            </summary>
            <ul className="lt-list">
              {rows.map((n) => {
                const to = link(n.target);
                return (
                  <li key={n.id}>
                    <a href={to.href} onClick={to.onClick} className="lt-needed__row">
                      <span className="lt-list__words">
                        <strong>{n.title}</strong>
                        <span>{n.why}</span>
                      </span>
                      <span className="lt-needed__go">
                        {n.of > 1 ? `${n.have} of ${n.of}` : 'Add'}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </details>
        );
      })}
    </section>
  );
}
