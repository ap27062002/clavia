---
id: chg.2026-11-19.chat-foundations
kind: change
title: What the chat outputs stand on becomes eight actions of its own, one ticket each
status: done
---

# What the chat outputs stand on becomes eight actions of its own, one ticket each

## 1. Why
The chat job pages split each output into its own action (chg.2026-11-19.deal-review-pack-outputs and the
chat-jobs notes). But what each output stands on stayed inside it, as rules: the agent's tools, the deck
template, the review state, the playbook and the viewer beside the chat. So an output ticket also held setup
work a junior could not see. Saumya Pandey (engineering lead) chose on 2026-11-19, in chat, that each of
these is its own action, so each gets its own ticket.

There are eight, not five, because each tool is its own setup: the deck, table and email tools are switched
on, and the document tool, which is on already, only needs its instructions. Agent setup is written as a
normal action that what uses it starts, as Intake part 2 writes the channel agent
(legal-request.start-channel-agent, on branch `book/intake-channels-actions`). No new page kind.

Seven rules moved with `rename_ids.py`, under their old id first. Their text, status, decision and sources
are unchanged; each gained an example on its new page. Four rules and one question are new. After
review round 1, the viewer rule says only where an output opens (each output's page says when), the
issues list and the memo are handed their review by the same action as the pack, and the summary, memo and
issues list are handed their playbook by the same action as a marked-up document. After round 2, the email
waits on its card and the issues list job's table opens by itself. Round 3 left three findings, handed to
the PM as one-way questions: q.chat-turn-draft-an-email-when-a-job-email-opens,
q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list and
q.chat-turn-hand-the-review-state-a-memo-with-no-review. The connections
a mailbox or the actionables need are not written here: see Intake part 2's connect-* actions, linked after
both branches merge.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-turn.switch-on-the-deck-tool | added | part-1-chat/chat-turn/switch-on-the-deck-tool.md | the deck tool switched on; build-a-deck starts it |
| chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck | changed | part-1-chat/chat-turn/switch-on-the-deck-tool.md | moved from chat-turn.build-a-deck.r.the-agent-may-build-a-deck |
| chat-turn.switch-on-the-table-tool | added | part-1-chat/chat-turn/switch-on-the-table-tool.md | the table tool switched on, and told never to make up a row; build-a-table starts it |
| chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table, chat-turn.switch-on-the-table-tool.r.a-table-never-makes-up-a-row, chat-turn.switch-on-the-table-tool.x.a-short-review-gets-a-short-table | changed | part-1-chat/chat-turn/switch-on-the-table-tool.md | moved from chat-turn.build-a-table |
| chat-turn.switch-on-the-email-tool | added | part-1-chat/chat-turn/switch-on-the-email-tool.md | the email tool switched on; draft-an-email starts it |
| chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email | changed | part-1-chat/chat-turn/switch-on-the-email-tool.md | moved from chat-turn.draft-an-email |
| chat-turn.instruct-the-document-tool | added | part-1-chat/chat-turn/instruct-the-document-tool.md | the document tool's instructions for the three documents; write-a-document starts it |
| chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document | changed | part-1-chat/chat-turn/instruct-the-document-tool.md | moved from chat-turn.write-a-document |
| chat-turn.upload-the-deck-template | added | part-1-chat/chat-turn/upload-the-deck-template.md | a person uploads the firm's PowerPoint template, from a new control in Settings |
| chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template | changed | part-1-chat/chat-turn/upload-the-deck-template.md | moved from chat-turn.build-a-deck, with q.chat-turn-build-a-deck-which-template |
| chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template | added | part-1-chat/chat-turn/upload-the-deck-template.md | unknown: who uploads, and where, waits on the PM |
| q.chat-turn-upload-the-deck-template-who-and-where | added | part-1-chat/chat-turn/upload-the-deck-template.md | one-way, main, default wait: who may upload the template, where, and where the file is kept |
| q.chat-turn-build-a-deck-which-template | changed | part-1-chat/chat-turn/upload-the-deck-template.md | moved here; it also blocks the new upload rule |
| screen.settings.deck-template | added | screens/part-9-settings.md | the Settings control that starts the upload; where it sits is the recommended option |
| chat-turn.hand-the-review-state-to-the-agent | added | part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md | the redline's review state handed to the agent; the pack, the issues list and the memo start it |
| chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review, chat-turn.hand-the-review-state-to-the-agent.x.an-issues-list-is-handed-its-review | added | part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md | unknown, under q.chat-thread-which-playbook-a-summary-memo-or-list-uses |
| chat-turn.upload-the-deck-template.k.wrong-file | added | part-1-chat/chat-turn/upload-the-deck-template.md | a file that is not a PowerPoint, or cannot be read; held by q.chat-turn-upload-the-deck-template-who-and-where |
| chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer | changed | part-1-chat/chat-turn/ | each says when its output opens: the email from its card, the issues list's table by itself |
| chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state, chat-turn.hand-the-review-state-to-the-agent.x.the-agent-is-handed-the-review-state | changed | part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md | moved from chat-thread.build-a-deal-review-pack |
| chat-turn.hand-the-playbook-to-the-agent | added | part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md | the chosen playbook handed to the agent; mark-up-a-document and the summary, issues list and memo jobs start it |
| chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook, chat-turn.hand-the-playbook-to-the-agent.x.a-summary-is-handed-its-playbook | added | part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md | unknown, under q.chat-thread-which-playbook-a-summary-memo-or-list-uses |
| chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook | changed | part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md | moved from chat-turn.mark-up-a-document |
| chat-turn.show-an-output-beside-the-chat | added | part-1-chat/chat-turn/show-an-output-beside-the-chat.md | an output shown on the right of Clavia's own chat, in the platform's viewer; the four platform outputs start it |
| chat-turn.show-an-output-beside-the-chat.r.the-agent-may-show-an-output | added | part-1-chat/chat-turn/show-an-output-beside-the-chat.md | decided under dec.2026-11-19.chat-outputs-are-platform-artifacts: the capability that shows an output is switched on |
| chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat | added | part-1-chat/chat-turn/show-an-output-beside-the-chat.md | unknown, under q.chat-turn-which-chat-shows-the-outputs |
| q.chat-turn-which-chat-shows-the-outputs | changed | part-1-chat/chat-turn/show-an-output-beside-the-chat.md | moved here from write-a-document; it also blocks the new viewer rule |
| dec.2026-11-19.chat-outputs-are-platform-artifacts | changed | decisions/dec.2026-11-19.chat-outputs-are-platform-artifacts.md | its changes name the moved tool rules by their new ids, and the new show rule |
| feat.chat-flows | changed | part-1-chat/feature-chat-flows.md | eight foundation scope rows, seven work rows and one step row |
| chat-turn | changed | part-1-chat/chat-turn/00-about.md | eight rows in its actions table; its first part and its tool conflict row name the new actions |
| actor.clavia | changed | part-0-front/actors.md | it names the seven agent setups |
| book.journeys | changed | journeys.md | the output journeys run each setup after its starter; one new journey, the-playbook-changes-between-two-jobs |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.chat-foundations
why: each foundation a chat output stands on becomes its own action, so it gets its own ticket
decisions: [dec.2026-11-19.chat-outputs-are-platform-artifacts]
added: [chat-turn.switch-on-the-deck-tool, chat-turn.switch-on-the-table-tool, chat-turn.switch-on-the-email-tool, chat-turn.instruct-the-document-tool, chat-turn.upload-the-deck-template, chat-turn.hand-the-review-state-to-the-agent, chat-turn.hand-the-playbook-to-the-agent, chat-turn.show-an-output-beside-the-chat, chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template, chat-turn.show-an-output-beside-the-chat.r.the-agent-may-show-an-output, chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat, chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review, chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook, chat-turn.upload-the-deck-template.k.wrong-file, q.chat-turn-draft-an-email-when-a-job-email-opens, q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list, q.chat-turn-hand-the-review-state-a-memo-with-no-review, q.chat-turn-upload-the-deck-template-who-and-where, screen.settings.deck-template, feat.chat-flows.scope.foundation-deck-tool, feat.chat-flows.scope.foundation-table-tool, feat.chat-flows.scope.foundation-email-tool, feat.chat-flows.scope.foundation-document-tool, feat.chat-flows.scope.foundation-deck-template, feat.chat-flows.scope.foundation-review-state, feat.chat-flows.scope.foundation-playbook, feat.chat-flows.scope.foundation-show-beside-the-chat]
changed: [chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck, chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table, chat-turn.switch-on-the-table-tool.r.a-table-never-makes-up-a-row, chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email, chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document, chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template, chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state, chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook, q.chat-turn-build-a-deck-which-template, q.chat-turn-which-chat-shows-the-outputs, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer, dec.2026-11-19.chat-outputs-are-platform-artifacts, feat.chat-flows, chat-turn, actor.clavia]
removed: []
```
