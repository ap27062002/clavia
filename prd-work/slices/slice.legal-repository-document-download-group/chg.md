---
id: chg.2026-11-14.repository-download-group
kind: change
title: Legal users can download a whole group of documents as one .zip
slice: slice.legal-repository-document-download-group
status: open
skill_version: git:3c1df3f5 files:a85c1012
---

# Legal users can download a whole group of documents as one .zip

## 1. Why
LB-742 and the gap scan confirm the Repository has no working Download ZIP yet. The download
automation's op "group" (filtered scope, held-document exclusion, message text) is already built
and deployed; this change wires the group header's ⋯ menu to it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.download-group | changed | part-6-vault/legal-repository-document/download-group.md | target text kept; the code must follow it; why: missing-action:legal-repository-document.download-group, t.01, d.01 |
| legal-repository-document.download-group.k.scope | changed | part-6-vault/legal-repository-document/download-group.md | target text kept; the code already follows it; why: t.02, d.02 |
| legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | changed | part-6-vault/legal-repository-document/download-group.md | target text kept; the code already follows it; why: t.02, d.02 |
| legal-repository-document.download-group.t.downloading-n | changed | part-6-vault/legal-repository-document/download-group.md | target text kept; the code must follow it; why: t.05, d.03 |
| screen.repository-list.group-more | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.group-more, t.05 |
| screen.repository-list.group-download-zip | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: t.05, d.01, d.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.repository-download-group
why: LB-742; the gap scan's two confirmed rows for this slice, plus the main rules and screen text that row's own page carries
decisions: []
added: []
changed: [legal-repository-document.download-group, legal-repository-document.download-group.k.scope, legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered, legal-repository-document.download-group.t.downloading-n, screen.repository-list.group-more, screen.repository-list.group-download-zip]
removed: []
```

### part-6-vault/legal-repository-document/download-group.md, 2. Rules

#### legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered · The .zip holds the group's documents as the list filters them
**When** a Legal user picks Download ZIP on a group, **the system shall** put into one .zip every added document of that group that matches the list's filters and search at that moment, leaving out every In process row, and show "Downloading N documents from <group> as one .zip file", N being the documents in it.

### part-6-vault/legal-repository-document/download-group.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| legal-repository-document.download-group.k.scope | scope | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered |

### part-6-vault/legal-repository-document/download-group.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.download-group.t.downloading-n | screen.repository-list.group-download-zip | Downloading N documents from <group> as one .zip file | one .zip of the group's added documents that match the filters and search, In process rows left out | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | n/a: no code yet |

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.group-more | ⋯ | ours: the right end of each group header | no action: opens the group menu, which holds Download ZIP | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "and a ⋯ button on the right." |
| screen.repository-list.group-download-zip | Download ZIP | ours: the group menu, its only item | legal-repository-document.download-group | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "downloads every document in that group as one .zip file (12.1)." |
