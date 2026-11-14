---
who: Vinay Khatri
date: 2026-11-14
kind: request
part: part-4-requests
source: said in chat (Claude Code session), 2026-11-14, for the Phase 1 delivery; the PM's answers are on Atlas LB-506
---

# Request: Phase 1, the side pane is off and the document's comments are read only

Vinay Khatri's words, as given:

"The editor goes off for now as well as the right panel"

"the user should be able to see comments done if any in the doc / version ( replies should appear as reply , tagged person as being tagged etc rule remains the same) . the write / resolve / reopen we will take in phase 2"

"the comments their live statuses should be fetched and the filter should work as in comments tab"

## The PM's answers (Atlas LB-506, Apoorva Ankit, 2026-11-14)

Q2, asked: "\"Right panel off\" means the side area next to the document with Comments, Playbook and Ask. Turn all of it off? Comments stay in the Comments tab." Her answer: "yes".

Q4, asked: "Editing and writing comments are off. Should these stay on: upload a new version, Compare, Open in Word, delete a document, and signing?" Her answer: "yes, keep all five".

## What this says, read plainly

1. The side pane beside a request's document (its Comments, Playbook and Ask Clavia tabs) is not shown in Phase 1, nor anything that opens it.
2. Comments are read in the request's Comments tab: every thread with its replies nested under it and its mentions drawn as names, filtered as the tab filters today. Who sees which thread does not change.
3. Nobody writes on a comment in Phase 1: no new comment, reply, resolve, reopen, edit, delete or reassign. These come back in Phase 2.
4. A thread's status and replies made elsewhere (Word, another person) show without a reload.
5. Upload a new version, Compare, Open in Word, delete a document and signing stay as they are.

## What this does not decide

- Nothing is removed: the side pane and comment writing are kept behind two build switches (SIDE_PANE, COMMENT_WRITING), off by default, so Phase 2 turns them on.
- No stored data, automation or visibility rule changes.
