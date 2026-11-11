---
slice: slice.legal-document-edit-in-place-file-look
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb506
made_at: 2026-11-10T09:00:00Z
status: draft
slice_kind: bug
---

# Today: the request page's editable document does not look like the uploaded Word file

QA reopened LB-506 on 2026-11-10 (Zero Electric MNDA, Elite Semiconductor NDA, MSA_v2). The page was read on
origin/main before PR #435; the quotes are on the PR branch, where `drawPage` moved from `LiveDocEditor.tsx` into
`data/liveDocMd.ts` and was fixed. The backend half of f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes
(the live doc carries the clause numbers and tracked changes) was done on 6 Nov; this slice is the frontend drawing half.

LB-537 (QA, 2026-11-10, "The alignment in app doc editor still do not match the document") reuses this slice: its gap row is
still confirmed and the rule is the same. Measured on origin/main after PR #435 (Zero, Elite, MSA): every paragraph drawn with
a 23.9px line and a fixed 0/10px space before/after (file: 24 / 14.4 / 16px lines, 0 to 16px spacing), right indents dropped
(83 MSA paragraphs, 46 to 67px), repeated spaces squeezed to one, tab-aligned signature lines collapsed, tables drawn with
light grey borders, left-aligned cells and a bold grey header, and Zero's white placeholder drawn black. The user decided
these are drawn only: nothing new is saved (claims t.07 to t.15), but one stored-text change: repeated spaces typed or kept in an edited block are no longer collapsed on save, and a typed line break is saved as one.

A user report (2026-11-11, "the bullets are not appearing", with the Word file) reuses this slice: the upload stores a Word list
as a `list` block (`- item` per line), drawn as a ul, but Tailwind's reset sets `list-style: none` on every ul and ol and
`.rqp-live` never set it back, so no bullet and no list number was drawn; the file's preview drew a Symbol-font bullet
(U+F0B7) as an empty box. Drawing only: the stored blocks already hold the list, nothing new is saved (claims t.16 to t.20).

An audit of #475 (2026-11-11, user approved a separate fix) reuses it again for two drawing gaps, checked with a synthetic
Word file (a numbered list in three levels, a "%1.%2." level under a lettered one, and shaded table cells): a numbered list
inside a list was drawn 1., 2. at every level on the page, because `.rqp-live` set `decimal` on every ol; the file's
preview drew a "%1.%2." level as "1.1." where Word draws "A.1.", because docx-preview gives every number in a level the
level's own format; and the page drew every table cell unshaded, because `cellLook` wrote `background:transparent` and
`tableLook` never read the cell's fill (the file's white header words on navy were drawn white on white). Drawing only:
stored blocks and save output are unchanged (claims t.21 to t.26). The upload keeps Word's own numbers as words, so a
stored numbered item already shows the file's a., i.; the upload also stores a bulleted item at any level as a flat
`- item`, which only a stored-shape change could nest (point o.01).

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.edit-in-place.r.the-page-follows-the-files-layout | rule-differs | legal-document.edit-in-place.r.the-page-follows-the-files-layout | a block drawn from its file line's runs dropped its clause number; a Word "Heading N" clause was drawn whole-bold at heading size; an edited paragraph lost the file's alignment and indents |

