---
id: chg.2026-11-28.lb-1398-the-zip-says-how-many
kind: change
title: Download ZIP says how many documents the .zip holds
slice: slice.lb-1398-the-zip-says-how-many
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# Download ZIP says how many documents the .zip holds

## 1. Why
LB-1398 (automated QA run, 2026-11-28): Download ZIP on a group shows only "Downloading <group>.zip"
and never how many documents the .zip holds. The book is right
(legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered: show "Downloading N
documents from <group> as one .zip file"). The Download automation already answers with that message
and the count (t.01, t.02), but the screen drops both (t.03, d.01). This is a code error: the book text
is kept, and the code follows it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | changed | part-6-vault/legal-repository-document/download-group.md | the book text is kept; the code follows it: the early message keeps its id and is replaced by the answer's message (or the same words built from the answer's count); a refusal takes it away; why: t.03, d.01 |
| legal-repository-document.download-group.t.downloading-n | changed | part-6-vault/legal-repository-document/download-group.md | the book text is kept; the code follows it: the screen now shows "Downloading N documents from <group> as one .zip file"; why: t.01, t.02, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1398-the-zip-says-how-many
why: Download ZIP on a group showed only "Downloading <group>.zip" and dropped the answer's message and count; the book text is kept, and the code shows the answer's message in the same toast
decisions: []
added: []
changed: [legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered, legal-repository-document.download-group.t.downloading-n]
removed: []
```

### part-6-vault/legal-repository-document/download-group.md, 2. Rules

#### legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered · The .zip holds the group's documents as the list filters them
**When** a Legal user picks Download ZIP on a group, **the system shall** put into one .zip every added document of that group that matches the list's filters and search at that moment, and show "Downloading N documents from <group> as one .zip file", N being the documents in it.

### part-6-vault/legal-repository-document/download-group.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.download-group.t.downloading-n | screen.repository-list.group-download-zip | Downloading N documents from <group> as one .zip file | one .zip of the group's added documents that match the filters and search, In process rows left out | legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | n/a: no code yet |
