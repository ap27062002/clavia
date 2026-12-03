---
id: chg.2026-12-03.lb-2124-templates-versions-mark-the-one-on-show
kind: change
title: Versions marks the version on show, the newest while no older one is open
slice: slice.lb-2124-templates-versions-mark-the-one-on-show
status: open
---

# Versions marks the version on show, the newest while no older one is open

## 1. Why
Atlas LB-2124: Versions marked no row while the latest version was on show. The book's source asks for "the one on
show marked" (pm:request-2026-11-26-templates.md). This is a code error: the book text is kept and the code follows it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.template-page.versions | changed | screens/part-3-templates.md | target text kept; the code must follow it; why: rule-differs:screen.template-page.versions.lb-2124 |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.lb-2124-templates-versions-mark-the-one-on-show
why: Versions marks the version on show, the newest while no older one is open, as the book's source already says
decisions: []
added: []
changed: [screen.template-page.versions]
removed: []
```
