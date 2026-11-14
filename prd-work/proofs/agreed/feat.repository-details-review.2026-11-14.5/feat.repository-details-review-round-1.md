---
id: proof-review.feat.repository-details.round-1
kind: proof-review
slice: feat.repository-details
reviewed_by: proof-reviewer-repository-details-counterparty-01
round: 1
status: done
---

# Proof review: feat.repository-details, round 1

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 5 |
| findings, blocking | 2 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-details-counterparty-typed-new-name-trimmed | (a) a build that stores typed names via legal-counterparty-name.add.r.a-new-name-is-stored-as-saved instead of legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored — would still make every stored check in this row true, because both rules land on "store the trimmed name as new" when no stored name matches at all, so the row cannot tell them apart; (b) a build whose Counterparty-save UI only disables Save/Enter when the typed text is literally `""`, so "   " (3 spaces) is treated as non-empty, Save fires, and set-counterparty writes the raw untrimmed "   " onto "Orbit SOW"'s own counterparty field (trimming is defined only inside legal-counterparty-name.add, not on the document field) | (a) setup "no stored name is like 'Birch Labs Ireland Ltd'" makes the typed-name rule's only live branch "store as new" — the same outcome a-new-name-is-stored-as-saved would also produce for this value, so the setup never forces a case where the two rules disagree; (b) setup never states what "Orbit SOW"'s counterparty was before Raj's only-spaces try, so "unchanged" has no concrete value to hold the check to | (a) yes — nothing in the row distinguishes "stored because it's genuinely new" from "stored because a-new-name-is-stored-as-saved fired", yet the row's `proves` cell claims the latter, which cannot be true: that rule's own text excludes "a Legal user's typing in the Repository's Counterparty field" — exactly this scenario; (b) yes — if "Orbit SOW" started with no counterparty (null/blank), a build that writes a literal "   " string there is a change from null to "   ", but the row gives the prover no baseline to detect this against, and if the prover takes "unchanged" loosely (same in-app appearance, i.e. blank-looking) the bug passes | fix |
| proof.repository-details-counterparty-drafts-name-joins-only-on-submit | a build that adds a name to legal_counterparty_name the moment a chat draft is given a counterparty (not on submit), but de-duplicates on the exact string, so by the time Ben submits "Northwind Traders" the name is already there and the later read still finds "exactly one row" | Priya's draft is given the counterparty and is checked *before* Ben ever submits ("while Priya's draft stays unsubmitted, a run-time read ... finds no row for 'Northwind Traders'") — this read happens strictly before Ben's submit, so the premature-add bug is caught at that point, not only at the end | no — the mid-sequence read of legal_counterparty_name (before Ben's submit) would already show a row and fail the row's own "fail if: Priya's unsubmitted draft alone adds the name" | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.repository-details-counterparty-typed-new-name-trimmed | missing-proof | the row's `proves` cell lists `legal-counterparty-name.add.r.a-new-name-is-stored-as-saved`, but that rule's own "When" clause explicitly excludes "a Legal user's typing in the Repository's Counterparty field" — which is exactly Raj's action here (screen.repository-details.counterparty-input, a Legal Junior typing and pressing Enter). The row's typed-name scenario is governed by `legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored` instead, so this row cannot actually demonstrate `a-new-name-is-stored-as-saved` — it demonstrates the opposite, excluded branch. (`a-new-name-is-stored-as-saved` is already correctly proved by `proof.repository-details-counterparty-drafts-name-joins-only-on-submit`, via Ben's Intake submit, which is a starter the rule does cover.) | drop `legal-counterparty-name.add.r.a-new-name-is-stored-as-saved` from this row's `proves` cell; it proves only `legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored`, `legal-counterparty-name.add.r.spaces-around-a-name` and `legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list` | yes |
| pr1.02 | proof.repository-details-counterparty-typed-new-name-trimmed | seeded-wrong | the setup never states "Orbit SOW"'s counterparty before the only-spaces try, so the expected "'Orbit SOW''s counterparty is unchanged" names no value a prover can hold the build to; a build that writes the untrimmed "   " onto the document's own counterparty field (instead of leaving it exactly as it was) can look "unchanged" if the field started blank and the check is read loosely | add to setup: "'Orbit SOW''s counterparty is already 'Alpen Bank AG'" (or any named existing value); change expected to "'Orbit SOW''s counterparty is still exactly 'Alpen Bank AG', with no trailing or leading spaces added" | yes |

