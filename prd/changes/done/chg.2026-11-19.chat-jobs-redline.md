---
id: chg.2026-11-19.chat-jobs-redline
kind: change
title: The redline, edit and comparison jobs end in one output action, a document with tracked changes
status: done
---

# The redline, edit and comparison jobs end in one output action, a document with tracked changes

## 1. Why
The redline, edit and comparison jobs each held the rules of the document they end in, so the gap scan
would make one big ticket per job, with the document's work in all three. This note follows the deal
review pack's pattern (chg.2026-11-19.deal-review-pack-outputs). The document all three end in becomes
one action on chat-turn, chat-turn.mark-up-a-document, done by actor.clavia and started by all three jobs
and by chat-thread.ask.

**Why a new action and not an old one.** chat-turn.write-a-document writes a new document with the
platform's document tool, which cannot mark a change for Accept or Reject. legal-document.propose-edits-by-chat
writes tracked changes, but only into a request's own stored document. So neither fits.

The foundations are rules with their own cases: the agent may mark up a document (today it may not, see
chat-thread.conflict.which-chat-runs-the-jobs and the new conflict row, both named and not asked), the
changes sit on the document that was sent, the agent is handed the stored playbook, and each change's
state is kept for the pack (waits on the one-way question q.canvas-what-a-reload-keeps).

