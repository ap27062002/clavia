---
id: chg.2026-11-30.legal-template-suggestion-create
kind: change
title: A tracked change to a template is kept as a suggested change
slice: slice.legal-template-suggestion-create
status: open
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# A tracked change to a template is kept as a suggested change

## 1. Why
The Template review feature (feat.template-review) asks that a tracked change to a template is kept as a suggested change. The book rows were already added by the Templates book work in this PR (chg.2026-11-26.templates-feature and the split change notes in prd/changes/done/chg.2026-11-29.split-*.md); the front end was then built from them.

## 2. Rows
No new book rows in this slice. It builds these book ids, as the book has them:

- legal-template-suggestion.create · legal-template-suggestion.create
- legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion · A tracked change is kept as a suggestion
- legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was · A waiting suggestion changes nothing anyone uses
- legal-template-suggestion.create.r.writes-a-suggested-a-change-line · Making a suggestion writes one Activity line
- legal-template-suggestion.create.r.how-much-is-one-suggestion · How much of a tracked change is one suggestion

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-template-suggestion-create
why: builds book rows already in the book; adds and changes none
decisions: []
added: []
changed: []
removed: []
```
