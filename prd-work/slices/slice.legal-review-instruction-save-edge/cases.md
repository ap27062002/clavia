---
id: cases.legal-review-instruction-save-edge
kind: cases
slice: slice.legal-review-instruction-save-edge
change: chg.2026-12-04.legal-review-instruction-save-edge
status: draft
skill_version: git:217936b40 files:15578cd5
---

# Cases: slice.legal-review-instruction-save-edge

## 1. What changes
LB-1871, the instruction refusal on QA refused reading rules and saved who-may rules; the code follows the book

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-review-instruction.save | legal-review-instruction | create | chg names legal-review-instruction.save.r.a-rule-it-cannot-follow | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-instruction.save.k.flag-rule | other | legal-review-instruction.r.what-an-instruction-can-change | none | block | hp.flag-and-needs-review-rules: the book does not settle it and the code cannot, so it waits on the question (recommended: refuse a flag rule with the can't-save words, keep saving a Needs review rule); an instruction may change what Clavia marks for review and may not make Clavia verify, but a rule telling Clavia to flag answers or take flags off (a person's act by conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes) is named by neither; v2 saves "remove flags from answers you agree with". Decided: dec.2026-12-04.a-flag-rule-is-refused-a-needs-review-rule-is-saved. | q.legal-review-instruction-flag-and-needs-review-rules | two-way | be:docs/features/review-tables/automations/review-table-answer-row.ts "Set needsReview true when any of these holds" |
| legal-review-instruction.save.k.which-refusal-first | other | legal-review-instruction.save.r.owner-edit-and-legal-admin-only | none | block | hp.change-runs-the-same-check: the save checks the caller before it reads the rule, so a Review person asking for a rule legal-review-instruction.save.r.a-rule-it-cannot-follow refuses hears legal-review-instruction.save.t.not-allowed and nothing is saved, as legal-review-instruction.save.r.owner-edit-and-legal-admin-only says for any Review person; the can't-save words come only after that check passes, and the change keeps this order | none | two-way | be:docs/features/review-tables/automations/review-table-instruction.ts "if (!mayChange) return fail('NOT_ALLOWED'" |

## 8. Questions

```question
id: q.legal-review-instruction-flag-and-needs-review-rules
blocks: [legal-review-instruction.save.k.flag-rule]
ask: Someone asks the table chat to save an instruction that tells Clavia to flag answers or to take flags off them, such as "remove flags from answers you agree with". The book lets an instruction change what Clavia marks Needs review, refuses one that makes Clavia verify, and says Clavia never flags or removes a flag on its own, but the save refusal names only verifying. Is a flag rule refused like a verify rule, or saved?
options: [refuse it with the same can't-save words as a verify rule, since flagging and taking a flag off are a person's acts like verifying; a rule about the Needs review mark is still saved (recommended) | save it as a rule about what Clavia marks for review, and the reading never flags or unflags an answer because of it]
recommended: refuse it with the same can't-save words as a verify rule, since flagging and taking a flag off are a person's acts like verifying; a rule about the Needs review mark is still saved
default_if_no_answer: refuse it with the same can't-save words as a verify rule, since flagging and taking a flag off are a person's acts like verifying; a rule about the Needs review mark is still saved
level: edge
door: two-way
who: product owner
status: answered
answer: refuse it with the same can't-save words as a verify rule, since flagging and taking a flag off are a person's acts like verifying; a rule about the Needs review mark is still saved (dec.2026-12-04.a-flag-rule-is-refused-a-needs-review-rule-is-saved)
```
