---
slice: slice.phase-1-side-pane-off-comments-read-only
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-phase-1-side-pane-off
made_at: 2026-11-14T05:00:00Z
status: draft
slice_kind: feature
skill_version: git:none files:e3b0c442
---

# Today: the side pane beside a request's document, and writing on its comments

Read on origin/main (after PR #478). The request page drew a side pane beside the document, opened by
the document bar's Comment button, by a document row's comment count and by selecting words, with
Comments, Playbook and Ask Clavia tabs. Every place a thread showed (the side pane, the Comments tab,
the requester view) offered a reply box with @mentions, resolve and reopen, and to its author edit and
delete, and to legal reassign. The comments were read again on focus and every minute only while a
Word session was open.

## 1. The ask
> The editor goes off for now as well as the right panel

> the user should be able to see comments done if any in the doc / version ( replies should appear as reply , tagged person as being tagged etc rule remains the same) . the write / resolve / reopen we will take in phase 2

> the comments their live statuses should be fetched and the filter should work as in comments tab

(Vinay Khatri, 14 Nov 2026; pm:request-2026-11-14-phase-1-side-pane-off-comments-read-only.md. The PM's answers to questions 2 and 4 are on Atlas LB-506.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-comment.r.phase-1-the-side-pane-is-off.pane-drawn | rule-differs | legal-comment.r.phase-1-the-side-pane-is-off | the side pane and its three ways in were drawn |
| rule-differs:legal-comment.r.phase-1-comments-are-read-only.writes-offered | rule-differs | legal-comment.r.phase-1-comments-are-read-only | every thread offered writes; the Comments tab was not read again while on screen |

Seeds given to find_touched.py: legal-comment.r.phase-1-the-side-pane-is-off, legal-comment.r.phase-1-comments-are-read-only.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-comment.r.phase-1-the-side-pane-is-off | part-4-requests/legal-comment/00-about.md | changes | seed and gap row | t.01, t.02 |
| legal-comment.r.phase-1-comments-are-read-only | part-4-requests/legal-comment/00-about.md | changes | seed and gap row | t.03, t.04, t.05 |
| legal-comment.r.phase-1-the-document-keeps-its-other-actions | part-4-requests/legal-comment/00-about.md | reads | nothing about upload, Compare, Open in Word, delete or signing changes | t.06 |
| screen.request-page.comments-toggle | screens/part-4-requests.md | changes | hidden in Phase 1 | t.01 |
| screen.request-page.comment-on-selection | screens/part-4-requests.md | changes | hidden in Phase 1 | t.02 |
| screen.request-page.doc-comment-count | screens/part-4-requests.md | changes | opens the Comments tab in Phase 1 | t.02 |
| screen.request-page.comment-add | screens/part-4-requests.md | changes | hidden in Phase 1 | t.03 |
| screen.request-page.comment-reply | screens/part-4-requests.md | changes | hidden in Phase 1 | t.03 |
| screen.request-page.comment-status | screens/part-4-requests.md | changes | drawn, does nothing, in Phase 1 | t.03 |
| screen.requester-portal.comment-reply | screens/part-4-requests.md | changes | hidden in Phase 1 | t.04 |
| screen.request-page.tab-comments | screens/part-4-requests.md | adds | the tab had no row; the one place comments show in Phase 1 | t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | the side pane, its openers, the Comments tab and the re-read of the comments |
| fe:clavia/intake/CommentsPane.tsx | n/a | n/a | yes | the side pane and the Comments tab's threads and their writes |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | yes | the requester view's threads |
| fe:clavia/intake/commentWays.ts | n/a | n/a | yes | the reply and status rules, unchanged |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The side pane and the Comment button are drawn only with the SIDE_PANE build switch on, off by default. | legal-comment.r.phase-1-the-side-pane-is-off | fe:clavia/intake/RequestPage.tsx "{SIDE_PANE && cmtShown && !chgOpen && (" | yes |
| t.02 | With the switch off, a row's comment count opens the Comments tab on its document, and selecting words offers no Comment. | legal-comment.r.phase-1-the-side-pane-is-off | fe:clavia/intake/RequestPage.tsx "if (rowCommentsOpen() === 'tab') {" | yes |
| t.03 | With the COMMENT_WRITING build switch off, a thread offers no reply, status change, edit, delete or reassign, and no new comment is started; replies, names and filters are drawn as before. | legal-comment.r.phase-1-comments-are-read-only | fe:clavia/intake/commentWriting.ts "if (!writing) return { canReply: false, canChangeStatus: false }" | yes |
| t.04 | The requester view's threads follow the same switch. | legal-comment.r.phase-1-comments-are-read-only | fe:clavia/intake/RequesterPortal.tsx "{...commentRights(c, isLegal, meId)}" | yes |
| t.05 | While the Comments tab is on screen and the browser tab is in view, the comments are read again once a minute. | legal-comment.r.phase-1-comments-are-read-only | fe:clavia/intake/commentWriting.ts "return s.visible && (s.editingInWord || s.commentsTab)" | yes |
| t.06 | Upload a new version, Compare, Open in Word, delete a document and signing are not touched by either switch. | legal-comment.r.phase-1-the-document-keeps-its-other-actions | fe:clavia/intake/RequestPage.tsx "onClick={() => download(doc, ver)}" | yes |
