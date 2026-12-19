// Safe to edit by hand
// Nothing here yet: two empty frames, the right one dropped a step, a line in Marcellus and a few
// words in the pen. The pen is decoration; the line says everything. `FramesArt` is the same
// drawing for the shared empty states (emptyArt in studioInterface.config.ts).
import type { ReactNode } from 'react';

export function FramesArt() {
  return (
    <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" aria-hidden>
      <path d="M5.500 6.500h17v25h-17zM25.500 14.500h17v25h-17z" />
    </svg>
  );
}

export function Empty({ line, pen, action }: { line: string; pen?: string; action?: ReactNode }) {
  return (
    <div className="lt-empty">
      <span className="lt-empty__frames" aria-hidden>
        <i />
        <i />
      </span>
      <p className="lt-empty__line">
        {line}
        {pen ? (
          <span className="lt-pen" aria-hidden>
            {pen}
          </span>
        ) : null}
      </p>
      {action}
    </div>
  );
}
