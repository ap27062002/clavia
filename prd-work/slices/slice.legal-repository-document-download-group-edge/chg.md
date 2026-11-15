---
id: chg.2026-11-14.repository-download-group-edge-cases
kind: change
title: Files in a downloaded .zip never share a name
slice: slice.legal-repository-document-download-group-edge
status: open
skill_version: git:3c1df3f5 files:a85c1012
---

# Files in a downloaded .zip never share a name

## 1. Why
LB-743 and the gap scan confirm two edge rules of Download ZIP with no reachable code yet: files
in a .zip never share a name, and a group with nothing left to put in the .zip says so. The
download automation's `n_grp` groovy already answers both exactly; neither can be reached until
slice.legal-repository-document-download-group wires the group header's ⋯ menu.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | changed | part-6-vault/legal-repository-document/download-group.md | target text kept; the code already follows it; why: missing-action:legal-repository-document.download-group.r.files-in-the-zip-are-named-apart, t.01, d.01; decided: dec.2026-11-15.repository-download-group-zip-name-sanitization: also strip every trailing dot or space from the base name (repeating the strip until none remain, and falling back to the placeholder base name "Document" if stripping leaves it empty), cap the result at a fixed length (for example 150 characters) before the extension, truncating a longer name, and strip any trailing dot or space the cut itself leaves (falling back to "Document" if that leaves it empty too); decided: dec.2026-11-15.repository-download-group-zip-several-counterparty-names: filed under every one of its names, once per name, with the file name unchanged |
| legal-repository-document.download-group.r.nothing-ready-says-so | changed | part-6-vault/legal-repository-document/download-group.md | target text kept; the code already follows it; why: missing-action:legal-repository-document.download-group.r.nothing-ready-says-so, t.02, d.02 |
| legal-repository-document.download-group.t.nothing-to-download | changed | part-6-vault/legal-repository-document/download-group.md | target text kept; the code already follows it; why: t.02, d.02 |
| legal-repository-document.f.name | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; unchanged by this slice, read by the naming rule above; why: t.01 |
| legal-repository-document.f.file-format | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; unchanged by this slice, read by the naming rule above; why: t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.repository-download-group-edge-cases
why: LB-743; the gap scan's two confirmed rows for this slice
decisions: [dec.2026-11-15.repository-download-group-zip-name-sanitization, dec.2026-11-15.repository-download-group-zip-several-counterparty-names]
added: []
changed: [legal-repository-document.download-group.r.files-in-the-zip-are-named-apart, legal-repository-document.download-group.r.nothing-ready-says-so, legal-repository-document.download-group.t.nothing-to-download, legal-repository-document.f.name, legal-repository-document.f.file-format]
removed: []
```

### part-6-vault/legal-repository-document/download-group.md, 2. Rules

#### legal-repository-document.download-group.r.files-in-the-zip-are-named-apart · Files in a .zip never share a name
**When** a .zip is built, **the system shall** name it after the group, "<group>.zip", put a document that holds several Counterparty names into the .zip of every one of those names' groups, name each file after its document with its format's extension once its base name has had every trailing dot or space stripped (stripping repeated until none remain, with the placeholder base name "Document" used if stripping leaves it empty), then been shortened to 150 characters if longer and had any trailing dot or space that cut leaves also stripped (again falling back to "Document" if that leaves it empty), unchanged by how many Counterparty names the document holds, and give a second file of the same name " (1)" before the extension, as a computer does.

#### legal-repository-document.download-group.r.nothing-ready-says-so · A group with nothing left to put in the .zip says so
**If** none of the group's documents is left to put in the .zip by the time it is built (each one was deleted or erased since the list was drawn), **then the system shall** save no file and show "Nothing to download yet."

### part-6-vault/legal-repository-document/download-group.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-document.download-group.t.nothing-to-download | screen.repository-list.group-download-zip | Nothing to download yet. | the request gives it for a group whose every document is In process, which no group can be; it shows only when the group's documents went while the list was open | legal-repository-document.download-group.r.nothing-ready-says-so | no |

### part-6-vault/legal-repository-document/00-about.md, 2. Fields

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.f.name | Name | `name` | text | yes | no | n/a: words, not an id | the document's title, shown first in the list and as the details page title. A duplicate (legal-repository-document.c.is-duplicate) gets a number, "Name (1)", "Name (2)", set by legal-repository-document.add. It is the file name without its extension; a Clavia document takes its request document's name | pm:request-2026-11-12-repository.md "Its name gets a number, the way a computer names repeated downloads" · pm:request-2026-11-12-repository.md "File name without its extension; a Clavia document takes its request document's name" |
| legal-repository-document.f.file-format | File format | `fileFormat` | choice: pdf, doc, docx | yes | no | n/a: a choice, not an id | the format the file was stored in; a download gives back the same (legal-repository-document.r.files-are-pdf-doc-or-docx-and-keep-their-format) | pm:request-2026-11-12-repository.md "Upload accepts these three, and download gives back the same format." |
