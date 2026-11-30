---
id: chg.2026-12-01.templates-ui-match-prototype
kind: change
title: The Templates screens are drawn as the prototype draws them
slice: slice.templates-ui-match-prototype
status: open
---

# The Templates screens are drawn as the prototype draws them

## 1. Why
The Templates list, template page, Use Template, comments and the create and Edit with Chat screens were drawn
differently from the screens source the book quotes. The code is redrawn to match it, and the front-end
behaviour is brought in line with the book's rules where it had drifted (listed in today.md section 6). Only
`app/src` changes; no stored field, automation or object changes.

## 2. Rows
No rows are added, changed or removed in `prd/`: the book is right.

## 3. New and changed rows in full

```change
id: chg.2026-12-01.templates-ui-match-prototype
why: the Templates screens were drawn differently from the prototype the book quotes; redrawn to match
decisions: []
added: []
changed: []
removed: []
```