Seeds given to find_touched.py: legal-document.edit-in-place.r.the-page-follows-the-files-layout, screen.request-page.live-doc.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row the seeds reach (changes a link to legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | a row the seeds reach (ripple on a link to legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-comment.l.document | part-4-requests/legal-comment/00-about.md | not touched | a row the seeds reach (points at legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (changes a link to legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-comment.sync-comment~legal-comment.l.document | part-4-requests/legal-comment/sync-comment.md | not touched | a row the seeds reach (ripple on a link to legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (thing of a seed); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.delete | part-4-requests/legal-document/delete.md | not touched | a row the seeds reach (changes a link to legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.delete~legal-comment.l.document | part-4-requests/legal-document/delete.md | not touched | a row the seeds reach (ripple on a link to legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.delete~legal-email.l.attachment-document | part-4-requests/legal-document/delete.md | not touched | a row the seeds reach (ripple on a link to legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.delete~legal-email.l.document | part-4-requests/legal-document/delete.md | not touched | a row the seeds reach (ripple on a link to legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.delete~legal-request.l.main-document | part-4-requests/legal-document/delete.md | not touched | a row the seeds reach (ripple on a link to legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (seed action); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.k.call-fails | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.k.changed-while-open | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.k.copy | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.k.deleted-link | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.k.empty-input | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.k.input-while-busy | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.k.outside | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.k.same-time | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.k.time | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.k.too-many | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.k.who-may | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.a-clash-asks-whose-words-stay | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.a-failed-read-or-save-says-why | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.a-failed-snapshot-does-not-stop-the-upload | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.a-read-only-document-says-why | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.compare-with-edits | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.each-save-records-its-editor | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.names-on-paragraphs | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.others-saved-words-reach-the-page | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.paragraphs-and-headings-only | part-4-requests/legal-document/edit-in-place.md | reads | a heading stays a heading tag in the file's look, so the outline and the save still read it | t.03 |
| legal-document.edit-in-place.r.restart-approval-after-a-closed-tab | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place | part-4-requests/legal-document/edit-in-place.md | reads | the page is still drawn in the file's look and saved per block; the fix keeps a clause's number in what is saved | t.06 |
| legal-document.edit-in-place.r.the-page-follows-the-files-layout | part-4-requests/legal-document/edit-in-place.md | changes | seed and gap row; its target text is kept (decided by PM option 2) and the drawing must follow it | t.01, t.02, t.03, t.04, t.05 |
| legal-document.edit-in-place.r.typed-text-stays-on-its-version | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.typing-makes-no-version | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.who-may | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.word-and-the-page-edit-at-once | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.t.clash | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.t.edited-in-place | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.t.lost | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.t.names | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.t.read-only | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.t.restart-approval | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.t.save-line | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place.t.word-clash | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place~legal-activity.l.request | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.edit-in-place~legal-document.l.artifact | part-4-requests/legal-document/edit-in-place.md | not touched | a row the seeds reach (row of legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.history.version-line | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (history rule of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.keep.for-ever | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (keep rule of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.l.artifact | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.l.contract | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.l.editor-session-users | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.l.last-edited-by | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.l.signing-envelope | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.s.declined | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.s.out-for-signature | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.s.removed | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.s.signed | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-document.s.voided | part-4-requests/legal-document/00-about.md | not touched | a row the seeds reach (row of legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | a row the seeds reach (changes a link to legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-email.create~legal-email.l.attachment-document | part-4-requests/legal-email/create.md | not touched | a row the seeds reach (ripple on a link to legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-email.create~legal-email.l.document | part-4-requests/legal-email/create.md | not touched | a row the seeds reach (ripple on a link to legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-email.l.attachment-document | part-4-requests/legal-email/00-about.md | not touched | a row the seeds reach (points at legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-email.l.document | part-4-requests/legal-email/00-about.md | not touched | a row the seeds reach (points at legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | a row the seeds reach (points at legal-document); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| screen.request-page.live-doc | screens/part-4-requests.md | reads | seed: the editable page the rule draws | t.01, t.03 |
| screen.request-page.live-doc-clash | screens/part-4-requests.md | not touched | a row the seeds reach (control calls legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| screen.request-page.live-doc-names | screens/part-4-requests.md | not touched | a row the seeds reach (control calls legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| screen.request-page.live-doc-toolbar | screens/part-4-requests.md | not touched | a row the seeds reach (control calls legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| screen.request-page.live-doc-word-clash | screens/part-4-requests.md | not touched | a row the seeds reach (control calls legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |
| screen.request-page.restart-approval-prompt | screens/part-4-requests.md | not touched | a row the seeds reach (control calls legal-document.edit-in-place); the fix changes only how the page draws the file | n/a: the fix changes only how the page draws the file |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/ENTITY_TYPE/legal_activity_1.json | 1 | 1 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: names table legal_comment, legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/ENTITY_TYPE/legal_request_3.json | 3 | 3 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: names table legal_comment, legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json | 11 | 11 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: names table legal_comment, legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: names table legal_comment, legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json | 16 | 16 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: names table legal_comment, legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: names table legal_comment, legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json | 12 | 12 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: names table legal_comment, legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: names table legal_comment, legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json | 3 | 3 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: names table legal_comment, legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: names table legal_document, legal_email; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: names table legal_document, legal_email, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: names table legal_email; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: names table legal_email; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: names table legal_email; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: names table legal_comment; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_4.json | 4 | 4 | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:App.tsx | n/a | n/a | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | yes | mounts the editable page and calls drawPage with the file's lines; read for the save of a clause's number |
| fe:clavia/intake/docxRuns.ts | n/a | n/a | yes | reads the file as docx-preview draws it: each line's runs, spacing, colours, tab places and tables (LB-537) |
| fe:clavia/intake/tabGaps.ts | n/a | n/a | yes | sets each tab spacer's width, and the keys and caret beside a spacer (LB-537) |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: names table legal_comment; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: names table legal_comment; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/contracts.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: names table legal_comment, legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: names table legal_document; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: names table legal_comment; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: names table legal_document, legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/signing.ts | n/a | n/a | no | skipped: names table legal_request; the fix is frontend drawing only (data/liveDocMd.ts, clavia.css), no store or automation changes |
| fe:data/liveDocMd.ts | n/a | n/a | yes | added by reader: drawPage, leadNumber and fileLook, the page's markup in the Word file's look |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the .rqp-live heading style and the data-file-look rule that sets it aside |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | When a block's words match its file line, the page draws it from the line's runs and puts the clause number its markdown starts with ("1.", "1.1", "(a)") before the runs when the line lacks it, as Word draws it. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "if (num && runs.length && !lines[best].text.trimStart().startsWith(num))" | yes |
| t.02 | A block also matches its line when only the clause number differs between the outline's words and the line. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "const bare = num && kt.startsWith(num) ? kt.slice(num.length) : kt" | yes |
| t.03 | A heading drawn in the file's look carries data-file-look; it stays a heading tag, so the outline and the save still read it as one. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "const fileLook = (html: string, bold = false) =>" | yes |
| t.04 | The page's heading style (22px, 600) is set aside for a heading in the file's look, so its runs decide weight and size and its line height is a paragraph's. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/clavia.css ".rqp-live :is(h1, h2, h3, h4, h5, h6)[data-file-look] { font-size: 14.5px; font-weight: 400;" | yes |
| t.05 | A block saved with sizes after an edit is still matched to its line and takes the line's alignment and indents. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "if (sized) return fileLook(lend(withLook(blockToHtml(b.id, b.md), look), line))" | yes |
| t.06 | The editor draws the page with drawPage from the live doc's blocks and the file's lines, so the number drawn is in the element a save reads. | legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place | fe:clavia/intake/LiveDocEditor.tsx "html.current = blocks.length ? drawPage(blocks, kinds, file.paras, file.tables)" | yes |
| t.07 | A matched block is drawn with its file line's line height, space before and after and right indent, as draw-only css on its tag; `blockStyle` keeps none of these, so the save reads back what main reads. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "const css = [st, line.space && esc(line.space), size && `font-size:${size}pt`].filter(Boolean).join(';')" | yes |
| t.08 | The file's line spacing, space before and after and right indent are read off docx-preview's drawing, the space before only on a paragraph's first line and after only on its last. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/intake/docxRuns.ts "marginTop: i === 0 ? pcs.marginTop : '0px'," | yes |
| t.09 | A run's own colour (not black) is drawn in a span inside the run's size span, which the save reads as no style. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/intake/docxRuns.ts "color: runColor(cs.color)," | yes |
| t.10 | Paragraphs, headings, list items and table cells keep their repeated spaces on the page, and a long word breaks at the page's edge. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/clavia.css ".rqp-live :is(p, h1, h2, h3, h4, h5, h6, li, blockquote) { white-space: pre-wrap; overflow-wrap: anywhere; }" | yes |
| t.11 | A gap in a tab-aligned line that is one of the file's tab places (a real tab in the file's line) is a spacer the caret cannot enter, as wide as it takes for the words after it to start where the file draws them, paired by the words after it; a gap the file does not have is drawn one space wide; its spaces stay in the text. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "function withGaps(html: string, tabs: TabPlace[], fileText = ''): string {" | yes |
| t.12 | A shown-only table is drawn in the look of the file's table in the same place (the n-th to the n-th) when it has the same rows and columns: its width, each cell's alignment, size, weight and borders, and words in their own ink. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "const file = tables[tableAt++]" | yes |
| t.13 | A block whose outline words are unlike every file line (a signature line whose underscores the service dropped) takes a close line's spacing, size and tab places by its own words, drawn only, but not its alignment or indent; each file line is lent once, in order. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "return lend(html, lines[near], mainSize(lines[near].runs))" | yes |
| t.14 | A row of three or more spaces is drawn as wide as the file draws it before the same words (underlined where the file underlines it), else one space wide; the rest of its spaces stay in the text, in a spacer drawn 0 wide. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "export function withBlanks(html: string, line?: { text: string; runs: DocxRun[] }): string {" | yes |
| t.15 | Backspace or Delete beside a spacer takes one of its spaces at a time (a spacer drawn 0 wide all at once), removed or struck as Track changes says; a line break the browser types as a new-line character is saved as a line break. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/intake/tabGaps.ts "export function takeSpace(g: HTMLElement, back: boolean): Range {" | yes |
| t.16 | A Word list (bullets or numbers) is stored as a `list` block, `- item` per line, and drawn as a ul or ol; the page now sets the markers Tailwind's reset takes off every ul and ol (a saved snapshot is drawn in .rqp-live too) (•, o, ▪ by level; 1. for a numbered list). | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/clavia.css ".rqp-live ul { list-style-type: disc; }" | yes |
| t.17 | A list item whose words start with its own clause number ("1.", "1.1.", "2.2 The", "b)", "(iv)"; a word that only looks like one ("v. Smith", "2.5 hours") keeps its bullet) is drawn with no bullet too, as Word draws none. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "const li = (i: string) => (tag === 'ul' && OWN_NUMBER.test(i) ? '<li data-own-number>' : '<li>')" | yes |
| t.18 | A list block takes its first file line's left indent and the bullet Word shows (a Symbol or Wingdings character mapped to •, ▪, ➢, ✓), drawn only, when every item matches the file lines in order; it claims no line, so the blocks after it match as before. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "if (/^<(ul|ol) /.test(html)) return listLook(html, b.md)" | yes |
| t.19 | A list inside a list is drawn as nested lists in a block shown and not edited, read back from its stored markdown. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "const nested = /!" | yes |
| t.20 | The Word file's preview draws a bullet written in a symbol font as the character Word shows, not an empty box. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/shared/DocxPreview.tsx "fixBulletStyles(host, await" | yes |
| t.21 | A numbered list inside a list on the page counts in Word's own order by level: 1., then a., then i., then 1. again; a list typed or written as markdown (the upload keeps the file's numbers as words). | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/clavia.css ".rqp-live :is(ul, ol) ol { list-style-type: lower-alpha; }" | yes |
| t.22 | An item of a nested list whose words start with its own clause number ("(a)", "b)", "1.1.") shows no bullet, as at the top level (t.17). | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "OWN_NUMBER.test(m[3]) ? ' data-own-number' : ''" | yes |
| t.23 | The Word file's preview draws each number of a numbered level in its own level's format from the file's numbering ("%1.%2." under a lettered level is "A.1."; a legal level keeps "1.1."; a level with no format counts 1., a., i.); a format with no CSS style is left as drawn. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/shared/docxBullets.ts "export function fixNumberCss(css: string, levels?: Map<string, Map<number, NumberLevel>>): string {" | yes |
| t.24 | A shown-only table matched to the file's table (t.12) draws each cell in the file's fill (w:shd), drawn only; none, transparent, "auto" and white are drawn as before. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "`background:${fill ?? 'transparent'}`," | yes |
| t.25 | On a dark fill the page draws the cell's words white, as Word draws its automatic colour (WCAG contrast); a run with an ink of its own keeps it. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:data/liveDocMd.ts "fill && darkFill(fill) && 'color:#ffffff'," | yes |
| t.26 | The Word file's preview already draws each cell's fill (docx-preview); a cell whose fill is dark is marked, and its words with no colour of their own are drawn white. | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/shared/DocxPreview.tsx "if (fill && darkFill(fill)) cell.dataset.darkFill = ''" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the page reads the live doc's blocks and the file's lines; the fix writes no field and no id, so neither json path find_touched.py listed (legal-document lastEdited.userId, legal-document signing.envelopeId) is read or written | 0 |
| used-by | grep for drawPage, leadNumber, fileLook and data-file-look in app/src: only LiveDocEditor.tsx, liveDocMd.ts, its test and clavia.css | 0 |
| history | drawing writes nothing; a save writes the same history row as before (legal-document.history.version-line) | 0 |
| timer | none: the page draws when the editor mounts or the live doc changes | 0 |
| shared-code | the .rqp-live heading rules are shared with headings not drawn in the file's look; the new rule is scoped to [data-file-look] | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | a heading in the file's look | the page's heading style | clavia.css | changing .rqp-live h2/h3 itself would also change headings the page draws from markdown, so the fix is scoped to [data-file-look] | legal-document.edit-in-place.r.the-page-follows-the-files-layout | fe:clavia/clavia.css ".rqp-live h2 { font-size: 22px; font-weight: 600; margin: 18px 0 8px; }" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: part
- LB-537: line spacing, space before and after, right indent, repeated spaces, tab-aligned lines, table look and run colour did not follow the file on main after PR #435; the PR branch draws them (t.07 to t.15), draw only, but for repeated spaces kept on save.
- Alignment, indents and tables already followed the file on main. Clause numbers, a Word heading's look and an edited paragraph's alignment did not (the gap row); the PR branch fixes them (t.01 to t.05). The rule's sentence "clause numbering as in the file ... not built yet" is for write-back to update.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The upload (`Legal Document | Add`'s docx reader) stores a bulleted item at any Word level as a flat `- item`, so the page cannot draw a bullet list's levels; nesting it would change the stored blocks. Not done in the drawing fix (2026-11-11). | yes: stored data shape | t.21 |
