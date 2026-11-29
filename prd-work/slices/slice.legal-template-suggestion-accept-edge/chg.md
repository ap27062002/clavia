---
id: chg.2026-11-30.legal-template-suggestion-accept-edge
kind: change
title: A suggestion is accepted whole or not at all, and only once
slice: slice.legal-template-suggestion-accept-edge
status: open
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# A suggestion is accepted whole or not at all, and only once

## 1. Why
The Template review feature (feat.template-review) asks that a suggestion is accepted whole or not at all, and only once. The book rows were already added by the Templates book work in this PR (chg.2026-11-26.templates-feature and the split change notes in prd/changes/done/chg.2026-11-29.split-*.md); the front end was then built from them.

## 2. Rows
No new book rows in this slice. It builds these book ids, as the book has them:

- legal-template-suggestion.accept.r.a-suggestion-already-settled · A suggestion already settled is not settled again
- legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all · An accept lands whole, or not at all
- legal-template-suggestion.accept.r.nothing-is-settled-while-read-only · Nothing is accepted or rejected while the template is read only
- legal-template-suggestion.accept.r.two-suggestions-on-the-same-words · Two suggestions on the same words
- legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes · An accept that adds a field also writes the field's line

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-template-suggestion-accept-edge
why: builds book rows already in the book; adds and changes none
decisions: []
added: []
changed: []
removed: []
```