**Where the platform falls short, the PM is asked once.** The platform's own document editor has versions
and shows changes between versions, but no Accept or Reject for one change and no playbook card
(engineering research, for this note; the platform's code is not in this repo, so none of it is quoted).
The request page's editor has both, behind a switch that is off. The existing question
q.canvas-the-chat-editor-is-the-request-pages-editor is reused, not copied. It names the PM's one-way answers that a request's own document is settled in Word, and says it asks only about a document sent in the chat. It now asks the three ways as
one main question, with the request page's editor recommended.

Seven rules about the document itself moved from the job pages with `rename_ids.py`. Their text, status,
decision, sources and questions are unchanged; each gained an example on its new page. Rules about the job
as a whole stay: asking for a playbook, the count line, chat edits, the follow-ups, how an instruction
becomes proposals, what Accept means on a comparison, its clause chips and the review of their version.
The shared change-card rules stay on the canvas page, and the new page points at them.

The rename also rewrote the moved ids inside canvas/00-about.md (one example and one question), the
conflict and question on chat-thread/00-about.md, four journey steps, and two older done change notes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-turn.mark-up-a-document | added | part-1-chat/chat-turn/mark-up-a-document.md | the marked-up document, with its rules, examples and cases |
| chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source | changed | part-1-chat/chat-turn/mark-up-a-document.md | moved from part-1-chat/chat-thread/redline-against-a-playbook.md, where it was chat-thread.redline-against-a-playbook.r.a-redline-opens-named-after-its-source; it gains the example chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract |
| chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did | changed | part-1-chat/chat-turn/mark-up-a-document.md | moved from part-1-chat/chat-thread/redline-against-a-playbook.md, where it was chat-thread.redline-against-a-playbook.r.the-editor-says-what-every-playbook-position-did, with its paragraph; it gains the example chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract |
| chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched | changed | part-1-chat/chat-turn/mark-up-a-document.md | moved from part-1-chat/chat-thread/edit-a-document.md, where it was chat-thread.edit-a-document.r.a-document-opened-to-edit-is-untouched; it gains the example chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait |
| chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied | changed | part-1-chat/chat-turn/mark-up-a-document.md | moved from part-1-chat/chat-thread/edit-a-document.md, where it was chat-thread.edit-a-document.r.a-proposal-changes-nothing-until-it-is-applied, with its paragraph; it gains the example chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait |
| chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note | changed | part-1-chat/chat-turn/mark-up-a-document.md | moved from part-1-chat/chat-thread/edit-a-document.md, where it was chat-thread.edit-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note; it gains the example chat-turn.show-proposals-on-a-document.x.an-applied-revision-can-still-be-rejected |
| chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting | changed | part-1-chat/chat-turn/mark-up-a-document.md | moved from part-1-chat/chat-thread/edit-a-document.md, where it was chat-thread.edit-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting, with its paragraph; it gains the example chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait |
| chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version | changed | part-1-chat/chat-turn/mark-up-a-document.md | moved from part-1-chat/chat-thread/compare-two-versions.md, where it was chat-thread.compare-two-versions.r.a-comparison-puts-their-edits-on-our-version; it gains the example chat-turn.show-tracked-changes-on-a-document.x.their-edits-sit-on-our-version |
| chat-thread.redline-against-a-playbook, chat-thread.edit-a-document, chat-thread.compare-two-versions | changed | part-1-chat/chat-thread/ | each first part names the output action; each keeps only what is about the job as a whole |
| feat.chat-flows.scope.output-marked-up-document | added | part-1-chat/feature-chat-flows.md | one `in` scope row, the home feature of the new action |
| chat-turn | changed | part-1-chat/chat-turn/00-about.md | its actions table names the new action |
| chat-turn.conflict.the-agent-marks-up-only-a-requests-document | added | part-1-chat/chat-turn/00-about.md | today's agent writes tracked changes only into a request's document; named and not asked |
| q.canvas-the-chat-editor-is-the-request-pages-editor | changed | part-1-chat/canvas/00-about.md | now main, with three options (the request page's editor, the platform's editor with the controls added, or a second editor of Legal Brain's own); it also blocks the new "opens in the document editor" rule |
| q.canvas-what-a-reload-keeps | changed | part-1-chat/kinds-panel-surface.md | it also blocks the new review-state and "opens" rules |
| kind.panel-surface.document-editor | changed | part-1-chat/kinds-panel-surface.md | it names the two actions that fill it |
| q.chat-turn-mark-up-a-document-which-playbook-version | added | part-1-chat/chat-turn/mark-up-a-document.md | edge, two-way: which version of a playbook the agent is handed (from review round 1) |
| q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words | added | part-1-chat/chat-turn/mark-up-a-document.md | edge, two-way: what a card shows once its playbook changes or goes (from review round 1) |
| q.chat-turn-where-an-output-is-kept | changed | part-1-chat/chat-turn/write-a-document.md | it also asks where a marked-up document is kept, and blocks the new "opens" and review-state rules (from review round 1) |
| actor.clavia | changed | part-0-front/actors.md | it names the new action |
| book.journeys | changed | journeys.md | four new journeys: the-redline-marks-up-the-contract, the-edit-marks-up-her-draft and the-comparison-marks-up-our-version, so each start pair runs back to back, and the-playbook-is-archived-under-a-redline, so the playbook it reads changes under it; four steps of journey.ana-runs-the-chat-jobs-on-one-nda name the moved ids |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.chat-jobs-redline
why: the redline, edit and comparison jobs end in one output action, so the document can be its own ticket, apart from each job
decisions: []
added: [chat-turn.mark-up-a-document, chat-turn.show-tracked-changes-on-a-document.r.the-agent-may-mark-up-a-document, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-is-made-on-the-document-that-was-sent, chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook, chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor, chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract, chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait, chat-turn.show-proposals-on-a-document.x.an-applied-revision-can-still-be-rejected, chat-turn.show-tracked-changes-on-a-document.x.their-edits-sit-on-our-version, chat-turn.show-tracked-changes-on-a-document.x.the-review-state-reaches-the-pack, chat-turn.show-tracked-changes-on-a-document.x.each-change-is-settled-on-its-own, chat-turn.show-tracked-changes-on-a-document.k.same-time, chat-turn.show-tracked-changes-on-a-document.k.copy, chat-turn.show-tracked-changes-on-a-document.k.outside, chat-turn.show-tracked-changes-on-a-document.k.who-may, chat-turn.show-tracked-changes-on-a-document.k.time, chat-turn.show-tracked-changes-on-a-document.k.empty-input, chat-turn.show-tracked-changes-on-a-document.k.deleted-link, chat-turn.show-tracked-changes-on-a-document.k.read-cap, chat-turn.show-tracked-changes-on-a-document.k.server-check, feat.chat-flows.scope.output-marked-up-document, q.chat-turn-mark-up-a-document-which-playbook-version, q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words, chat-turn.conflict.the-agent-marks-up-only-a-requests-document]
changed: [chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source, chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did, chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched, chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied, chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note, chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting, chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version, chat-thread.redline-against-a-playbook, chat-thread.edit-a-document, chat-thread.compare-two-versions, chat-turn, q.canvas-the-chat-editor-is-the-request-pages-editor, q.canvas-what-a-reload-keeps, kind.panel-surface.document-editor, q.chat-turn-where-an-output-is-kept, actor.clavia, book.journeys]
removed: []
```
