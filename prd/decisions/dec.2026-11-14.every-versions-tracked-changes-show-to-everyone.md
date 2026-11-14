---
id: dec.2026-11-14.every-versions-tracked-changes-show-to-everyone
kind: decision
title: Every version's tracked changes show to everyone who can open it, with who and when on hover
status: agreed
---

# Every version's tracked changes show to everyone who can open it, with who and when on hover

## 1. Question
With a request's document view only (dec.2026-11-13.the-request-document-is-view-only), the pane draws
each version's Word file with its tracked changes, following Vinay Khatri's
pm:request-2026-11-11-view-only-docx-preview.md "we will be keeping the tracking on right now always".
Before, an older version's preview drew none of its tracked changes, and a requester read the live doc
with people's tracked edits plain and only Clavia's marked. So the PM was asked, as question 6 of the
LB-537 comment, whether everyone who can open a version sees its tracked changes, older versions and
the people who asked for the work included, with the author and date on hover.

## 2. Choice

```decision
id: dec.2026-11-14.every-versions-tracked-changes-show-to-everyone
question: Should every version's tracked changes show to everyone who can open it, older versions and the people who asked for the work included, with who made each change and when on hover?
options: [yes: every version's tracked changes for everyone who can open it, with author and date on hover (recommended) | only the legal side sees people's tracked changes, requesters see the words as they now read | older versions drawn without their tracked changes, as before]
chosen: yes: every version's tracked changes for everyone who can open it, with author and date on hover
reason: answered by Apoorva Ankit on Atlas LB-537 on 2026-11-14, "yes" (pm:answers.md "every version's tracked changes show to everyone who can open it, older versions and the people who asked for the work included, and pointing at a change shows its author and date"), the recommended option, following pm:request-2026-11-11-view-only-docx-preview.md "we will be keeping the tracking on right now always"
door: one-way
decided_by: Apoorva Ankit (Atlas LB-537, her reply of 2026-11-14 to question 6 of our comment)
date: 2026-11-14
answers: [q.legal-document-view-only-tracked-changes-for-everyone]
changes: [legal-document.edit-in-place.r.tracked-changes-shown-to-everyone]
may_change_if: the PM team asks to hide the legal side's tracked edits, or their authors, from requesters or the deal team
```

## 3. Why
**One-way door.** It is a privacy and permissions call: the names of the people who made each change,
and when, are shown to requesters and the deal team, who did not see them before. So a person decided
it, not an agent.

**What it changes.** legal-document.edit-in-place.r.tracked-changes-shown-to-everyone moves from
unknown to decided. Nothing is built for it: the view-only pane on main already draws every version's
tracked changes for everyone who can open it, with who and when on hover
(fe:clavia/shared/docxView/render.ts "renderChanges: true,"). Nothing is stored and nothing is sent.

**Still open.** q.legal-comment-view-only-anchored-comments and
q.legal-document-view-only-apply-from-the-tabs were not in this answer and stay open.
