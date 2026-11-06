---
slice: slice.legal-document-open-in-editor
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-514 dev agent
made_at: 2026-11-06T13:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-06.word-behind-band
skill_version: git:none files:e3b0c442
---

# Today: the request page says nothing when the Word file is behind the page

## 1. The ask
> Edits made in the app while someone has it open in Word reach Word at the next open, after everyone closes it. The band says "Changes made here reach Word after everyone closes it."

Apoorva Ankit answered yes on LB-514 (comment e_6aece9a32a78505607a6cfdd). Naman Kumar, after PR #407: show the band when Open in Word answers `behind`, or `editorFile.behind` is true; `editorFile.rebuildError` says why a file was not brought up to date.

Seeds given to find_touched.py: legal-document.open-in-editor, legal-document.f.editor-file.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity.legal-intake-update-field | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | part-4-requests/legal-activity/legal-intake-update-field.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-comment.l.document | part-4-requests/legal-comment/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-comment.sync-comment | part-4-requests/legal-comment/sync-comment.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-comment.sync-comment~legal-comment.l.document | part-4-requests/legal-comment/sync-comment.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.delete | part-4-requests/legal-document/delete.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.delete~legal-comment.l.document | part-4-requests/legal-document/delete.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.delete~legal-email.l.attachment-document | part-4-requests/legal-document/delete.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.delete~legal-email.l.document | part-4-requests/legal-document/delete.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.delete~legal-request.l.main-document | part-4-requests/legal-document/delete.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.f.editor-file | part-4-requests/legal-document/00-about.md | changes | the app type must carry `behind` and `rebuildError`, which the backend writes | t.04, t.06 |
| legal-document.history.version-line | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.keep.for-ever | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.l.artifact | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.l.contract | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.l.editor-session-users | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.l.last-edited-by | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.l.request | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.l.signing-envelope | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor | part-4-requests/legal-document/open-in-editor.md | reads | the action whose answer now carries `behind` | t.02, t.06 |
| legal-document.open-in-editor.k.call-fails | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.k.changed-while-open | part-4-requests/legal-document/open-in-editor.md | reads | the case the band answers: the page changes while Word has the file | t.05 |
| legal-document.open-in-editor.k.copy | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.k.input-while-busy | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.k.outside | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.k.part-done | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.k.same-time | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.k.time | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.k.who-may | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.r.a-documents-file-is-made-once | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.r.a-locked-document-opens-read-only | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.r.a-requests-folder-is-made-once | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file | part-4-requests/legal-document/open-in-editor.md | reads | the shared file holds the latest version only, so the band shows on the latest version only | t.03 |
| legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | part-4-requests/legal-document/open-in-editor.md | reads | the re-read brings a new `editorFile.behind` without a reload | t.08 |
| legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | part-4-requests/legal-document/open-in-editor.md | changes | the page must show the band while the Word file is behind; today it shows none | t.01, t.02, t.03, t.05 |
| legal-document.open-in-editor.r.who-may | part-4-requests/legal-document/open-in-editor.md | reads | the band shows to legal only, the roles that may open and type | t.09 |
| legal-document.open-in-editor.t.menu-item | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor.t.word-gets-it-later | part-4-requests/legal-document/open-in-editor.md | changes | the band's words are on no screen today | t.03 |
| legal-document.open-in-editor~kind.legal-document-editor.google | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor~kind.legal-document-editor.sharepoint | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.open-in-editor~legal-document.l.request | part-4-requests/legal-document/open-in-editor.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.s.declined | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.s.live | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.s.out-for-signature | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.s.removed | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.s.signed | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-document.s.voided | part-4-requests/legal-document/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-email.create | part-4-requests/legal-email/create.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-email.create~legal-email.l.attachment-document | part-4-requests/legal-email/create.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-email.create~legal-email.l.document | part-4-requests/legal-email/create.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-email.l.attachment-document | part-4-requests/legal-email/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-email.l.document | part-4-requests/legal-email/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| legal-request.l.main-document | part-4-requests/legal-request/00-about.md | not touched | listed by find_touched.py as a row of the thing or a link to it; the band reads no link, writes nothing and changes no rule of it | n/a: not touched by a screen note that writes nothing |
| screen.request-page.open-in-word | screens/part-4-requests.md | reads | the control whose answer may say `behind` | t.02 |

