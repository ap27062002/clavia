---
id: chg.2026-11-19.split-mark-up-a-document
kind: change
title: The marked-up document is split in two, the tracked changes and the edit job's proposals, so each fits one ticket
status: done
---

# The marked-up document is split in two, the tracked changes and the edit job's proposals, so each fits one ticket

## 1. Why
chat-turn.mark-up-a-document held 11 main rules, and one ticket may reach at most 10 (check R39). So plan-feature held it
back, and the redline, edit and comparison jobs had no ticket for the document they end in. It is split
at the seam its own page named: a proposal is not a tracked change.

- chat-turn.show-tracked-changes-on-a-document keeps the 7 rules true of the document for every job: the agent may mark it up, the marks
  sit on the words as sent, it opens in the document editor, each change's state is kept, the redline's
  name and note, the list of playbook positions, and a comparison's edits on our version. The redline,
  edit and comparison jobs and chat-thread.ask start it, as they started the old action. It keeps the old page's 9 case rows and its 2 questions,
  whose ids stay.
- chat-turn.show-proposals-on-a-document takes the 4 rules only the edit job has: the document opens untouched, a proposal changes
  nothing until applied, an applied one becomes a tracked change or a margin note, and the change column
  opens by itself. chat-thread.edit-a-document starts it. Its 9 case rows are new.

