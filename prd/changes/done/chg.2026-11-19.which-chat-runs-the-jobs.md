---
id: chg.2026-11-19.which-chat-runs-the-jobs
kind: change
title: The PM is asked which chat runs the five Chat jobs that judge a document
status: done
---

# The PM is asked which chat runs the five Chat jobs that judge a document

## 1. Why
The live Clavia agent, which New Chat runs, says judging a document against a playbook, the law or
the market is legal's outside Word. It sends a document someone wants legal to look at to
intake-drafting. The PM's Chat PRD wants New Chat to redline, edit, compare, memo and issues-list a
document. The two clash. q.chat-thread-how-chat-reaches-the-ai-flows does not cover it: it is
answered, and it says how a message picks a flow, not who may get a document judged. So one new
main question asks the PM, and the 17 rules of the five jobs wait on it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.chat-thread-which-chat-runs-the-jobs | added | part-1-chat/chat-thread/00-about.md | which chat runs the five jobs, and is the agent's outside-Word line lifted for them; main, one-way (permission and law), waits for the PM |
| chat-thread.conflict.which-chat-runs-the-jobs | added | part-1-chat/chat-thread/00-about.md | the agent's instructions against the Chat PRD |
| chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about | changed | part-1-chat/chat-thread/redline-against-a-playbook.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source | changed | part-1-chat/chat-thread/redline-against-a-playbook.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did | changed | part-1-chat/chat-thread/redline-against-a-playbook.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-thread.redline-against-a-playbook.r.a-chat-edit-lands-as-the-next-numbered-change | changed | part-1-chat/chat-thread/redline-against-a-playbook.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk | changed | part-1-chat/chat-thread/redline-against-a-playbook.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-thread.redline-against-a-playbook.r.the-reply-offers-the-next-jobs | changed | part-1-chat/chat-thread/redline-against-a-playbook.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched | changed | part-1-chat/chat-thread/edit-a-document.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds | changed | part-1-chat/chat-thread/edit-a-document.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied | changed | part-1-chat/chat-thread/edit-a-document.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note | changed | part-1-chat/chat-thread/edit-a-document.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting | changed | part-1-chat/chat-thread/edit-a-document.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version | changed | part-1-chat/chat-thread/compare-two-versions.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-thread.compare-two-versions.r.accepting-a-comparison-change-takes-their-wording | changed | part-1-chat/chat-thread/compare-two-versions.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-thread.compare-two-versions.r.a-comparison-reply-names-the-clauses-that-changed | changed | part-1-chat/chat-thread/compare-two-versions.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-thread.compare-two-versions.r.reviewing-the-new-version-runs-the-redline-job-on-it | changed | part-1-chat/chat-thread/compare-two-versions.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given | changed | part-1-chat/chat-thread/write-a-memo-on-a-document.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |
| chat-turn.build-a-table.r.an-issues-table-has-its-columns | changed | part-1-chat/chat-thread/pull-an-issues-list.md | decided to unknown; names q.chat-thread-which-chat-runs-the-jobs |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.which-chat-runs-the-jobs
why: the live Clavia agent keeps judging a document for legal outside Word, and the Chat PRD wants New Chat to judge a document in five jobs
decisions: []
added: [chat-thread.conflict.which-chat-runs-the-jobs]
changed: [chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about, chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source, chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did, chat-thread.redline-against-a-playbook.r.a-chat-edit-lands-as-the-next-numbered-change, chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk, chat-thread.redline-against-a-playbook.r.the-reply-offers-the-next-jobs, chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched, chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds, chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied, chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note, chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting, chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version, chat-thread.compare-two-versions.r.accepting-a-comparison-change-takes-their-wording, chat-thread.compare-two-versions.r.a-comparison-reply-names-the-clauses-that-changed, chat-thread.compare-two-versions.r.reviewing-the-new-version-runs-the-redline-job-on-it, chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given, chat-turn.build-a-table.r.an-issues-table-has-its-columns]
removed: []
```

Later the same day, chg.2026-11-19.which-chat-is-named-not-asked took q.chat-thread-which-chat-runs-the-jobs out and put the 17 rules back to decided: no PM answer stood behind the agent's line.
