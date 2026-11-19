---
slice: slice.repository-source-device-mark
title: LB-924, the code follows the book (Device upload's mark is the linked design's laptop)
---

```change
id: chg.2026-11-19.repository-source-device-mark
why: target text kept; the code must follow it (gap row rule-differs:legal-repository-document.r.status-and-source-show-their-icon.device-upload-mark)
decisions: []
added: []
changed: [legal-repository-document.r.status-and-source-show-their-icon]
removed: []
```

QA asked for the design's laptop in place of the upload arrow wherever Device upload is shown: the
list's Source cell, the Source chip's menu and the details page. All three draw `SourceIcon`, so the
mark changes in one place. Look only; the book's words are unchanged.
