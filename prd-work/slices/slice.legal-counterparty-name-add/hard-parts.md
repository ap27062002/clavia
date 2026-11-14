---
id: hard-parts.slice.legal-counterparty-name-add
kind: hard-parts
slice: slice.legal-counterparty-name-add
change: chg.2026-11-14.legal-counterparty-name-add
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Hard parts: slice.legal-counterparty-name-add

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 4 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.blank-name-is-an-error-not-a-no-op | The backend counterparty op returns an error for a blank value, where the book says a blank name adds nothing, a silent no-op not an error. | this slice wires the frontend field this op serves; only the frontend's own trim guard keeps a user from ever reaching the backend's error path today | code.1 | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "return out(error: 'Enter a counterparty name.')" | proof: a direct call to the Update automation's counterparty op with an only-spaces name adds nothing to the stored list and surfaces no error on the Repository details screen | kept |
| hp.match-reads-5000-names-only | n_names reads at most 5000 stored counterparty names in one page, with no further page fetched; n_plan's exact-match compare runs only against that one page. | past 5000 distinct names a true duplicate stored beyond row 5000 would not be found, so a new row would be added for a name that already exists | code.3, scale.1 | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "limit": 5000 | out of slice: slice.legal-counterparty-name-add-backend-gaps | kept |
| hp.fallback-continue-matches-decided-rule | n_nameW has fallbackMode CONTINUE, so a failed name write still leaves the run reporting success and the document's own field saved. | this matches the book's already-decided a-failed-add-leaves-the-record-saved rule word for word; it is not a new fault of this change and that rule is not one this slice changes | code.2 | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "fallbackMode": "CONTINUE" | keeps today: already covered by legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved, which this slice does not touch | dropped |
| hp.book-questions-shown-stale-in-today | today.md section 8 tells decide-cases that the PM's answers on two sibling rules of this same action are still open, but the book already shows both answered. | if a later step trusts today.md over the book it could re-ask a question the PM already answered | book.1 | book id legal-counterparty-name.add.r.two-near-names-at-once, book id legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved | this is a fault in today.md itself, not a hard part of what this change does; it changes no answer in cases.md and asks nothing new of the person | dropped |
| hp.other-three-starters-unopened | legal-counterparty-name.add is started by 4 actions, but this change's code read opens only one. | whether the other starters trim and exact-match the same way is unread, so a build on them could miss this slice's own spaces-around-a-name behaviour | book.2 | book id legal-counterparty-name.add | out of slice: slice.legal-counterparty-name-add-edge | kept |
| hp.intake-submit-never-writes-counterparty-name | legal-intake-settings.legal-intake-create-request (version 24) and its two sub-calls write only legal_activity, legal_intake_settings, legal_request and legal_document; none writes legal_counterparty_name. | legal-counterparty-name.add.r.a-drafts-name-joins-on-submit, one of this slice's own changed rows, requires exactly this automation to add the name on submit; the rule is genuinely unbuilt on this path, unlike the Repository side | code.4 | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "Legal Intake \| Create Request" | proof: once built, no legal_counterparty_name row exists while a draft is unsubmitted, and exactly one exists after the request that carries it is submitted | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: the stored shape is unchanged by this slice; it only adds a writer to an already-decided shape |
| Scale and read limits | hp.match-reads-5000-names-only |
| Abuse | hp.blank-name-is-an-error-not-a-no-op |
| Who may do it | does not apply: who_may on legal-counterparty-name.add is unchanged; this slice adds no new caller role |
| How it reaches people | does not apply: nothing is sent to anyone; the action writes a stored row with no screen or message of its own |
| Links to other things | does not apply: legal-counterparty-name holds no link, and the touched action's touches list is empty |
| History that must survive a delete | does not apply: legal-counterparty-name.history.none writes no history row; this slice's own required row answers keep for exactly this reason |
| People part way through | does not apply: legal-counterparty-name has no part-way state and no reach row names one |
| Different behaviour per kind | hp.intake-submit-never-writes-counterparty-name (the Intake-submit starter behaves differently from the Repository-document starters: it does not add the name at all) |
| Two things at the same time | does not apply: legal-counterparty-name.add.r.two-near-names-at-once already covers the same-time race, and that rule is not one this slice changes |
| A trigger or timer that runs twice | does not apply: this action fires no trigger a history kind listens to |
| Old data and the move to the new rule | does not apply: no stored shape changes, so no row written before this change needs a move or cleanup |
