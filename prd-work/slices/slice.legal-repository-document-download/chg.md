---
id: chg.2026-11-14.repository-download-one
kind: change
title: Legal users can download a Repository document in its stored format
slice: slice.legal-repository-document-download
status: open
skill_version: git:3c1df3f5 files:a85c1012
---

# Legal users can download a Repository document in its stored format

## 1. Why
LB-741 and the gap scan confirm the Repository has no working Download yet. The download
automation (op "one") is already built and deployed; this change wires the row menu's Download
and the details page's Download to it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.download | changed | part-6-vault/legal-repository-document/download.md | target text kept; the code must follow it; why: missing-action:legal-repository-document.download, t.01, d.01, d.02 |
| legal-repository-document.download.r.the-stored-file-under-the-documents-name | changed | part-6-vault/legal-repository-document/download.md | target text kept; the code already follows it; why: t.03 |
| legal-repository-document.download.t.downloading-row | changed | part-6-vault/legal-repository-document/download.md | target text kept; the code must follow it; why: t.03 |
| legal-repository-document.download.t.downloading-details | changed | part-6-vault/legal-repository-document/download.md | target text kept; the code must follow it; why: t.04, d.03 |
| screen.repository-list.row-download | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: t.03, d.01 |
| screen.repository-details.download | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: t.04, d.01, d.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.repository-download-one
why: LB-741; the gap scan's one confirmed row for this slice, plus the rules and screen text that row's own page carries
decisions: []
added: []
changed: [legal-repository-document.download, legal-repository-document.download.r.the-stored-file-under-the-documents-name, legal-repository-document.download.t.downloading-row, legal-repository-document.download.t.downloading-details, screen.repository-list.row-download, screen.repository-details.download]
removed: []
```

### part-6-vault/legal-repository-document/download.md, 2. Rules

#### legal-repository-document.download.r.the-stored-file-under-the-documents-name · A download gives the stored file under the document's name
**When** a Legal user downloads a document, **the system shall** give the browser the document's stored file, unchanged and in its stored format, named after the document with that format's extension, and show "Downloading <name>.pdf" (or .doc or .docx).

### part-6-vault/legal-repository-document/download.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.download.t.downloading-row | screen.repository-list.row-download | Downloading <name>.pdf (or .doc / .docx) | the stored file is saved under the document's name with its stored format's extension | legal-repository-document.download.r.the-stored-file-under-the-documents-name | n/a: no code yet |
| legal-repository-document.download.t.downloading-details | screen.repository-details.download | Downloading <name>.pdf (or .doc / .docx) | the same file as from the row menu | legal-repository-document.download.r.the-stored-file-under-the-documents-name | n/a: no code yet |

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.row-download | Download | ours: the row menu, second item | legal-repository-document.download | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "downloads the file (12.1)." |
| screen.repository-details.download | Download | ours: the document pane's header, before × | legal-repository-document.download | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "downloads the file (12.1)." |
