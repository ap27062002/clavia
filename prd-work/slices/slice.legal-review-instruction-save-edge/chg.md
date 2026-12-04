---
id: chg.2026-12-04.legal-review-instruction-save-edge
kind: change
title: The instruction refusal follows the book, refusing only who-may and verify rules
slice: slice.legal-review-instruction-save-edge
status: open
skill_version: git:217936b40 files:15578cd5
---

# The instruction refusal follows the book, refusing only who-may and verify rules

## 1. Why
Atlas LB-1871: on QA, LB | Review Table Instruction v1 refused reading rules that name sharing, access, a role or
checking, and saved real who-may and verify rules (t.01, t.02, d.01). The book rows are right and decided
(chg.2026-11-30.review-tables-feature, Hitansh Chandra's group 1 answer "Yes, model it (Rec.)"). No book text
changes: the code follows it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-instruction.save.r.a-rule-it-cannot-follow | changed | part-10-review-tables/legal-review-instruction/save.md | target text kept; the code must follow it; why: d.01, t.01, t.02; decided: dec.2026-12-04.a-flag-rule-is-refused-a-needs-review-rule-is-saved: refuse it with the same can't-save words as a verify rule, since flagging and taking a flag off are a person's acts like verifying; a rule about the Needs review mark is still saved |
| legal-review-instruction.save.r.owner-edit-and-legal-admin-only | changed | part-10-review-tables/legal-review-instruction/save.md | target text kept; the code must follow it; why: t.04 |
| legal-review-instruction.save.t.cant-save-that | changed | part-10-review-tables/legal-review-instruction/save.md | target text kept; the code must follow it; why: t.05; decided: dec.2026-12-04.a-flag-rule-is-refused-a-needs-review-rule-is-saved: refuse it with the same can't-save words as a verify rule, since flagging and taking a flag off are a person's acts like verifying; a rule about the Needs review mark is still saved |
| legal-review-instruction.save.t.not-allowed | changed | part-10-review-tables/legal-review-instruction/save.md | target text kept; the code must follow it; why: t.04 |
| legal-review-instruction.save.k.bad-input | changed | part-10-review-tables/legal-review-instruction/save.md | target text kept; the code must follow it; why: t.03 |
| legal-review-instruction.save.k.server-check | changed | part-10-review-tables/legal-review-instruction/save.md | target text kept; the code must follow it; why: t.04 |
| legal-review-instruction.save.k.who-may | changed | part-10-review-tables/legal-review-instruction/save.md | target text kept; the code must follow it; why: t.04 |
| legal-review-instruction.save.x.lena-asks-for-an-instruction | changed | part-10-review-tables/legal-review-instruction/save.md | target text kept; the code must follow it; why: t.04 |
| legal-review-instruction.save.x.verify-them-yourself | changed | part-10-review-tables/legal-review-instruction/save.md | target text kept; the code must follow it; why: t.03 |
| legal-review-instruction.r.what-an-instruction-can-change | changed | part-10-review-tables/legal-review-instruction/00-about.md | target text kept; the code must follow it; why: t.03, d.01; decided: dec.2026-12-04.a-flag-rule-is-refused-a-needs-review-rule-is-saved: refuse it with the same can't-save words as a verify rule, since flagging and taking a flag off are a person's acts like verifying; a rule about the Needs review mark is still saved |
| conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes | changed | conventions/review-table-chat.md | target text kept; the code must follow it; why: t.06 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.legal-review-instruction-save-edge
why: LB-1871, the instruction refusal on QA refused reading rules and saved who-may rules; the code follows the book
decisions: [dec.2026-12-04.a-flag-rule-is-refused-a-needs-review-rule-is-saved]
added: []
changed: [legal-review-instruction.save.r.a-rule-it-cannot-follow, legal-review-instruction.save.r.owner-edit-and-legal-admin-only, legal-review-instruction.save.t.cant-save-that, legal-review-instruction.save.t.not-allowed, legal-review-instruction.save.k.bad-input, legal-review-instruction.save.k.server-check, legal-review-instruction.save.k.who-may, legal-review-instruction.save.x.lena-asks-for-an-instruction, legal-review-instruction.save.x.verify-them-yourself, legal-review-instruction.r.what-an-instruction-can-change, conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes]
removed: []
```

### part-10-review-tables/legal-review-instruction/save.md, 2. Rules

#### legal-review-instruction.save.r.owner-edit-and-legal-admin-only · Only the owner, Edit and Legal Admins change instructions
**If** a Review person asks the chat to save, change or remove an instruction, **then the system shall** save nothing and say legal-review-instruction.save.t.not-allowed; the owner, Edit people and Legal Admins (legal-review-table.c.may-change-columns) have their instruction saved, changed or removed, and the server refuses one from anyone else.

#### legal-review-instruction.save.r.a-rule-it-cannot-follow · A rule about who may do what, or about verifying or flagging
**If** the rule would change who may do what, make Clavia verify answers, or make Clavia flag an answer or take a flag off one (legal-review-instruction.r.what-an-instruction-can-change), **then the system shall** save nothing and say legal-review-instruction.save.t.cant-save-that; a rule about what Clavia marks Needs review is saved, even when it says "flag for review".

### part-10-review-tables/legal-review-instruction/save.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-instruction.save.t.cant-save-that | screen.bot-turn | I can’t save that as an instruction: instructions change how I read and write answers, not who can do what, and only a person verifies an answer. | nothing is saved; roles are changed with Share, and answers are verified and flagged by a person (the same words for a rule that makes Clavia flag an answer or take a flag off, dec.2026-12-04.a-flag-rule-is-refused-a-needs-review-rule-is-saved) | legal-review-instruction.save.r.a-rule-it-cannot-follow | yes |
| legal-review-instruction.save.t.not-allowed | screen.bot-turn | Only people who can edit this table can change its instructions. | nothing is saved, changed or removed | legal-review-instruction.save.r.owner-edit-and-legal-admin-only | yes |

### part-10-review-tables/legal-review-instruction/save.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| legal-review-instruction.save.k.who-may | who-may | legal-review-instruction.save.r.owner-edit-and-legal-admin-only |
| legal-review-instruction.save.k.server-check | server-check | legal-review-instruction.save.r.owner-edit-and-legal-admin-only |
| legal-review-instruction.save.k.bad-input | bad-input | legal-review-instruction.save.r.a-rule-it-cannot-follow |

### part-10-review-tables/legal-review-instruction/00-about.md, 9. Always-true rules

#### legal-review-instruction.r.what-an-instruction-can-change · What an instruction can change
**The system shall** let an instruction change how answers are written (date format, currency, units, length), what Clavia treats as standard or marks for review, which side we are on, and what to look in first; and shall never let one change who may do what, make Clavia verify, or make Clavia flag an answer or take a flag off one.

### conventions/review-table-chat.md, 2. Rules

#### conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes · Verifying is a person's act; a confirmed bulk edit is the person's edit
**The system shall** have Clavia never verify, unverify, flag or remove a flag on its own; the one way the chat changes answers is a bulk edit the person confirms (legal-review-answer.change-from-chat), which is the person's edit, so those answers become verified by them and any flag on them is removed.
