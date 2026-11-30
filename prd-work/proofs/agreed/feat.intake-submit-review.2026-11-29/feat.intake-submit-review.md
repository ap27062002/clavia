---
id: proof-review.feat.intake-submit.round-1
kind: proof-review
slice: feat.intake-submit
reviewed_by: proof-reviewer-lb-1311
round: 1
status: done
---

# Proof review: feat.intake-submit, round 1

A slice review (`--slice prd-work/slices/slice.lb-1311-name-kept-as-given`), so it reads the three
rows of feat.intake-submit that prove a rule this slice touches: the new one, and the two the slice's
own rows reach (`legal-intake-settings.legal-intake-create-request.r.writes-two-lines` and the two
ripple rows into legal-activity).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.legal-intake-a-name-no-lookup-found-is-kept-as-the-person-gave-it | the skill stores the closest company the lookup found and keeps the person's words only in `detail`, so the card shows a company Nora never named | the name given is `Kestrel Freight <tag>`, and the run's own tag guarantees no register carries it, so the lookup's list is empty of a match and the branch the row tests is the one reached | no: the stored check reads `counterpartyName` and the counterparty facts, so a substituted company fails it | pass |
| proof.legal-intake-a-non-legal-admin-raises-a-request-and-it-is-routed | the run routes a legal-raised request and overwrites the owner; or the thread opens with one line | the row's own setup has a non-legal requester, so the legal-raised branch is not taken and the two lines are what the rule asks for | no: the stored check reads the owner, the rule name and both lines | pass |
| proof.legal-intake-no-rule-fits-so-everything-else-leaves-it-new-and-unassigned | routing picks the last rule's owner instead of leaving the request unassigned, or moves its status | the setup saves no routing rules of its own, so the run falls to Everything else and the rule's own days and handling are what is read | no: the stored check reads the status, the owner and the rule name | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.legal-intake-a-name-no-lookup-found-is-kept-as-the-person-gave-it | weak-expected | the row reads the card and the stored row, but not the request page after the draft is submitted, where the counterparty is shown again | none for this slice: the rule is about the draft's own words, and write-back carries the row to the request page's proofs if the legal team wants it there | no |
