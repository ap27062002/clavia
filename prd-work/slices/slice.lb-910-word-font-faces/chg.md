---
id: chg.2026-11-17.lb-910-word-font-faces
kind: change
title: Bold and italic words draw bold and italic where Calibri or Cambria is installed (LB-910)
slice: slice.lb-910-word-font-faces
status: open
skill_version: git:746d10f0 files:882d9a07
---

# Bold and italic words draw bold and italic where Calibri or Cambria is installed (LB-910)

## 1. Why
LB-910, from Hitansh Chandra (Slack, 2026-11-17): on the Windows VDI the Mutual NDA's Heading1 and
Heading2 titles, bold by their style and set in Calibri, drew at regular weight in the request page's
Word view. Every bold and italic face of Calibri and Cambria asked for `local("Calibri")` or
`local("Cambria")` first, which is the regular file, so a machine that has the font drew bold and italic
words plain. The book already says the version is drawn as Word draws it: this is a **code** bug, not a
book bug. No book row changes: the one touched row keeps its text exactly as the book has it, and the
code now follows it (t.01 to t.04). It is a two-way door: nothing is kept and nothing goes to anyone.
The build is slice.lb-910-word-font-faces.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | changed | part-4-requests/legal-document/edit-in-place.md | target text kept; the code must follow it on a machine that has Calibri or Cambria too: each face loads its own file; why: legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file.bold-and-italic-faces-of-a-local-word-font, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.lb-910-word-font-faces
why: LB-910, bold and italic words of a Word file drew plain where Calibri or Cambria is installed; the book was already right, the code was wrong
decisions: []
added: []
changed: [legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file]
removed: []
```

### part-4-requests/legal-document/edit-in-place.md, 2. Rules

#### legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file · Every version is shown as its Word file, read only; edits are made in Word
**When** a person opens a version of a request's document, **the system shall** show that version's Word file read only, drawn as Word draws it, and **shall** take no typing on the page; every edit **shall** be made in Word (Open in Word). Download, Compare, Email with Outlook, the version list and the comments pane stay.

```rule
id: legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file
ears: event
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-13.the-request-document-is-view-only
questions: [q.legal-document-view-only-docx-preview]
examples: [legal-document.edit-in-place.x.ana-reads-v2-and-edits-in-word]
proofs: []
sources:
  - pm:answers.md "the request page shows each version's Word file read only, and every edit is made in Word (Open in Word)"
  - fe:clavia/intake/VersionDocxView.tsx "<DocxView"
  - fe:clavia/intake/documentEditing.ts "export const DOCUMENT_EDITING: boolean = import.meta.env.VITE_DOCUMENT_EDITING === '1'"
```
