---
slice: slice.legal-document-edit-in-place-live-sync
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-507-part-2
made_at: 2026-11-06T18:00:00Z
status: draft
slice_kind: feature
---

# Today: the open document does not keep in step with Word or with other people

The code below is `main` at 3de95a09 (2026-11-06), after the backend half (#406).

## 1. The ask
> There needs to be a live sync between changes in microsoft word and app as well as while multiple people editing inside the app just like native word

(Apoorva Ankit on LB-507, 2026-11-05.) The ask is narrowed by her answer on LB-507, 2026-11-06:
pm:answers.md "Recommended: this plus names on paragraphs.", and by Naman Kumar's spec of what the page must
call (Atlas comments e_6aed8354fca19c09b497efcc and e_6aed88032a78505607ade9ac).

No gap row in `prd-work/gaps/gaps.json` names this slice: the work comes from the decided rule
legal-document.edit-in-place.r.word-and-the-page-edit-at-once and the open finding
f.2026-11-05-word-text-replaces-the-live-doc-wholesale.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.word-and-the-page-edit-at-once | part-4-requests/legal-document/edit-in-place.md | changes | its note says the merge is not built; the backend built it in #406 | t.01, t.02 |
| legal-document.edit-in-place.r.a-clash-asks-whose-words-stay | part-4-requests/legal-document/edit-in-place.md | reads | a paragraph the sync cannot take ends in this clash | t.03 |
| screen.request-page.live-doc | screens/part-4-requests.md | reads | the editor the sync runs in | t.01 |
| legal-document.f.editor-file | part-4-requests/legal-document/00-about.md | reads | `editorFile.clashes`, written by Legal Document \| Add since #406 | t.04 |

## 3. Code read
| id | file | what it does today |
|---|---|---|
| t.01 | app/src/clavia/intake/RequestPage.tsx | the editor's key holds `wordMark` (`editorFile.liveRev ?? textHash`), so every time Word's text lands the whole editor is drawn again: fe:clavia/intake/RequestPage.tsx "key={`${doc.id}:${doc.versions.length}:${doc.wordMark ?? ''}`}" |
| t.02 | app/src/clavia/intake/LiveDocEditor.tsx | reads the live doc once when it opens (`reload`) and only again on Use theirs; nothing reads what other people saved while it is open |
| t.03 | app/src/clavia/intake/LiveDocEditor.tsx | a save refused by the guard holds the paragraph and offers Use theirs / Keep mine |
| t.04 | app/src/data/intakeRecords.ts | `LegalEditorFile` has no `clashes`; the page never shows a clash Word left |
| t.05 | app/src/data/intakeActions.ts | `useDocApi` lets through `/api/doc/<id>`, `/outline`, `/ops`, `/snapshot?entityVersion=` only, so `?sinceRev=` and `/read` are refused before the call |
| t.06 | app/src/data/callables.ts | no binding for Legal Document \| Word Clash (6aed7e12a3092015b2a682ee) or Legal Document \| Presence (6aed86143cbd706b6910fa8f): neither has an app data source |

## 4. Backend today (#406, orbit 2026-11-06)
Word's text is merged paragraph by paragraph; a paragraph both sides changed is stored on `editorFile.clashes`;
Word Clash settles one; Presence answers who else is in which paragraph (15 s per session). See
backend/docs/automations/legal-document-word-merge.md, legal-document-word-clash.md, legal-document-presence.md.
