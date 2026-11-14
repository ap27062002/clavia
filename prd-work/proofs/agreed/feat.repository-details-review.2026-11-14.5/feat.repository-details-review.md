---
id: proof-review.feat.repository-details.round-2
kind: proof-review
slice: feat.repository-details
reviewed_by: proof-reviewer-repository-details-counterparty-01
round: 2
status: done
---

# Proof review: feat.repository-details, round 2

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 5 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-details-counterparty-typed-new-name-trimmed | a build that writes the raw, untrimmed "   " onto "Orbit SOW"'s own counterparty field (trimming lives only inside legal-counterparty-name.add, not on the document field), overwriting whatever was there | setup now seeds "Orbit SOW"'s counterparty at the start as the named value "Alpen Bank AG"; expected and fail-if both pin the end value to that same exact name, so a build that overwrites it with "   " (or blanks it) fails that check immediately, rather than only coincidentally matching an unstated "unchanged" | no — the pinned "stays exactly 'Alpen Bank AG'" / fail-if check catches it | pass |
| proof.repository-details-counterparty-typed-new-name-trimmed | re-check of pr1.01 (round 1): a build that routes a typed, no-match name through legal-counterparty-name.add.r.a-new-name-is-stored-as-saved instead of a-typed-name-is-new-unless-exactly-stored, relying on the row's `proves` cell to call that correct | `proves` no longer names `legal-counterparty-name.add.r.a-new-name-is-stored-as-saved`; it now lists only `a-typed-name-is-new-unless-exactly-stored`, `spaces-around-a-name` and `every-saved-name-goes-to-the-name-list`, each of which does apply to Raj's typed-in-the-Repository scenario | n/a — the mis-cited rule is gone; the row's remaining `proves` ids all genuinely govern this scenario | pass |
| proof.repository-details-counterparty-drafts-name-joins-only-on-submit | a build that adds the name to legal_counterparty_name the moment a chat draft is given a counterparty (not on submit), de-duplicating on the exact string so the final read still shows "exactly one row" after Ben's submit | Priya's draft is given the counterparty and is read *before* Ben submits ("while Priya's draft stays unsubmitted, a run-time read ... finds no row for 'Northwind Traders'") | no — the pre-submit read already requires zero rows, so the premature-add bug fails there; unaffected by the other row's fix | pass |

## 3. Findings
None. Both round-1 findings (pr1.01, pr1.02) are fixed: `proves` now names only rules that genuinely govern the row's own scenario, and "Orbit SOW"'s counterparty has a concrete, named start value that the end state is pinned against. No new or brother faults found on re-check.
