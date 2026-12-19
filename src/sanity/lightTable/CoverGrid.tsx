// Safe to edit by hand
// =============================================================================
// Stories and Magazines as covers (docs/agent/studio-design.md, "Collections")
// =============================================================================
// The "Covers" half of the Covers / List switch over a shared table. The table hands it the rows
// on screen (tabs, search and sort already applied); this draws each as a photograph at 4:5 with
// its title and one line. Ticks and bulk actions stay in List. The larger pictures, her focal
// point and the photo counts are read here, because a table row only carries a small square.
// =============================================================================
import type { CollectionViewProps } from '../../lib/studio-collections';
import { coverLine, coversFrom, type Cover, type CoverDoc } from '../../lib/studio-covers';
import type { SanityClient } from 'sanity';
import { useQueue } from '../interface/home/useQueue';
import { StatusPill } from '../interface/ui/status';
import { Photo } from './Photo';

export const readCovers = (query: string) => (client: SanityClient) =>
  client.fetch<CoverDoc[]>(query, {}, { perspective: 'raw' }).then((d) => coversFrom(d));

export function makeCoverGrid(query: string) {
  const read = readCovers(query);
  return function CoverGrid({ rows, renderLink }: CollectionViewProps) {
    const covers = useQueue<Cover[]>(read);
    const byId = new Map((covers.kind === 'ok' ? covers.data : []).map((c) => [c.id, c]));
    return (
      <ul className="lt-grid">
        {rows.map((row) => {
          const c = byId.get(row.id);
          return (
            <li key={row.id}>
              {renderLink(
                row,
                <>
                  <Photo image={c?.image} width={320} />
                  <span className="lt-cap">
                    <span className="lt-cap__title">{row.title}</span>
                    <span className="lt-cap__line">{(c && coverLine(c)) || row.dateText}</span>
                  </span>
                  {row.state === 'live' ? null : (
                    <span className="lt-cap__state">
                      <StatusPill state={row.state} />
                    </span>
                  )}
                </>,
                'lt-cover',
              )}
            </li>
          );
        })}
      </ul>
    );
  };
}
