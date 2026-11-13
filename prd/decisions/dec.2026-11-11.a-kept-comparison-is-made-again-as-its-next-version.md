---
id: dec.2026-11-11.a-kept-comparison-is-made-again-as-its-next-version
kind: decision
title: A kept comparison is made again as its next version when next opened
status: agreed
---

# A kept comparison is made again as its next version when next opened

## 1. Question
The PM chose that a comparison always takes the present state of each version, so it follows later edits ("comapre always takes the present state of the doc"). A comparison is kept as a document of its own, and people type into it and add versions to it like any document (legal-document.add.r.a-comparison-takes-new-versions). When either version it was made from is edited later, what becomes of the kept comparison, and of what people typed into it?

## 2. Choice

```decision
id: dec.2026-11-11.a-kept-comparison-is-made-again-as-its-next-version
slice: slice.legal-document-comparison-editable
question: The PM chose that a comparison always takes the present state of each version, so it follows later edits ("comapre always takes the present state of the doc"). A comparison is kept as a document of its own, and people type into it and add versions to it like any document (legal-document.add.r.a-comparison-takes-new-versions). When either version it was made from is edited later, what becomes of the kept comparison, and of what people typed into it?
options: [the comparison is made again from both versions as they stand now, as its own next version, the next time it is opened after either changed, so what people typed into it stays on its earlier version (recommended); the comparison is made again in place, and what people typed into it is lost; a kept comparison stays as it was made, and only a new Compare follows the later edits]
chosen: the comparison is made again from both versions as they stand now, as its own next version, the next time it is opened after either changed, so what people typed into it stays on its earlier version
reason: pm:answers.md "the comparison is made again from both versions as they stand now, as its own next version, the next time it is opened after either changed"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-11
answers: [q.legal-document-a-kept-comparison-follows-later-edits]
changes: [legal-document.r.how-a-kept-comparison-follows-later-edits]
may_change_if: the PM, Apoorva Ankit, wants another option for feat.every-version-editable
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option, with the other open one-way doors of feat.every-version-editable (chg.2026-11-10.every-version-editable). The rule that carries it is legal-document.r.how-a-kept-comparison-follows-later-edits; it is not built yet.

**Deferred, 2026-11-11.** The rule stays decided, but it is out of the LB-561 build (slice.legal-document-every-version-editable): deferred to a follow-up ticket by Sujal Aggarwal, 2026-11-11. It belongs to slice.legal-document-comparison-editable, with the comparison hard parts found for LB-561 (hp.kept-comparison-remake-races-and-grows, hp.comparison-source-deleted, hp.comparison-redline-credits-the-wrong-author, hp.compare-saves-a-version-on-a-shared-doc).

**Overruled by legal-document.r.versions-come-from-a-users-own-act-alone**, which the PM ruled on
2026-11-09: nothing a person did not do makes a version, so the re-make on open went.
