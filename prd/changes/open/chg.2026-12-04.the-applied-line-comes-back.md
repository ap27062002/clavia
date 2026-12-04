---
id: chg.2026-12-04.the-applied-line-comes-back
kind: change
title: After Apply, the blanks card folds to the Applied line again, and keeps it on reload
status: open
---

# After Apply, the blanks card folds to the Applied line again, and keeps it on reload

## 1. Why
Vinay Khatri asked on 2026-12-04 (prd-work/pm/request-2026-12-04-templates-applied-line-back.md) for the folded
"Applied N placeholders · M kept as written" line back, drawn as the prototype draws it, and chose to build it now. It
takes back the book part of chg.2026-12-03.no-applied-line-after-apply (Atlas LB-2138, PR #1286). Carried by
dec.2026-12-04.after-apply-the-blanks-card-folds-in-its-message, which replaces
dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line.

The backend half is built: unify-apps/uacode#68529 takes `cardMessageId` on apply-placeholders and writes
`pageInputs.applied {on, kept, rows, at}` onto the card message, so the line can be drawn again on reload. The frontend
half is open as gap rule-differs:conv.template-drafting.r.after-apply-the-card-folds.applied-line-back; the gap
rule-differs:conv.template-drafting.r.after-apply-the-card-leaves-no-line.lb-2138 is dropped.

The rule's id goes back with rename_ids.py: conv.template-drafting.r.after-apply-the-card-leaves-no-line becomes
conv.template-drafting.r.after-apply-the-card-folds again, and its example
conv.template-drafting.x.no-applied-line-after-apply becomes
conv.template-drafting.x.the-applied-line-after-apply-and-a-reload (old_ids on conventions/template-drafting.md). The QA
cases in prd-work/qa/cases/part-3-templates expect the folded line again; the Upload one also reloads. A draft proof row,
proof.upload-apply-folds-the-blanks-card-and-the-line-comes-back-on-reload, proves the rule.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| conv.template-drafting.r.after-apply-the-card-folds | changed | conventions/template-drafting.md | renamed back from conv.template-drafting.r.after-apply-the-card-leaves-no-line; the card folds in place inside Clavia's message with a chevron, and the line stays on reload; why: request |
| conv.template-drafting.x.blanks-card-other-words | changed | conventions/template-drafting.md | the card folds to the Applied line again; why: request |
| conv.template-drafting.x.the-applied-line-after-apply-and-a-reload | changed | conventions/template-drafting.md | renamed from conv.template-drafting.x.no-applied-line-after-apply; Apply, the chevron, then a reload: the same line; why: request |
| feat.template-upload.scope.blanks | changed | part-3-templates/feature-template-upload.md | after Apply the card folds in its message and keeps the line on reload; why: request |
| screen.template-blanks-card.apply | changed | screens/part-3-templates.md | the person's message, then the fold and Clavia's reply; why: request |
| screen.template-blanks-card.reopen | changed | screens/part-3-templates.md | back: Applied N placeholders · M kept as written and a chevron, also after a reload; why: request |
| journeys (Lena's Upload, step 9) | changed | journeys.md | the card folds to "Applied" with the counts; why: request |
| dec.2026-12-04.after-apply-the-blanks-card-folds-in-its-message | added | decisions/dec.2026-12-04.after-apply-the-blanks-card-folds-in-its-message.md | new; replaces dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.the-applied-line-comes-back
why: Vinay Khatri, 2026-12-04: the Applied line after Apply comes back as the prototype draws it, and stays on reload from the rows the backend saves on the card (unify-apps/uacode#68529)
decisions: [dec.2026-12-04.after-apply-the-blanks-card-folds-in-its-message]
added: [dec.2026-12-04.after-apply-the-blanks-card-folds-in-its-message]
changed: [conv.template-drafting.r.after-apply-the-card-folds, conv.template-drafting.x.blanks-card-other-words, conv.template-drafting.x.the-applied-line-after-apply-and-a-reload, feat.template-upload.scope.blanks, screen.template-blanks-card.apply, screen.template-blanks-card.reopen]
removed: []
```
