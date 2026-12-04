---
id: chg.2026-12-03.no-applied-line-after-apply
kind: change
title: After Apply, the blanks card leaves no Applied line in the chat
status: open
slice: slice.lb-2138-no-applied-line-after-apply
---

# After Apply, the blanks card leaves no Applied line in the chat

## 1. Why
The book change chg.2026-12-03.no-applied-line-after-apply already marked screen.template-blanks-card.reopen as removed (none: removed by Atlas LB-2138); this slice builds what is left.
Vinay Khatri decided on 2026-12-03, on Atlas LB-2138 (prd-work/pm/request-2026-12-03-templates-no-applied-line.md),
that after Apply the placeholders card leaves no folded "Applied N placeholders · M kept as written" line in the chat,
and that the book changes where it disagrees. The template still opens beside the chat with its placeholders. Carried
by dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line.

The rule's id named the old behaviour, so it was renamed with rename_ids.py:
conv.template-drafting.r.after-apply-the-card-folds became conv.template-drafting.r.after-apply-the-card-leaves-no-line
(old_ids on conventions/template-drafting.md). No proof row proved the fold. Four QA cases in
prd-work/qa/cases/part-3-templates (template-upload.json, template-extract.json) that expected the folded line now
expect none.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| conv.template-drafting.r.after-apply-the-card-leaves-no-line | changed | conventions/template-drafting.md | renamed from conv.template-drafting.r.after-apply-the-card-folds; the card goes and leaves no line, also after a reload from History; the template opens beside the chat; why: request, d.01, d.02 |
| conv.template-drafting.x.blanks-card-other-words | changed | conventions/template-drafting.md | the card goes away, no "Applied" line; why: request |
| conv.template-drafting.x.no-applied-line-after-apply | changed | conventions/template-drafting.md | Apply, then a reload from History: no line, the template beside with its placeholders; why: request |
| feat.template-upload.scope.blanks | changed | part-3-templates/feature-template-upload.md | after Apply the card goes away and leaves no line, in place of folding; why: request |
| dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line | changed | decisions/dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line.md | new; why: request |

## 3. New and changed rows in full

### conventions/template-drafting.md, 2. Rules
#### conv.template-drafting.r.after-apply-the-card-leaves-no-line · After Apply, the card leaves no line in the chat
**When** the blanks card is applied, **the system shall** post the person's message "Placeholders: N applied, M kept as written" and take the card away without leaving anything of it in the chat: no folded "Applied N placeholders · M kept as written" line, then or when the chat is opened again from History; the template it made opens beside the chat with its placeholders (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside).

### part-3-templates/feature-template-upload.md, 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-upload.scope.blanks | in | the blanks card: the values as they read in the document, group A ticked, group B unticked, rename a placeholder, + Add a placeholder, Apply N Placeholders; after Apply it goes away and leaves no line in the chat (dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line); a ticked row is an ordinary field | the person decides which words are blanks | pm:request-2026-11-26-templates.md "Ticked → placeholder with the chosen name, an ordinary field in the template" |

```change
id: chg.2026-12-03.no-applied-line-after-apply
why: Vinay Khatri, 2026-12-03, Atlas LB-2138: after Apply the placeholders card leaves no folded Applied line in the chat; the template still opens beside the chat with its placeholders
decisions: [dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line]
added: []
changed: [dec.2026-12-03.after-apply-the-blanks-card-leaves-no-line, conv.template-drafting.x.no-applied-line-after-apply, conv.template-drafting.r.after-apply-the-card-leaves-no-line, conv.template-drafting.x.blanks-card-other-words, feat.template-upload.scope.blanks]
removed: []
```
