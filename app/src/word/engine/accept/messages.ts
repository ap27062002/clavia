import type { EngineLevel } from '../types';
import type { AcceptResult, ActMode } from './types';

export const ACCEPT_CODES = [
  'done',
  'nothing',
  'already',
  'wrong-row',
  'no-row',
  'no-text',
  'undo-first',
  'mismatch',
  'partial',
  'not-found',
  'ambiguous',
  'low-match',
  'no-author',
  'read-only',
  'no-api',
  'error',
] as const;
export type AcceptCode = (typeof ACCEPT_CODES)[number];

export const ACCEPT_LEVELS: Record<AcceptCode, EngineLevel> = {
  done: 'success',
  nothing: 'info',
  already: 'info',
  'wrong-row': 'info',
  'no-row': 'info',
  'no-text': 'info',
  'undo-first': 'warning',
  mismatch: 'warning',
  partial: 'error',
  'not-found': 'error',
  ambiguous: 'error',
  'low-match': 'error',
  'no-author': 'error',
  'read-only': 'error',
  'no-api': 'error',
  error: 'error',
};

export const UNDO_ACCEPT_CODES = [
  'restored',
  'restored-warn',
  'nothing',
  'no-record',
  'changed',
  'failed',
  'failed-author',
  'stuck',
  'read-only',
  'error',
] as const;
export type UndoAcceptCode = (typeof UNDO_ACCEPT_CODES)[number];

export const UNDO_ACCEPT_LEVELS: Record<UndoAcceptCode, EngineLevel> = {
  restored: 'success',
  'restored-warn': 'warning',
  nothing: 'info',
  'no-record': 'warning',
  changed: 'warning',
  failed: 'error',
  'failed-author': 'error',
  stuck: 'error',
  'read-only': 'error',
  error: 'error',
};

export interface AcceptDetails extends AcceptResult {
  mode: ActMode | '';
}

export function isAcceptCode(code: string): code is AcceptCode {
  return (ACCEPT_CODES as readonly string[]).includes(code);
}

export function isUndoAcceptCode(code: string): code is UndoAcceptCode {
  return (UNDO_ACCEPT_CODES as readonly string[]).includes(code);
}

export function acceptLevel(code: string): EngineLevel {
  return isAcceptCode(code) ? ACCEPT_LEVELS[code] : 'error';
}

export function undoAcceptLevel(code: string): EngineLevel {
  return isUndoAcceptCode(code) ? UNDO_ACCEPT_LEVELS[code] : 'error';
}
