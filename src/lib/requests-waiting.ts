// Safe to edit by hand
// Which booking requests still wait for an answer: Home's "Waiting for you"
// (src/sanity/lightTable/HomeCards.tsx).
import type { MessageListItem } from './studio-messages.ts';

/**
 * Nobody has answered these yet. "New" also went out by email. "Needs a person" is how a request
 * starts when no email could go, which is every request until the email is set up (OPERATIONS.md,
 * "Email"), and what she may mark one herself. Counting only "New" left Home saying that no one
 * was waiting while a request sat in the list.
 */
export const unanswered = <T extends Pick<MessageListItem, 'status'>>(messages: T[]): T[] =>
  messages.filter((m) => m.status === 'new' || m.status === 'needs-person');
