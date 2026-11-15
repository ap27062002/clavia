// LB-841, as QA met it after #650: "Termination for Cause and Cure Period" is 11.2, written over
// four paragraphs, and the analysis sent it as one insertion of the whole proposal.
import type { ReviewClauseRow } from '@/data/contracts';

export const INTRO = 'This Agreement or any Subscription covered by the applicable Supplemental Term(s) may be terminated by either Party as follows:';
export const POINT_A =
  'a) Either Party may terminate this Agreement, including any Subscriptions hereunder, where the other Party is in material breach of its obligations under this Agreement and has not cured such breach within thirty (30) days of receipt of written notice thereof specifying the breach;';
export const POINT_B =
  'b) Subscription: Either party may terminate any Subscription(s) where the other Party is in material breach of its obligations under the applicable Supplemental Terms for such Subscription(s) and has not cured such breach within thirty (30) days of receipt of written notice thereof specifying the breach, provided that where the breach is a failure to pay undisputed fees the cure period is five (5) days.';
export const CLOSING =
  'Unless otherwise provided herein, termination of any Subscription under the applicable Supplemental Terms will not, by itself, result in termination of this Agreement or any other Subscriptions.';
// as QA's run sent it: the number typed in, the points run together
export const PROPOSAL =
  '11.2 This Agreement or any Subscription covered by the applicable Supplemental Term(s) may be terminated by either Party as follows:a) Either Party may terminate this Agreement, including any Subscriptions hereunder, where the other Party is in material breach of its obligations under this Agreement and has not cured such breach within thirty (30) days of receipt of written notice thereof specifying the breach;b) Subscription: Either party may terminate any Subscription(s) where the other Party is in material breach of its obligations under the applicable Supplemental Terms for such Subscription(s) and has not cured such breach within thirty (30) days of receipt of written notice thereof specifying the breach, Unless otherwise provided herein, termination of any Subscription under the applicable Supplemental Terms will not, by itself, result in termination of this Agreement or any other Subscriptions.';

// Word draws "11.2" itself: it is not in the paragraph's text
export const PARAGRAPHS = [
  'Term and Termination',
  'This Agreement commences on the Effective Date and continues until terminated as set out below.',
  INTRO,
  POINT_A,
  POINT_B,
  CLOSING,
  'Confidentiality',
  '“Confidential Information” means any proprietary information disclosed at any time by one Party to the other Party, in writing, orally or by inspection.',
];
export const LISTS = ['11', '11.1', '11.2', '', '', '', '12', '12.1'];
export const DOC = PARAGRAPHS.join('\r');

export const row = (quote: string): ReviewClauseRow => ({
  id: 'r7',
  clause_key: 'c-rc-7',
  contract: 'c',
  n: 7,
  heading: 'Termination for Cause and Cure Period',
  text: '',
  original: '',
  status: 'walkaway',
  summary: 'The cure period for payment defaults is only five days.',
  reasoning: [{ text: 'A five-day cure period for payment defaults is below our 15-day floor.', quote }],
  segments: [{ kind: 'ins', text: PROPOSAL }],
  options: [{ key: 'starting', label: 'Starting Position', text: PROPOSAL }],
});

