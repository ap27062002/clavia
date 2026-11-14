---
id: chg.2026-11-14.phase-1-side-pane-off-comments-read-only
kind: change
title: Phase 1, the side pane beside a request's document is off and its comments are read only
slice: slice.phase-1-side-pane-off-comments-read-only
status: open
skill_version: git:none files:e3b0c442
---

# Phase 1, the side pane beside a request's document is off and its comments are read only

## 1. Why
Vinay Khatri's Phase 1 request of 14 Nov, with the PM's answers on Atlas LB-506 (dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only).
The app hides the side pane and every write on a thread behind two build switches, SIDE_PANE and COMMENT_WRITING, off by default, so Phase 2 turns them on.
Nothing on the backend changes. Upload a new version, Compare, Open in Word, the document's own menu and signing stay as they are.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-comment.r.phase-1-the-side-pane-is-off | added | part-4-requests/legal-comment/00-about.md | no side pane in Phase 1; the count opens the Comments tab |
| legal-comment.r.phase-1-comments-are-read-only | added | part-4-requests/legal-comment/00-about.md | threads read only, statuses read again on the Comments tab |
| legal-comment.r.phase-1-the-document-keeps-its-other-actions | added | part-4-requests/legal-comment/00-about.md | the five document actions stay |
| q.legal-comment-phase-1-side-pane-off | added | part-4-requests/legal-comment/00-about.md | answered on LB-506 |
| q.legal-comment-phase-1-keeps-the-document-actions | added | part-4-requests/legal-comment/00-about.md | answered on LB-506 |
| screen.request-page.tab-comments | added | screens/part-4-requests.md | the Comments tab |
| screen.request-page.comments-toggle | changed | screens/part-4-requests.md | hidden in Phase 1 |
| screen.request-page.comment-add | changed | screens/part-4-requests.md | hidden in Phase 1 |
| screen.request-page.comment-on-selection | changed | screens/part-4-requests.md | hidden in Phase 1 |
| screen.request-page.comment-reply | changed | screens/part-4-requests.md | hidden in Phase 1 |
| screen.request-page.comment-status | changed | screens/part-4-requests.md | drawn, does nothing, in Phase 1 |
| screen.request-page.doc-comment-count | changed | screens/part-4-requests.md | opens the Comments tab in Phase 1 |
| screen.requester-portal.comment-reply | changed | screens/part-4-requests.md | hidden in Phase 1 |
| screen.request-doc-playbook | changed | screens/part-4-requests.md | hidden in Phase 1 |
| screen.request-doc-ask | changed | screens/part-4-requests.md | hidden in Phase 1 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.phase-1-side-pane-off-comments-read-only
why: Phase 1 turns off the side pane beside a request's document and makes its comments read only
decisions: [dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only]
added: [legal-comment.r.phase-1-the-side-pane-is-off, legal-comment.r.phase-1-comments-are-read-only, legal-comment.r.phase-1-the-document-keeps-its-other-actions, q.legal-comment-phase-1-side-pane-off, q.legal-comment-phase-1-keeps-the-document-actions, screen.request-page.tab-comments]
changed: [screen.request-page.comments-toggle, screen.request-page.comment-add, screen.request-page.comment-on-selection, screen.request-page.comment-reply, screen.request-page.comment-status, screen.request-page.doc-comment-count, screen.requester-portal.comment-reply, screen.request-doc-playbook, screen.request-doc-ask]
removed: []
```

The rows are on their pages. The comment-writing rules of legal-comment are marked hidden in Phase 1 there, not removed.