## 3. Code read
The code was read at origin/main 3de95a09, before this slice's build on branch lb-514-word-behind-band (PR #411). A checker reads it there: `git show origin/main:<path>`. After origin/main was merged in (6 Nov), the document mapping and Open in Word moved from RequestPage.tsx to requestDocuments.ts with the same lines, so t.01 and t.02 quote that file.

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/ENTITY_TYPE/legal_activity_1.json | 1 | 1 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/ENTITY_TYPE/legal_request_3.json | 3 | 3 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json | 11 | 11 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_5.json | 5 | 5 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_16.json | 16 | 16 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_25.json | 25 | 25 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json | 16 | 16 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json | 12 | 12 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json | 25 | 25 | yes | Legal Document \| SharePoint: op open writes `behind` and `rebuildError` and answers `behind` |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json | 3 | 3 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_4.json | 4 | 4 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:App.tsx | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:clavia/data/intake.ts | n/a | n/a | yes | the `IntakeDocument.editor` shape the page draws from |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:clavia/intake/requestDocuments.ts | n/a | n/a | yes | added by reader: after the merge of main, holds `readDocuments` (editorFile to the document row) and `useDocumentFiles` (Open in Word) moved out of RequestPage.tsx |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | maps `editorFile` to the session on the document row, calls Open in Word, draws the document pane |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:data/contracts.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:data/intakeActions.ts | n/a | n/a | yes | `useOpenInWord` and its answer type |
| fe:data/intakeRecords.ts | n/a | n/a | yes | the `LegalEditorFile` type and `liveEditorFile` |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |
| fe:data/signing.ts | n/a | n/a | no | skipped: names a legal table but neither reads nor writes `editorFile.behind` or `rebuildError` (grep of the file finds neither); the band is drawn from the request page alone |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Word session's mapped state carries who, since, version and Word's sync error; nothing says the file is behind. | legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | fe:clavia/intake/requestDocuments.ts "error: d.editorFile.syncError" | no |
| t.02 | A successful Open in Word sends the tab to the file and re-reads the documents; the answer's `behind` is not read. | legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | fe:clavia/intake/requestDocuments.ts "if (result.ok && result.url) {" | no |
| t.03 | Above the latest version the pane shows only the read-only reason, never a Word note. | legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | fe:clavia/intake/RequestPage.tsx "{editWhy && at === latestI && (" | no |
| t.04 | The app's `LegalEditorFile` type ends at `syncError`: no `behind`, no `rebuildError`. | legal-document.f.editor-file | fe:data/intakeRecords.ts "syncError?: string" | no |
| t.05 | A save on the page marks the version edited for the restart-approval ask only; nothing notes that Word now lacks it. | legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | fe:clavia/intake/RequestPage.tsx "onWrote={() =>" | no |
| t.06 | Legal Document \| SharePoint op open, when it cannot make the file again, writes `behind: true` and `rebuildError` on the file. | legal-document.f.editor-file | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "F('behind', true), F('rebuildError', say)" | yes |
| t.07 | Nothing on the page reads `rebuildError`, so no reason is shown, which is the question's default. | q.legal-document-word-rebuild-error-shown | fe:data/intakeRecords.ts "syncError?: string" | yes |
| t.08 | While any document has a live Word session the page re-reads the documents. | legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | fe:clavia/intake/RequestPage.tsx "const editingInWord = docs.some((d) => d.editor)" | yes |
| t.09 | Open in Word is offered to legal only on the pane's toolbar. | legal-document.open-in-editor.r.who-may | fe:clavia/intake/RequestPage.tsx "{legal && (" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep for `behind` and `rebuildError` readers in app/src; touched.json's json paths `lastEdited.userId` and `signing.envelopeId` are on legal-document but neither is read or written by the band | 0 |
| used-by | grep for `useOpenInWord`, `liveEditorFile` callers: RequestPage.tsx and commentWays.ts only | 0 |
| history | the action writes no history (`writes_history: []`); the band writes nothing | 0 |
| timer | the SharePoint idle timer stamps `reclaimedAt`, which ends a session; the band only reads it | 0 |
| shared-code | `liveEditorFile` is shared with commentWays.ts and is unchanged | 0 |
| copy | no copy of a document carries `editorFile` | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02, t.03, t.05 | legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | the page says "Changes made here reach Word after everyone closes it." while the file is behind | no band | wrong-fact |
| d.02 | t.04 | legal-document.f.editor-file | `editor-file` holds `behind` and `rebuildError` | the app type has neither | wrong-fact |

## 7. Already true?
Answer: no
- t.01, t.02, t.03, t.05: nothing reads `behind`, and no note is drawn.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Is `editorFile.rebuildError` shown, and where? (q.legal-document-word-rebuild-error-shown, for Apoorva Ankit) | no | t.07 |
