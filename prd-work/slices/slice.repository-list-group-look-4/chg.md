---
slice: slice.repository-list-group-look-4
title: LB-851, LB-853: the code follows the book (the linked design's own numbers)
---

```change
id: chg.2026-11-16.repository-list-group-look-4
why: target text kept; the code must follow it (gap rows rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.design-numbers, rule-differs:legal-repository-document.r.a-group-header-says-its-name-and-count.design-numbers)
decisions: []
added: []
changed: [legal-repository-document.r.the-group-button-shows-it-is-on, legal-repository-document.r.a-group-header-says-its-name-and-count]
removed: []
```

QA sent LB-851 and LB-853 back after #711: it had copied the repo prototype's numbers, and the
design the tickets link draws them differently. The Group button, its menu and the group headers
now use the linked design's own numbers. Look only; the book's words are unchanged.
