---
id: dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only
kind: decision
title: Phase 1 turns off the side pane beside a request's document and makes its comments read only; the document's other actions stay
status: agreed
---

# Phase 1 turns off the side pane beside a request's document and makes its comments read only; the document's other actions stay

## 1. Question
Vinay Khatri asked on 2026-11-14, for the Phase 1 delivery, for the editor and the right panel to go
off and for comments to be read only, with live statuses and the Comments tab's filters
(pm:request-2026-11-14-phase-1-side-pane-off-comments-read-only.md "The editor goes off for now as well as the right panel").
Two questions went to the PM on Atlas LB-506 (q.legal-comment-phase-1-side-pane-off and
q.legal-comment-phase-1-keeps-the-document-actions): what the right panel covers, and which of the
document's own actions stay while writing is off.

## 2. Choice

```decision
id: dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only
question: In Phase 1, is the side pane beside a request's document turned off, with comments read only in the Comments tab, and do the document's other actions stay?
options: [the side pane and every way into it off, comments read only in the Comments tab with live statuses, and upload a new version, Compare, Open in Word, delete a document and signing kept (recommended) | keep the side pane, read only]
chosen: the side pane and every way into it off, comments read only in the Comments tab with live statuses, and upload a new version, Compare, Open in Word, delete a document and signing kept
reason: answered by Apoorva Ankit on Atlas LB-506 on 2026-11-14, "yes" to question 2 and "yes, keep all five" to question 4 (pm:answers.md "the side pane next to the document (Comments, Playbook and Ask) is off, all of it"; pm:answers.md "upload a new version, Compare, Open in Word, delete a document and signing stay on"), following pm:request-2026-11-14-phase-1-side-pane-off-comments-read-only.md "the write / resolve / reopen we will take in phase 2"
door: one-way
decided_by: Apoorva Ankit (Atlas LB-506, her replies of 2026-11-14 to questions 2 and 4)
date: 2026-11-14
answers: [q.legal-comment-phase-1-side-pane-off, q.legal-comment-phase-1-keeps-the-document-actions]
changes: [legal-comment.r.phase-1-the-side-pane-is-off, legal-comment.r.phase-1-comments-are-read-only, legal-comment.r.phase-1-the-document-keeps-its-other-actions]
may_change_if: Phase 2 starts; the side pane and comment writing are kept behind the SIDE_PANE and COMMENT_WRITING build switches for that
```

## 3. Why
**One-way door.** It takes decided behaviour away from people for a phase (writing on comments, the
Playbook and Ask tabs beside a document), so a person decided it, not an agent.

**What it keeps.** Nothing is removed. The comment-writing rules stand and are marked hidden in Phase 1
on their page; the side pane and its writes come back when the build switches are turned on. Who may
read which thread does not change, and no stored data or automation changes.
