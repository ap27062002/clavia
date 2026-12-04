---
id: dec.2026-12-02.a-template-with-no-version-shows-no-versions-entry
kind: decision
title: A template that holds no version yet shows no Versions entry under Name
status: agreed
---

# A template that holds no version yet shows no Versions entry under Name

## 1. Question
Versions ▸ lists a template's versions. A template that holds no version yet — a clone, before its first Publish
(legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next) — has none, and the
book gave no case for it. Is Versions ▸ offered with an empty list, or hidden? The build raised the card on Atlas
LB-1670 on 2026-12-02, with hidden recommended, since the design draws the entry only when there is a version.

## 2. Choice

```decision
id: dec.2026-12-02.a-template-with-no-version-shows-no-versions-entry
question: On a template that holds no version yet, is Versions ▸ offered (showing an empty list), or hidden?
options: [hidden: Name ▾ shows no Versions entry at all on a template that holds no version yet (a clone before its first Publish), as the design draws it and as the code does today | offered: the entry shows an empty list with a line saying there is no version yet]
chosen: hidden: Name ▾ shows no Versions entry at all on a template that holds no version yet (a clone before its first Publish), as the design draws it and as the code does today
reason: Vinay Khatri answered "1" on Atlas LB-1670 on 2026-12-02, the card's first option: prd-work/pm/request-2026-12-02-templates-versions-list.md, pm:request-2026-12-02-templates-versions-list.md "hidden, as the design draws it and as the code does today"
door: two-way
decided_by: Vinay Khatri
date: 2026-12-02
answers: []
changes: [legal-template-version.r.how-many-versions-the-list-reads, screen.template-page.versions, screen.template-page.name-menu, feat.template-page.scope.versions]
may_change_if: the PM team wants the entry shown with an empty list and a line saying there is no version yet
```

## 3. Why
Two-way: it is what a menu offers, and nothing stored changes. A template that holds no version keeps
everything else it has: it opens, it can be renamed, archived and deleted, and its first Publish numbers v1
(legal-template-version.open-publish-box.r.the-box-says-what-publishing-does). The design draws the entry only
when there is a version (prototype/src/artifacts.js titleMenu), and the app hides it the same way today, so no
code changes.
