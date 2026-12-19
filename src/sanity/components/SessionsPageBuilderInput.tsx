// scaffold-file: sessions
// Safe to edit by hand
// =============================================================================
// SessionsPageBuilderInput - the Sessions page offers its own blocks only
// =============================================================================
// Custom pages (`page`) share one sections list, so the Sessions page would
// otherwise offer every starter block in "+ Add item". This wraps the kit's
// PageBuilderInput: on the page whose address is `sessions` it narrows the
// list (and the insert menu's groups) to the Sessions blocks from
// sessionSections.ts, plus any type the page already holds, so a block typed
// before the change is never shown as unknown. Every other page is untouched.
//
// It only hides blocks from the menu: the schema still accepts every type, so
// no data can go invalid and "Remove field" never appears (rule 1).
// =============================================================================

import type { ArrayOfObjectsInputProps } from 'sanity';
import { useFormValue } from 'sanity';
import { narrowedChoices } from '../../lib/section-choices';
import { PageBuilderInput } from './PageBuilderInput';
import { SESSION_SECTION_TYPES } from '../schemaTypes/sessionSections';

/** The page address whose sections list is narrowed to the Sessions blocks. */
export const SESSIONS_SLUG = 'sessions';

export function SessionsPageBuilderInput(props: ArrayOfObjectsInputProps) {
  const slug = useFormValue(['slug', 'current']);
  if (slug !== SESSIONS_SLUG) return <PageBuilderInput {...props} />;

  const present = ((props.value ?? []) as { _type?: string }[])
    .map((item) => item?._type)
    .filter((t): t is string => typeof t === 'string');
  const narrowed = narrowedChoices(props.schemaType, SESSION_SECTION_TYPES, present);
  return <PageBuilderInput {...props} schemaType={narrowed} />;
}
