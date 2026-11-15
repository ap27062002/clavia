import type { ApplyResult } from '../types';
import type { ApplyCode } from './messages';

const READ_ONLY_RE = /AccessDenied|read.?only|EditModeRequired|not editable|NotAllowed/i;

function doneCode(result: ApplyResult): ApplyCode {
  return result.tracked === false ? 'done-untracked' : 'done';
}

function skippedCode(why: string): ApplyCode {
  if (/no original clause text/.test(why)) return 'no-original';
  if (/no updated clause text/.test(why)) return 'no-proposal';
  return 'no-change';
}

function preflightCode(why: string): ApplyCode {
  if (/appears \d+ times|two nearby places/.test(why)) return 'ambiguous';
  if (/^Only \d+%|scattered/.test(why)) return 'low-match';
  if (/too large/.test(why)) return 'too-large';
  if (/cannot read around/.test(why)) return 'old-word';
  if (/could not be matched to Word/.test(why)) return 'unmatched-part';
  return 'not-found';
}

/** Which sentence a result shows: an explicit code first, then the status refined by the reason. */
export function codeFor(result: ApplyResult): ApplyCode {
  if (result.code) return result.code;
  const status = result.status;
  const why = result.reason ?? '';
  // [C-04] an AccessDenied from the read-back means the edit already landed: never "read-only"
  if (!result.afterWrite && READ_ONLY_RE.test(why)) return 'read-only';
  if (/no clause row/.test(why)) return 'no-row'; // [C-01]
  if (/already applied to paragraph/.test(why)) return 'already-elsewhere'; // [C-07]
  if (/could not confirm what was written/.test(why)) return 'unconfirmed'; // [C-10]
  // 'accepted-only' is no longer written: an apply accepts none of the other side's changes (LB-889)
  if (status === 'verified' || status === 'applied') return doneCode(result);
  if (status === 'verification-failed') return 'mismatch';
  if (status === 'unsafe') return 'partial';
  if (status === 'skipped') return skippedCode(why);
  if (status === 'preflight-failed') return preflightCode(why);
  if (/timeout|network|Couldn.?t save|GeneralException|ServiceUnavailable/i.test(why)) {
    return 'save-problem';
  }
  return 'error';
}
