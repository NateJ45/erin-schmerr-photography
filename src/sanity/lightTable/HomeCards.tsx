// Safe to edit by hand
// =============================================================================
// Home's own cards (docs/agent/studio-design.md, "Home")
// =============================================================================
// Photographs first, then people waiting. Placed by home.cards in studioInterface.config.ts:
//
//   Stories     the pair worked on last, large, then every cover as a contact sheet
//   Waiting     new booking requests, from the Messages tool. The only rose on Home
//   MiniDates   the home page's three tiles as they stand
//
// StillNeeded.tsx and MiniList.tsx beside this file are two more of them.
//
// Home draws its columns as one list on a phone, so each card carries its place there (`order`).
// A failed read is one calm line, never an error.
// =============================================================================
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { useClient, useWorkspace, type SanityClient } from 'sanity';
import {
  coverLine,
  inSiteOrder,
  latestPair,
  MINI_DATES,
  miniBlock,
  miniStatus,
  STORY_COVERS,
  type Cover,
  type MiniBlock,
} from '../../lib/studio-covers';
import { timeAgo, type StudioTarget } from '../../lib/studio-kit';
import { unanswered } from '../../lib/requests-waiting';
import type { MessageListItem } from '../../lib/studio-messages';
import { useStudioLink } from '../kit/shared';
import { useQueue } from '../interface/home/useQueue';
import { StatusPill } from '../interface/ui/status';
import { studioApi, WORKFLOW_API_VERSION } from '../workflow/studioApi';
import { readCovers } from './CoverGrid';
import { Empty } from './Empty';
import { Photo } from './Photo';

/** Two rows of the contact sheet on a wide screen, the last frame being "New story". */
const SHEET = 11;
const STORIES: StudioTarget = { pane: 'portfolio;story' };

function Go({
  to,
  className,
  label,
  children,
}: {
  to: StudioTarget;
  className: string;
  label?: string;
  children: ReactNode;
}) {
  const link = useStudioLink()(to);
  return (
    <a href={link.href} onClick={link.onClick} className={className} aria-label={label}>
      {children}
    </a>
  );
}

const place = (order: number): CSSProperties => ({ order });
const useHas = (tool: string) => useWorkspace().tools.some((t) => t.name === tool);

// -----------------------------------------------------------------------------
// The pair and the contact sheet
// -----------------------------------------------------------------------------

const readStories = readCovers(STORY_COVERS);
const story = (c: Cover): StudioTarget => ({ doc: c.id, type: 'story' });

export function Stories() {
  return useHas('structure') ? <StoriesRead /> : null;
}

function StoriesRead() {
  const state = useQueue<Cover[]>(readStories);
  if (state.kind === 'failed') {
    return (
      <p className="ahm-calm" style={place(-5)}>
        The stories could not load just now. They are all still there.
      </p>
    );
  }
  const covers = state.kind === 'ok' ? state.data : null;
  const pair = covers ? latestPair(covers) : [];
  const sheet = covers ? inSiteOrder(covers) : [];
  return (
    <>
      <section className="lt-pair-card" style={place(-5)} aria-label="Stories you worked on last">
        {covers?.length === 0 ? (
          <Empty
            line="No stories yet"
            pen="the first one"
            action={
              <Go to={{ create: 'story' }} className="ahm-btn ahm-btn--solid">
                Add your first story
              </Go>
            }
          />
        ) : (
          <>
            <h2 className="lt-head">
              On the table
              <span className="lt-pen" aria-hidden>
                lately
              </span>
            </h2>
            <div className="lt-pair">
              {covers
                ? pair.map((c) => (
                    <Go key={c.id} to={story(c)} className="lt-cover lt-cover--large">
                      <Photo image={c.image} width={460} eager />
                      <span className="lt-cap">
                        <span className="lt-cap__title">{c.title}</span>
                        <span className="lt-cap__line">
                          <StatusPill state={c.state} />
                          {c.updatedAt ? `Changed ${timeAgo(c.updatedAt, Date.now())}` : ''}
                        </span>
                      </span>
                    </Go>
                  ))
                : [0, 1].map((n) => (
                    <span key={n} className="lt-cover lt-cover--large" aria-hidden>
                      <Photo image={null} width={460} />
                      <span className="lt-cap lt-cap--wait" />
                    </span>
                  ))}
            </div>
          </>
        )}
      </section>
      {sheet.length ? (
        <section className="lt-sheet-card" style={place(-3)} aria-label="Every story">
          <header className="lt-head lt-head--row">
            <h2 className="lt-head__words">Stories, in the website&apos;s order</h2>
            <Go to={STORIES} className="ahm-link">
              {sheet.length > 1 ? `All ${sheet.length} stories` : 'Open Stories'}
            </Go>
          </header>
          <ul className="lt-sheet">
            {sheet.slice(0, SHEET).map((c) => (
              <li key={c.id}>
                <Go to={story(c)} className="lt-cover">
                  <Photo image={c.image} width={150} />
                  <span className="lt-cap">
                    <span className="lt-cap__title">{c.title}</span>
                    <span className="lt-cap__line">{coverLine({ ...c, year: '' })}</span>
                  </span>
                  {c.state === 'live' ? null : (
                    <span className="lt-cap__state">
                      <StatusPill state={c.state} />
                    </span>
                  )}
                </Go>
              </li>
            ))}
            <li>
              <Go to={{ create: 'story' }} className="lt-cover lt-cover--new">
                <span className="lt-photo" style={{ aspectRatio: '4 / 5' }} aria-hidden>
                  +
                </span>
                <span className="lt-cap">
                  <span className="lt-cap__title">New story</span>
                </span>
              </Go>
            </li>
          </ul>
        </section>
      ) : null}
    </>
  );
}

