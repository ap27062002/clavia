---
id: chat-turn.mark-up-a-document
kind: action
thing: chat-turn
verb: domain
title: Show a document with tracked changes beside the chat, for the person to accept or reject one by one
feature: feat.chat-flows.scope.output-marked-up-document
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.redline-against-a-playbook, chat-thread.edit-a-document, chat-thread.compare-two-versions, chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
ours: no-code-yet
status: removed
old_ids: []
---

# Show a document with tracked changes beside the chat, for the person to accept or reject one by one

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-mark-up-a-document.md](../../answers/chat-turn-mark-up-a-document.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Removed on 2026-11-19 (chg.2026-11-19.split-mark-up-a-document). It held 11 main rules, and one ticket
may reach at most 10. Its rules and examples moved to two actions, and its case rows to the first:

- chat-turn.show-tracked-changes-on-a-document: the document with tracked changes, for the redline, edit and comparison jobs.
- chat-turn.show-proposals-on-a-document: the edit job's document as it was sent, with proposals that wait until they are applied.

Its two questions, q.chat-turn-mark-up-a-document-which-playbook-version and
q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words, moved to chat-turn.show-tracked-changes-on-a-document. Their ids are kept.

## 2. Rules
None: every rule moved to the two actions above.

## 3. Examples
None: every example moved with its rules.

## 4. Ripple
None: the page is removed.

## 5. People part way through
None: the page is removed.

## 6. Other cases
Its case rows moved to chat-turn.show-tracked-changes-on-a-document. A removed page owes none.

| id | case | rule, example or reason |
|---|---|---|

## 7. Screen text that must match
None: the page is removed.

## 8. Open questions
None: its two questions moved to chat-turn.show-tracked-changes-on-a-document.
