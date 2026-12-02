---
id: chg.2026-11-30.legal-template-suggestion-create-edge
kind: change
title: Only someone who may change a template suggests a change to it
slice: slice.legal-template-suggestion-create-edge
status: open
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Only someone who may change a template suggests a change to it

## 1. Why
The Template review feature (feat.template-review) asks that only someone who may change a template suggests a change to it. The book rows were already added by the Templates book work in this PR (chg.2026-11-26.templates-feature and the split change notes in prd/changes/done/chg.2026-11-29.split-*.md); the front end was then built from them.

## 2. Rows
No new book rows in this slice. It builds these book ids, as the book has them:

- legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait · A removed Editor's waiting suggestions still wait
- legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more · An Editor taken off the share list changes nothing more
- legal-template-suggestion.create.r.no-suggestion-while-read-only · No suggestion on a read-only template
- legal-template-suggestion.create.r.only-who-may-change-makes-one · Only someone who may change the template makes a suggestion; anyone else's is refused

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-template-suggestion-create-edge
why: builds book rows already in the book; adds and changes none
decisions: []
added: []
changed: []
removed: []
```
