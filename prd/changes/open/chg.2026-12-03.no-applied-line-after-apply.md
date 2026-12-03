---
id: chg.2026-12-03.no-applied-line-after-apply
kind: change
title: After Apply, the blanks card leaves no Applied line in the chat
status: open
---

# After Apply, the blanks card leaves no Applied line in the chat

## 1. Why
Vinay Khatri decided on 2026-12-03, on Atlas LB-2138 (prd-work/pm/request-2026-12-03-templates-no-applied-line.md),
that after Apply the placeholders card leaves no folded "Applied N placeholders · M kept as written" line in the chat,
and that the book changes where it disagrees. The template still opens beside the chat with its placeholders. Carried
by dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line.

Taken back on 2026-12-04 by chg.2026-12-04.the-applied-line-comes-back: the rows below now carry their 4 December ids
and words.

The rule's id named the old behaviour, so it was renamed with rename_ids.py:
conv.template-drafting.r.after-apply-the-card-folds became conv.template-drafting.r.after-apply-the-card-leaves-no-line
(old_ids on conventions/template-drafting.md). No proof row proved the fold. Four QA cases in
prd-work/qa/cases/part-3-templates (template-upload.json, template-extract.json) that expected the folded line now
expect none.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| conv.template-drafting.r.after-apply-the-card-folds | changed | conventions/template-drafting.md | renamed for a day to conv.template-drafting.r.after-apply-the-card-leaves-no-line (back on 2026-12-04); the card goes and leaves no line, also after a reload from History; the template opens beside the chat; why: request |
| conv.template-drafting.x.blanks-card-other-words | changed | conventions/template-drafting.md | the card goes away, no "Applied" line; why: request |
| conv.template-drafting.x.the-applied-line-after-apply-and-a-reload | added | conventions/template-drafting.md | Apply, then a reload from History: no line, the template beside with its placeholders; why: request |
| feat.template-upload.scope.blanks | changed | part-3-templates/feature-template-upload.md | after Apply the card goes away and leaves no line, in place of folding; why: request |
| screen.template-blanks-card.reopen | changed | screens/part-3-templates.md | kept as a marker that reads none: removed by Atlas LB-2138, so the decisions naming it still point at a row; why: request |
| journeys (Lena's Upload, step 9) | changed | journeys.md | the card goes away with no "Applied" line; why: request |
| dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line | added | decisions/dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line.md | new; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.no-applied-line-after-apply
why: Vinay Khatri, 2026-12-03, Atlas LB-2138: after Apply the placeholders card leaves no folded Applied line in the chat; the template still opens beside the chat with its placeholders
decisions: [dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line]
added: [dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line, conv.template-drafting.x.the-applied-line-after-apply-and-a-reload]
changed: [conv.template-drafting.r.after-apply-the-card-folds, conv.template-drafting.x.blanks-card-other-words, feat.template-upload.scope.blanks, screen.template-blanks-card.reopen]
removed: []
```
