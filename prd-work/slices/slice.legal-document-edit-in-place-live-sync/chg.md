---
id: chg.2026-11-06.legal-document-edit-in-place-live-sync
kind: change
title: The open document keeps in step with Word and other people, settles Word's clashes on the paragraph, and names who is in each paragraph
slice: slice.legal-document-edit-in-place-live-sync
status: open
---

# The open document keeps in step with Word and other people

## 1. Why
Apoorva Ankit asked for live sync "just like native Word" (LB-507) and chose the short-delay merge plus names on
paragraphs (pm:answers.md "Recommended: this plus names on paragraphs."). The backend half is #406. The request
page still redraws on Word's text and never reads other people's saves. App only: `fe:clavia/intake/LiveDocEditor.tsx`,
`fe:clavia/intake/RequestPage.tsx`, `fe:data/liveSync.ts`, `fe:data/intakeActions.ts`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.others-saved-words-reach-the-page | added | part-4-requests/legal-document/edit-in-place.md | every 5 s, in view, changed paragraphs in place; never the caret's or unsaved ones; full reload keeps the caret; why: t.01, t.02, t.05 |
| legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it | added | part-4-requests/legal-document/edit-in-place.md | "Changed in Word by <name>" with Use Word's / Keep this, legal only; why: t.04, t.06 |
| legal-document.edit-in-place.r.names-on-paragraphs | added | part-4-requests/legal-document/edit-in-place.md | names of others beside their paragraph, legal only; why: t.06 |
| legal-document.edit-in-place.r.word-and-the-page-edit-at-once | changed | part-4-requests/legal-document/edit-in-place.md | note: both halves built; why: t.01 |
| screen.request-page.live-doc-word-clash | added | screens/part-4-requests.md | the clash line on a paragraph |
| screen.request-page.live-doc-names | added | screens/part-4-requests.md | the names beside a paragraph |

## 3. New and changed rows in full

```change
id: chg.2026-11-06.legal-document-edit-in-place-live-sync
why: the request page does not show Word's merged text or other people's saves while a document is open, and has no clash or presence UI
decisions: []
added: [legal-document.edit-in-place.r.others-saved-words-reach-the-page, legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it, legal-document.edit-in-place.r.names-on-paragraphs, screen.request-page.live-doc-word-clash, screen.request-page.live-doc-names]
changed: [legal-document.edit-in-place.r.word-and-the-page-edit-at-once]
removed: []
```

The rule texts are as written in the book page (edit-in-place.md, section 2).
