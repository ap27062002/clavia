---
id: proof-review.feat.repository-details.round-1
kind: proof-review
slice: feat.repository-details
reviewed_by: lb-1654-proof-reviewer
round: 1
status: done
---

# Proof review: feat.repository-details, round 1

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-details-type-dropdown-offers-eight-and-saves | (a) the dropdown keeps the short labels or a mix (Mutual NDA, MSA); (b) the full names in another order, or with a blank or template choice; (c) the pick writes the label "Data Processing Agreement" into `documentType`; (d) the message names a fixed person; (e) the screen shows the new type but nothing is saved | the run-time read stops the row unless the matcher set Type Other, so Other is the ticked current value and the eight-name list is read in full; the pick moves Other to Data Processing Agreement, so the message and the stored read both change | no: the exact list in order with "nothing else" and the fail if on short labels catch (a) and (b); `stored: documentType dpa` catches (c) and (e); "by <the test user's full name>" catches (d) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