// -----------------------------------------------------------------------------
// Waiting for you
// -----------------------------------------------------------------------------

type Inbox = MessageListItem[] | null | 'off';

export function Waiting() {
  return useHas('messages') ? <WaitingRead /> : null;
}

function WaitingRead() {
  const client = useClient({ apiVersion: WORKFLOW_API_VERSION });
  const [inbox, setInbox] = useState<Inbox>(null);
  useEffect(() => {
    let live = true;
    void studioApi<{ messages?: MessageListItem[] }>(client, '/api/studio/messages/').then((r) => {
      if (!live) return;
      setInbox(r.body.ok ? unanswered(r.body.messages ?? []) : 'off');
    });
    return () => {
      live = false;
    };
  }, [client]);
  // Still reading, or the inbox is not set up: say nothing rather than guess.
  if (inbox === null || inbox === 'off') return null;
  if (!inbox.length) {
    return (
      <p className="lt-quiet" style={place(-4)}>
        No one is waiting.
      </p>
    );
  }
  // How many, who has waited longest, and the way there. "Needs you" below lists the ones an
  // email went out for; until the email is set up, this card is where a request shows on Home.
  const oldest = inbox.reduce((a, m) => (m.receivedAt < a.receivedAt ? m : a));
  return (
    <section className="asu-card lt-waiting" style={place(-4)} aria-label="Waiting for you">
      <h2 className="lt-head__words">
        Waiting for you <span className="lt-rose">{inbox.length}</span>
      </h2>
      <p className="lt-waiting__line">
        {inbox.length === 1
          ? `${oldest.from || 'Someone'} wrote ${timeAgo(oldest.receivedAt, Date.now())}.`
          : `${oldest.from || 'Someone'} has waited longest: ${timeAgo(oldest.receivedAt, Date.now())}.`}
      </p>
      <Go to={{ tool: 'messages' }} className="ahm-btn ahm-btn--solid">
        Answer {inbox.length === 1 ? 'them' : 'requests'}
      </Go>
    </section>
  );
}

// -----------------------------------------------------------------------------
// Mini dates
// -----------------------------------------------------------------------------

const readMinis = (client: SanityClient) =>
  client.fetch<MiniBlock[]>(MINI_DATES, {}, { perspective: 'raw' }).then((docs) => miniBlock(docs));

export function MiniDates() {
  return useHas('structure') ? <MiniDatesRead /> : null;
}

function MiniDatesRead() {
  const state = useQueue<MiniBlock | null>(readMinis);
  const block = state.kind === 'ok' ? state.data : null;
  // The home page has no mini sessions block, so there is nothing to look after.
  if (!block) return null;
  const tiles = block.tiles ?? [];
  const to: StudioTarget = { doc: 'homePage', field: `pageBuilder[_key=="${block.key}"].tiles` };
  return (
    <section className="asu-card lt-minis" style={place(-2)} aria-label="Mini dates">
      <header className="lt-head lt-head--row">
        <h2 className="lt-head__words">Mini dates</h2>
        <Go to={to} className="ahm-link">
          Change these
        </Go>
      </header>
      {tiles.length ? (
        <ul className="lt-list">
          {tiles.map((t) => (
            <li key={t._key}>
              <span className="lt-minis__photo">
                <Photo image={t.image} width={56} />
              </span>
              <span className="lt-list__words">
                <strong>{t.title || 'No name yet'}</strong>
                <span>{t.when || 'No date typed yet'}</span>
              </span>
              <span className="lt-state" data-state={t.bookingStatus ?? 'list'}>
                {miniStatus(t.bookingStatus)}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="ahm-calm">No dates on the home page right now.</p>
      )}
    </section>
  );
}
