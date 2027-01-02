// Safe to edit by hand
// =============================================================================
// answers - the five facts only Erin knows (2027-01-01)
// =============================================================================
// Typed once on the Booking page in the Studio ("Your answers") and read wherever they belong:
// the booking page, the sitting guide and the Sessions page. Empty means the line is left out
// everywhere; src/lib/still-needed.ts lists what is missing. Fetched by getAnswers()
// (src/lib/queries.ts). Pure, unit tested with public-words.test.ts.
// =============================================================================
import { publicText } from './public-words.ts';

export interface Answers {
  /** A full sentence: "I reply within two days." */
  answerReply?: string | null;
  answerConsultation?: string | null;
  answerSittingLength?: string | null;
  answerHairMakeup?: string | null;
  answerViewing?: string | null;
}
export type AnswerKey = keyof Answers;

/** Her answer, or undefined while there is none (or it still reads as a stand-in). */
export const answerText = (a: Answers | null | undefined, key: AnswerKey): string | undefined =>
  publicText(a?.[key])?.trim();

/** The reply promise as it reads after "I'll write back": a sentence that ends like one. */
export function replyPromise(a: Answers | null | undefined): string | undefined {
  const said = answerText(a, 'answerReply');
  return said && (/[.!?]$/.test(said) ? said : `${said}.`);
}
