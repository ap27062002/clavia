---
id: chg.2026-11-06.word-behind-band-code
kind: change
title: The request page says when the Word file is behind the page
slice: slice.legal-document-open-in-editor
status: open
skill_version: git:none files:e3b0c442
---

# The request page says when the Word file is behind the page

## 1. Why
Apoorva Ankit (LB-514): edits made on the page while someone is in Word reach Word at the next open after everyone closes it, and the page says so. The rows were put in the book by write-prd's way for a feature (chg.2026-11-06.word-behind-band).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | changed | part-4-requests/legal-document/open-in-editor.md | target text kept; the code must follow it; why: request, d.01; decided: dec.2026-11-06.word-gets-page-changes-after-close: at the next open, after everyone closes it, and the band says "Changes made here reach Word after everyone closes it." |
| legal-document.open-in-editor.t.word-gets-it-later | changed | part-4-requests/legal-document/open-in-editor.md | target text kept; the code must follow it; why: request, d.01; decided: dec.2026-11-06.word-gets-page-changes-after-close: at the next open, after everyone closes it, and the band says "Changes made here reach Word after everyone closes it." |
| legal-document.f.editor-file | changed | part-4-requests/legal-document/00-about.md | target text kept; the code must follow it; why: d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-06.word-behind-band-code
why: the page shows the PM's band while the Word file is behind
decisions: [dec.2026-11-06.word-behind-band-place, dec.2026-11-06.word-gets-page-changes-after-close]
added: []
changed: [legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later, legal-document.open-in-editor.t.word-gets-it-later, legal-document.f.editor-file]
removed: []
```

### part-4-requests/legal-document/open-in-editor.md, 2. Rules

#### legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later · While Word has the file, the page says its changes reach Word after everyone closes it
**While** somebody has a document open in Word and the shared `editor-file` does not have every word on the page yet, **the system shall** show "Changes made here reach Word after everyone closes it." above the latest version on the request page, and **shall** make the file again from the page at the next Open in Word after everyone has closed it, reading any Word text not read yet first, so nothing typed on either side is lost and nobody thinks Word already has the page's newest words. The file is behind when `editor-file.behind` is set, when Open in Word answers `behind`, or when a save lands on the page during the session.

### part-4-requests/legal-document/open-in-editor.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.open-in-editor.t.word-gets-it-later | screen.request-page.open-in-word | "Changes made here reach Word after everyone closes it." | the shared Word file lacks words on the page while somebody is in Word; the next open after everyone closes it makes it again from the page | legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | yes |

### part-4-requests/legal-document/00-about.md, 2. Fields

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.f.editor-file | editor file | `editorFile` | json | no | yes | legal-document.l.editor-session-users | written by Legal Document \| SharePoint since 2026-11-01 for Word, and read by the request page; not yet for Google Docs. The live editing session on this document: which provider the `editorFile.provider` key names — the closed list is on [kinds-legal-document-editor.md](../kinds-legal-document-editor.md) — the file's id inside the request's own folder (legal-request.f.editor-folder), who has it open right now as a list of platform users under `openedBy`, when it was opened, when it was last synced, whether the connector is live or needs reconnecting, whether the file lacks words on the page (`behind`, set while somebody is in Word and cleared when the next open makes the file again) and why the last open could not make it again (`rebuildError`), both since LB-514 (legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later). Personal, because it names the people who have the file open. It is not a version, and closing it makes none: a session's edits land on the newest version's live doc, and versions come from uploads alone (legal-document.reclaim-as-version.r.a-session-close-makes-no-version) | pm:request-2026-10-31-sharepoint.md "you will be able to open in Word, or make workflows to fetch comments from Word or send them there" |
