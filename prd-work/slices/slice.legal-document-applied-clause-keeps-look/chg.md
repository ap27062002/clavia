---
id: chg.2026-11-11.legal-document-applied-clause-keeps-look
kind: change
title: An applied clause keeps the Word file's look
slice: slice.legal-document-applied-clause-keeps-look
status: open
---

# An applied clause keeps the Word file's look

## 1. Why
LB-541: Apoorva Ankit found that Apply broke the clause's font size, weight and style. The book is right (the page follows the file's layout and numbering); the code's draw paths missed it on a reload and on the live sync. The fix touches app/src only: `fe:data/liveDocMd.ts`, `fe:data/liveSync.ts` and `fe:clavia/intake/LiveDocEditor.tsx`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.the-page-follows-the-files-layout | changed | part-4-requests/legal-document/edit-in-place.md | rule text kept; the code must follow it; why: rule-differs:legal-document.edit-in-place.r.the-page-follows-the-files-layout.applied-clause-loses-look, d.01, d.02, d.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.legal-document-applied-clause-keeps-look
why: after Apply as tracked change, the clause was drawn in the editor's own look: no number, no bold title, a paragraph, the default size (LB-541)
decisions: []
added: []
changed: [legal-document.edit-in-place.r.the-page-follows-the-files-layout]
removed: []
```

### part-4-requests/legal-document/edit-in-place.md, 2. Rules

#### legal-document.edit-in-place.r.the-page-follows-the-files-layout · The page follows the Word file's alignment, indents, tables, numbering and tracked changes
**The system shall** draw the newest version closer to its uploaded Word file while it stays editable: each paragraph and heading in the file's alignment (left, centre, right or justified) and indents (left indent, first-line indent and hanging indent), tables as tables, clauses numbered as in the file, and the file's own tracked changes as marks by author; a paragraph **shall** keep its alignment and indents when its words are typed into, and they are saved with it as its font sizes are (a heading keeps neither once changed, as it is saved as a heading). Page layout, headers, footers and fonts **shall** stay out. Alignment, indents and tables are built; clause numbering as in the file and the file's tracked changes are not built yet, because the live doc an upload makes (`Legal Document | Add`) carries neither (f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes).