Every rule and example moved whole, under its old id first, then `rename_ids.py` gave it the new id on
every page, in proofs.md and in journeys.md. No rule text, status, decision, question or source changed. The script also wrote the new ids into three
earlier change notes in changes/done/.
The edit job starts both: it opens its document in the editor through the first, and holds its
proposals through the second. The journey steps that ran the old
action now run the new action whose rule they cite. The edit journey gets one new step, the two proposals waiting in
the document editor, so it runs the edit job then the tracked-changes action back to back (J4).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-turn.show-tracked-changes-on-a-document | added | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | the action for the document with tracked changes, started by the redline, edit and comparison jobs and by chat-thread.ask, `ours: no-code-yet` |
| chat-turn.show-proposals-on-a-document | added | part-1-chat/chat-turn/show-proposals-on-a-document.md | the action for the edit job's document and its proposals, started by chat-thread.edit-a-document, `ours: no-code-yet` |
| (journey) the-edit-marks-up-her-draft | changed | journeys.md | not a book row: a new step 6: the two proposals wait in the document editor; the last step moves down by one |
| feat.chat-flows.scope.output-proposals-on-a-document | added | part-1-chat/feature-chat-flows.md | the scope row the proposals action names as its feature |
| chat-turn.show-proposals-on-a-document.k.same-time | added | part-1-chat/chat-turn/show-proposals-on-a-document.md | case row of the new action |
| chat-turn.show-proposals-on-a-document.k.copy | added | part-1-chat/chat-turn/show-proposals-on-a-document.md | case row of the new action |
| chat-turn.show-proposals-on-a-document.k.outside | added | part-1-chat/chat-turn/show-proposals-on-a-document.md | case row of the new action |
| chat-turn.show-proposals-on-a-document.k.who-may | added | part-1-chat/chat-turn/show-proposals-on-a-document.md | case row of the new action |
| chat-turn.show-proposals-on-a-document.k.time | added | part-1-chat/chat-turn/show-proposals-on-a-document.md | case row of the new action |
| chat-turn.show-proposals-on-a-document.k.empty-input | added | part-1-chat/chat-turn/show-proposals-on-a-document.md | case row of the new action |
| chat-turn.show-proposals-on-a-document.k.deleted-link | added | part-1-chat/chat-turn/show-proposals-on-a-document.md | case row of the new action |
| chat-turn.show-proposals-on-a-document.k.read-cap | added | part-1-chat/chat-turn/show-proposals-on-a-document.md | case row of the new action |
| chat-turn.show-proposals-on-a-document.k.server-check | added | part-1-chat/chat-turn/show-proposals-on-a-document.md | case row of the new action |
| chat-turn.mark-up-a-document | changed | part-1-chat/chat-turn/mark-up-a-document.md | `status: removed`; it held 11 main rules, one more than a ticket may reach (R39). Its page says where each row went |
| feat.chat-flows.scope.output-marked-up-document | changed | part-1-chat/feature-chat-flows.md | now names chat-turn.show-tracked-changes-on-a-document |
| chat-turn.show-tracked-changes-on-a-document.r.the-agent-may-mark-up-a-document | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.r.the-agent-may-mark-up-a-document; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-is-made-on-the-document-that-was-sent | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.r.a-mark-up-is-made-on-the-document-that-was-sent; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.r.the-review-state-is-kept; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.r.a-mark-up-opens-in-the-document-editor; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.r.a-redline-opens-named-after-its-source; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.r.the-editor-says-what-every-playbook-position-did; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.r.a-comparison-puts-their-edits-on-our-version; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.x.a-redline-is-marked-up-on-the-contract; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.x.their-edits-sit-on-our-version | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.x.their-edits-sit-on-our-version; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.x.the-review-state-reaches-the-pack | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.x.the-review-state-reaches-the-pack; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.x.each-change-is-settled-on-its-own | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.x.each-change-is-settled-on-its-own; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.k.same-time | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.k.same-time; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.k.copy | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.k.copy; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.k.outside | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.k.outside; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.k.who-may | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.k.who-may; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.k.time | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.k.time; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.k.empty-input | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.k.empty-input; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.k.deleted-link | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.k.deleted-link; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.k.read-cap | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.k.read-cap; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-tracked-changes-on-a-document.k.server-check | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.k.server-check; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched | changed | part-1-chat/chat-turn/show-proposals-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.r.a-document-opened-to-edit-is-untouched; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied | changed | part-1-chat/chat-turn/show-proposals-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.r.a-proposal-changes-nothing-until-it-is-applied; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note | changed | part-1-chat/chat-turn/show-proposals-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting | changed | part-1-chat/chat-turn/show-proposals-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait | changed | part-1-chat/chat-turn/show-proposals-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.x.an-edit-opens-untouched-and-proposals-wait; text, status, decision, questions, sources and examples unchanged |
| chat-turn.show-proposals-on-a-document.x.an-applied-revision-can-still-be-rejected | changed | part-1-chat/chat-turn/show-proposals-on-a-document.md | moved from chat-turn.mark-up-a-document as chat-turn.mark-up-a-document.x.an-applied-revision-can-still-be-rejected; text, status, decision, questions, sources and examples unchanged |
| (proofs) proofs.md | changed | proofs.md | not a book row: the rows that cite moved rules now cite their new ids |
| q.chat-turn-mark-up-a-document-which-playbook-version | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved with its id kept |
| q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words | changed | part-1-chat/chat-turn/show-tracked-changes-on-a-document.md | moved with its id kept |
| chat-turn | changed | part-1-chat/chat-turn/00-about.md | its actions table and first part name the two new actions |
| chat-turn.hand-the-playbook-to-the-agent | changed | part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md | `started_by` names chat-turn.show-tracked-changes-on-a-document instead of the removed action |
| chat-thread.edit-a-document | changed | part-1-chat/chat-thread/edit-a-document.md | its first part names the new action that makes its document |
| chat-thread.compare-two-versions | changed | part-1-chat/chat-thread/compare-two-versions.md | its first part names the new action that makes its document |
| chat-thread.redline-against-a-playbook | changed | part-1-chat/chat-thread/redline-against-a-playbook.md | its first part names the new action that makes its document |
| kind.panel-surface.document-editor | changed | part-1-chat/kinds-panel-surface.md | names the two new actions |
| actor.clavia | changed | part-0-front/actors.md | names the two new actions |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.split-mark-up-a-document
why: the marked-up document held 11 main rules, more than one ticket may reach, so it is split into the tracked changes and the edit job's proposals
decisions: []
added: [chat-turn.show-tracked-changes-on-a-document, chat-turn.show-proposals-on-a-document, feat.chat-flows.scope.output-proposals-on-a-document, chat-turn.show-proposals-on-a-document.k.same-time, chat-turn.show-proposals-on-a-document.k.copy, chat-turn.show-proposals-on-a-document.k.outside, chat-turn.show-proposals-on-a-document.k.who-may, chat-turn.show-proposals-on-a-document.k.time, chat-turn.show-proposals-on-a-document.k.empty-input, chat-turn.show-proposals-on-a-document.k.deleted-link, chat-turn.show-proposals-on-a-document.k.read-cap, chat-turn.show-proposals-on-a-document.k.server-check]
changed: [chat-turn.mark-up-a-document, q.chat-turn-mark-up-a-document-which-playbook-version, q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words, feat.chat-flows.scope.output-marked-up-document, chat-turn, chat-turn.hand-the-playbook-to-the-agent, chat-thread.edit-a-document, chat-thread.compare-two-versions, chat-thread.redline-against-a-playbook, kind.panel-surface.document-editor, actor.clavia, chat-turn.show-tracked-changes-on-a-document.r.the-agent-may-mark-up-a-document, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-is-made-on-the-document-that-was-sent, chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor, chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source, chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did, chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version, chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract, chat-turn.show-tracked-changes-on-a-document.x.their-edits-sit-on-our-version, chat-turn.show-tracked-changes-on-a-document.x.the-review-state-reaches-the-pack, chat-turn.show-tracked-changes-on-a-document.x.each-change-is-settled-on-its-own, chat-turn.show-tracked-changes-on-a-document.k.same-time, chat-turn.show-tracked-changes-on-a-document.k.copy, chat-turn.show-tracked-changes-on-a-document.k.outside, chat-turn.show-tracked-changes-on-a-document.k.who-may, chat-turn.show-tracked-changes-on-a-document.k.time, chat-turn.show-tracked-changes-on-a-document.k.empty-input, chat-turn.show-tracked-changes-on-a-document.k.deleted-link, chat-turn.show-tracked-changes-on-a-document.k.read-cap, chat-turn.show-tracked-changes-on-a-document.k.server-check, chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched, chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied, chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note, chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting, chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait, chat-turn.show-proposals-on-a-document.x.an-applied-revision-can-still-be-rejected]
removed: []
```
