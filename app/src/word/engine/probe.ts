// The zero-width character every engine types to learn the author name Word stamps on THIS
// reader's changes, and the test that tells our own probe from a change that was already there.

export const PROBE_CHAR = '​';

/** Zero-width text only: no real edit reads like this. */
export const PROBE_TEXT = /^[​﻿]+$/;

/**
 * Our probe insertion, and nothing else. A pending change of the counterparty's at the same place
 * is listed alongside it, so a probe read without this test can learn the OTHER party's name as
 * the reader's own -- and every engine then treats their redlines as ours.
 */
export function isProbeInsertion(change: { type?: unknown; text?: unknown } | undefined): boolean {
  if (!change) return false;
  return /^added$/i.test(String(change.type ?? '')) && PROBE_TEXT.test(String(change.text ?? ''));
}
