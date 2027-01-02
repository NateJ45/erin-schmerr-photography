// Safe to edit by hand
// =============================================================================
// Home's "People waiting for mini dates" (docs/agent/studio-design.md, "Home")
// =============================================================================
// Everybody who pressed "Put me on the list" in the home page's Mini sessions band
// (src/components/funnel/MiniList.astro). Three things to do here, in the order she needs them:
//
//   Copy the addresses       for the Bcc line of one email, which she writes and sends herself
//   I have written to them   takes those people off the list, as the website promised each of them
//   Remove, beside a name    for one person who asks to come off
//
// Nobody waiting, no database, or no right to see it: the card is not there. It is not rose: rose
// on Home means somebody who wants to book.
// =============================================================================
import { useEffect, useId, useState } from 'react';
import { useClient, useWorkspace } from 'sanity';
import type { MiniListPerson } from '../../lib/mini-list';
import { timeAgo } from '../../lib/studio-kit';
import { studioApi, WORKFLOW_API_VERSION } from '../workflow/studioApi';

const PATH = '/api/studio/mini-list/';

export function MiniList() {
  return useWorkspace().tools.some((t) => t.name === 'messages') ? <MiniListRead /> : null;
}

function MiniListRead() {
  const client = useClient({ apiVersion: WORKFLOW_API_VERSION });
  const [people, setPeople] = useState<MiniListPerson[]>([]);
  useEffect(() => {
    let live = true;
    void studioApi<{ people?: MiniListPerson[] }>(client, PATH).then((r) => {
      if (live && r.body.ok) setPeople(r.body.people ?? []);
    });
    return () => {
      live = false;
    };
  }, [client]);

  /** Take people off. Answers with what went wrong, or nothing once the list is the new one. */
  const takeOff = async (body: { told: number } | { remove: number }) => {
    const r = await studioApi<{ people?: MiniListPerson[] }>(client, PATH, {
      method: 'POST',
      body,
    });
    if (!r.body.ok) return r.body.error ?? 'That did not work. Try again in a minute.';
    setPeople(r.body.people ?? []);
    return null;
  };
  return people.length ? <MiniListCard people={people} takeOff={takeOff} /> : null;
}

const howMany = (n: number) => (n === 1 ? '1 person' : `${n} people`);

export function MiniListCard({
  people,
  takeOff,
  now = Date.now(),
}: {
  people: MiniListPerson[];
  takeOff: (body: { told: number } | { remove: number }) => Promise<string | null>;
  now?: number;
}) {
  const [step, setStep] = useState<'rest' | 'copied' | 'by-hand' | 'sure'>('rest');
  const [busy, setBusy] = useState(false);
  const [trouble, setTrouble] = useState<string | null>(null);
  const title = useId();
  const addresses = people.map((p) => p.email).join(', ');

  const copy = async () => {
    setTrouble(null);
    try {
      await navigator.clipboard.writeText(addresses);
      setStep('copied');
    } catch {
      // Some browsers refuse: show the addresses to copy by hand.
      setStep('by-hand');
    }
  };
  const go = async (body: { told: number } | { remove: number }) => {
    setBusy(true);
    setTrouble(await takeOff(body));
    setBusy(false);
    setStep('rest');
  };

  return (
    <section className="asu-card lt-minilist" style={{ order: -2 }} aria-labelledby={title}>
      <header className="lt-head lt-head--row">
        <h2 className="lt-head__words" id={title}>
          People waiting for mini dates
        </h2>
        <span className="lt-needed__count">{people.length}</span>
      </header>
      <p className="lt-minilist__line">
        {people.length === 1 ? 'One person asked' : `${howMany(people.length)} asked`} to hear when
        the next dates are out. The website promised one email from you.
      </p>

      {step === 'sure' ? (
        <div className="lt-minilist__sure">
          <p>
            <strong>Take {howMany(people.length)} off the list?</strong> Do this once your email has
            gone. {people.length === 1 ? 'The address is' : 'Their addresses are'} deleted from
            here.
          </p>
          <div className="lt-minilist__acts">
            <button
              type="button"
              className="ahm-btn ahm-btn--solid"
              disabled={busy}
              onClick={() => void go({ told: people[people.length - 1].id })}
            >
              Yes, take them off
            </button>
            <button type="button" className="ahm-btn" onClick={() => setStep('rest')}>
              Not yet
            </button>
          </div>
        </div>
      ) : (
        <div className="lt-minilist__acts">
          <button type="button" className="ahm-btn ahm-btn--solid" onClick={() => void copy()}>
            Copy the addresses
          </button>
          <button
            type="button"
            className="ahm-btn"
            onClick={() => {
              setTrouble(null);
              setStep('sure');
            }}
          >
            I have written to them
          </button>
        </div>
      )}

      <div role="status" className="lt-minilist__said">
        {step === 'copied' &&
          'Copied. Start a new email and paste them into Bcc, so nobody sees the others.'}
        {step === 'by-hand' && 'Your browser would not copy them. Select these and copy them:'}
        {trouble}
      </div>
      {step === 'by-hand' && (
        <textarea
          className="lt-minilist__hand"
          aria-label="The addresses"
          readOnly
          rows={3}
          value={addresses}
          onFocus={(e) => e.currentTarget.select()}
        />
      )}

      <details className="lt-minilist__who">
        <summary>See who is on it</summary>
        <ul className="lt-list">
          {people.map((p) => (
            <li key={p.id}>
              <span className="lt-list__words">
                <strong>{p.name || p.email}</strong>
                <span>
                  {p.name ? `${p.email}, ` : ''}
                  {timeAgo(p.joined_at, now)}
                </span>
              </span>
              <button
                type="button"
                className="ahm-link lt-minilist__remove"
                disabled={busy}
                aria-label={`Remove ${p.name || p.email}`}
                onClick={() => void go({ remove: p.id })}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
