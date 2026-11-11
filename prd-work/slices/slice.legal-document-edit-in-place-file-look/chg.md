---
id: chg.2026-11-10.legal-document-edit-in-place-file-look
kind: change
title: The request page keeps the file's clause numbers, bold and alignment
slice: slice.legal-document-edit-in-place-file-look
status: open
---

# The request page keeps the file's clause numbers, bold and alignment

## 1. Why
LB-506 (reopened by QA on 2026-11-10): the editable page dropped the file's clause numbers, drew Word "Heading N"
clauses whole-bold at heading size, and lost an edited paragraph's alignment. The book rule is right and decided
(PM option 2, dec.2026-11-06.the-page-is-closer-to-the-file) and keeps its text; the code must follow it. The fix
touches app/src only: `fe:data/liveDocMd.ts`, `fe:clavia/clavia.css` and `fe:clavia/intake/LiveDocEditor.tsx`.
No backend change.

LB-537 (QA, 2026-11-10) reopens the same rule: the page did not take the file's line spacing, space before and after,
right indent, repeated spaces, tab-aligned lines, table look or run colour. The rule's text is kept; the code follows it,
drawn only (the user decided nothing new is saved). Touches `fe:data/liveDocMd.ts`, `fe:clavia/intake/docxRuns.ts`,
`fe:clavia/intake/tabGaps.ts`, `fe:clavia/intake/LiveDocEditor.tsx` and `fe:clavia/clavia.css`. No backend change.

A user report (2026-11-11) reopens it for lists: the file's bullets and list numbers were not drawn on the page, and the
file's preview drew a Symbol-font bullet as an empty box. The rule's text is kept ("clauses numbered as in the file"); the
code follows it, drawn only: the stored `list` blocks are unchanged. Touches `fe:clavia/clavia.css`, `fe:data/liveDocMd.ts`,
`fe:clavia/intake/docxRuns.ts`, `fe:clavia/shared/DocxPreview.tsx` and a new `fe:clavia/shared/docxBullets.ts`. No backend change.

An audit of #475 (2026-11-11) reopens it for list levels and cell colours: a numbered list inside a list was drawn 1., 2.
at every level, the file's preview drew a "%1.%2." level in one format, and the page dropped every table cell's fill. The
rule's text is kept ("clauses numbered as in the file", "tables as tables"); the code follows it, drawn only: stored blocks
and save output are unchanged. Touches `fe:clavia/clavia.css`, `fe:data/liveDocMd.ts`, `fe:clavia/intake/docxRuns.ts`,
`fe:clavia/shared/DocxPreview.tsx` and `fe:clavia/shared/docxBullets.ts`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.the-page-follows-the-files-layout | changed | part-4-requests/legal-document/edit-in-place.md | target text kept; the code must follow it; why: rule-differs:legal-document.edit-in-place.r.the-page-follows-the-files-layout, t.01, t.03, t.05; LB-537: t.07 to t.15; lists (2026-11-11): t.16 to t.20; list levels and cell fills (2026-11-11): t.21 to t.26 |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.legal-document-edit-in-place-file-look
why: the request page's editable document did not follow the Word file's numbering, bold and alignment
decisions: []
added: []
changed: [legal-document.edit-in-place.r.the-page-follows-the-files-layout]
removed: []
```

### part-4-requests/legal-document/edit-in-place.md, 2. Rules

#### legal-document.edit-in-place.r.the-page-follows-the-files-layout · The page follows the Word file's alignment, indents, tables, numbering and tracked changes
**The system shall** draw the newest version closer to its uploaded Word file while it stays editable: each paragraph and heading in the file's alignment (left, centre, right or justified) and indents (left indent, first-line indent and hanging indent), tables as tables, clauses numbered as in the file, and the file's own tracked changes as marks by author; a paragraph **shall** keep its alignment and indents when its words are typed into, and they are saved with it as its font sizes are (a heading keeps neither once changed, as it is saved as a heading). Page layout, headers, footers and fonts **shall** stay out. Alignment, indents and tables are built; clause numbering as in the file and the file's tracked changes are not built yet, because the live doc an upload makes (`Legal Document | Add`) carries neither (f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes).

```rule
id: legal-document.edit-in-place.r.the-page-follows-the-files-layout
ears: ubiquitous
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-06.the-page-is-closer-to-the-file
questions: [q.legal-document-the-page-is-closer-to-the-file]
examples: [legal-document.edit-in-place.x.a-centred-title-and-a-hanging-clause]
proofs: []
sources:
  - pm:answers.md "alignment and indents, tables, and the file's tracked changes shown as marks by author"
  - pm:answers.md "Page layout, headers, footers and fonts stay out."
  - fe:clavia/intake/docxRuns.ts "l.look = paraLook(pcs.textAlign, pcs.marginLeft, i === 0 ? pcs.textIndent : '0px') || undefined"
  - fe:data/liveDocMd.ts "first !== 0 && `text-indent:${first}px`"
```
