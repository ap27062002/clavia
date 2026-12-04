---
id: chg.2026-12-04.the-applied-line-comes-back
kind: change
title: After Apply, the blanks card folds to the Applied line again, and keeps it on reload
status: open
slice: slice.applied-line-back
---

# After Apply, the blanks card folds to the Applied line again, and keeps it on reload

## 1. Why
The book change chg.2026-12-04.the-applied-line-comes-back already says what is built here; this slice builds the
frontend half (the backend half is unify-apps/uacode#68529). Vinay Khatri asked on 2026-12-04
(prd-work/pm/request-2026-12-04-templates-applied-line-back.md) for the folded "Applied N placeholders · M kept as
written" line back, drawn as the prototype draws it, and chose "Build now, from the chat". Carried by
dec.2026-12-04.after-apply-the-blanks-card-folds-in-its-message. It closes d.01, d.02 and d.03 of today.md.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| conv.template-drafting.r.after-apply-the-card-folds | changed | conventions/template-drafting.md | its not-built note now quotes the built Apply, message and fold, and the QA finding that the card message read back had no `applied`; why: d.01, d.02 |

## 3. New and changed rows in full

### conventions/template-drafting.md, 2. Rules
#### conv.template-drafting.r.after-apply-the-card-folds · After Apply, the card folds in its message
**When** the blanks card is applied, **the system shall** post the person's message "Placeholders: N applied, M kept as written" (", M kept as written" only when M is above 0), fold the card in place inside Clavia's message to "Applied N placeholders · M kept as written" (the "· M kept as written" part only when M is above 0) with a chevron that opens the applied list to read (screen.template-blanks-card.reopen), keep that line when the chat is opened again (drawn from the rows saved on the card), and Clavia's reply shows the template made.

```change
id: chg.2026-12-04.the-applied-line-comes-back
why: Vinay Khatri, 2026-12-04: after Apply the placeholders card folds in its message to the Applied line again, and keeps it on reload; this slice builds the frontend half
decisions: [dec.2026-12-04.after-apply-the-blanks-card-folds-in-its-message]
added: []
changed: [conv.template-drafting.r.after-apply-the-card-folds]
removed: []
```
