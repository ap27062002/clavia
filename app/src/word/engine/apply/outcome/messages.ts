import type { EngineLevel } from '../../types';

export const APPLY_CODES = [
  'done',
  'done-untracked',
  'comment-only',
  'accepted-only',
  'no-change',
  'no-original',
  'no-proposal',
  'not-found',
  'ambiguous',
  'low-match',
  'too-large',
  'old-word',
  'unmatched-part',
  'mismatch',
  'partial',
  'read-only',
  'save-problem',
  'error',
  'no-row',
  'already-elsewhere',
  'unconfirmed',
  'track-unknown',
] as const;

export type ApplyCode = (typeof APPLY_CODES)[number];

// [C-04] the banner colour comes from the code, so it can never contradict the sentence
export const CODE_LEVEL: Record<ApplyCode, EngineLevel> = {
  done: 'success',
  'done-untracked': 'success',
  'comment-only': 'success',
  'accepted-only': 'success',
  'no-change': 'info',
  'no-row': 'info',
  'no-original': 'info',
  'no-proposal': 'info',
  mismatch: 'warning',
  'not-found': 'error',
  ambiguous: 'error',
  'low-match': 'error',
  'too-large': 'error',
  'old-word': 'error',
  'unmatched-part': 'error',
  'already-elsewhere': 'error',
  partial: 'error',
  'read-only': 'error',
  'save-problem': 'error',
  error: 'error',
  unconfirmed: 'error',
  'track-unknown': 'error',
};
