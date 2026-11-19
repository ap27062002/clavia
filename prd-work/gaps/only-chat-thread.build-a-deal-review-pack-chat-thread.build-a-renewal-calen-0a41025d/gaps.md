# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/Users/saumyapandey/legal-brain/.claude/worktrees/chat-workflows-intake-requirements-35db05/prd`
- As-built book: `none`
- Inventory: `/Users/saumyapandey/legal-brain/.claude/worktrees/chat-workflows-intake-requirements-35db05/prd-work/inventory.json`
- Made: 2026-11-19T10:43:31Z

**9 confirmed, 0 still to check, 2 dropped.**

## Counts

| severity | rows |
|---|---|
| normal | 9 |

| kind | rows |
|---|---|
| missing-action | 9 |

| slice | rows |
|---|---|
| slice.chat-thread-build-a-deal-review-pack | 1 |
| slice.chat-thread-build-a-renewal-calendar | 1 |
| slice.chat-thread-compare-two-versions | 1 |
| slice.chat-thread-edit-a-document | 1 |
| slice.chat-thread-gather-my-actionables | 1 |
| slice.chat-thread-pull-an-issues-list | 1 |
| slice.chat-thread-redline-against-a-playbook | 1 |
| slice.chat-thread-summarise-a-contract | 1 |
| slice.chat-thread-write-a-memo-on-a-document | 1 |

| part | rows |
|---|---|
| part-1-chat | 9 |

## Confirmed: normal (9)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| missing-action:chat-thread.build-a-deal-review-pack | missing-action | chat-thread.build-a-deal-review-pack | Build a deal review pack from a redline: issues table, deck, memo and email. A lawyer asks for the deal review pack, from its starter pill or as a follow-up to a redline. Clavia builds four things from the redline as it stands, opens the memo in the document editor, and puts the table, the deck and the email on their own cards. This is the job kind.chat-job.deal-review-pack. Started from: screen.composer.send. | Nothing builds a deal review pack. The canvas has five kinds (playbook, request draft, chat request, request document, incoming playbook), with no issues table, deck or email surface, and no chat redline exists to build one from. | fe:clavia/artifact/types.ts "export const CanvasType = {" | slice.chat-thread-build-a-deal-review-pack |
| missing-action:chat-thread.build-a-renewal-calendar | missing-action | chat-thread.build-a-renewal-calendar | Build a renewal calendar from the term, renewal, notice and option clauses. A lawyer asks for a renewal calendar, over the Repository or over a bundle of contracts they send. Clavia reads the dates out of the term, renewal, notice and option clauses, opens them in the calendar, and leads the reply with what is about to fall due. This is the job kind.chat-job.renewal-calendar. Started from: screen.composer.send. | Nothing builds a renewal calendar. The written planner answers any renewal or notice words with one fixed reply about Brightline and a Notice of Non-renewal template card; it reads no clauses and opens no calendar. | fe:clavia/chat/planner.ts "match: /brightline\|non-?renew\|renewal\|notice/," | slice.chat-thread-build-a-renewal-calendar |
| missing-action:chat-thread.compare-two-versions | missing-action | chat-thread.compare-two-versions | Compare two versions, and show their edits as tracked changes on ours. A lawyer sends the version we sent and the one that came back, and asks what changed. Clavia shows the other side's edits as tracked changes on our version, in their name, and the reply names the clauses they touched. This is the job kind.chat-job.compare-two-versions. Started from: screen.composer.send. | Nothing compares two versions sent in the chat. The agent compares versions only of a filed request, from that request document; nothing shows the other side edits as tracked changes on ours, in their name. | be:entities/ai_agent/clavia_agent_124.json "comparing, adding or exporting" | slice.chat-thread-compare-two-versions |
| missing-action:chat-thread.edit-a-document | missing-action | chat-thread.edit-a-document | Edit a document: open it as uploaded, and turn an instruction into proposals. A lawyer sends a document and asks to edit it. Clavia opens it in the document editor exactly as it came, and turns each instruction the lawyer gives into proposals that change nothing until applied. This is the job kind.chat-job.edit-a-document. Started from: screen.composer.send. | Nothing opens a document sent in the chat for editing. Outside Word the agent treats a sent document as a need for legal, not one to work on; proposals exist only on a request document, from a chat about that request. | be:entities/ai_agent/clavia_agent_124.json "not one for you to review" | slice.chat-thread-edit-a-document |
| missing-action:chat-thread.gather-my-actionables | missing-action | chat-thread.gather-my-actionables | Gather the asks that mention me, wherever they came from. A lawyer asks what their actionables are. Clavia gathers the asks that mention them, from the places they can already read, and opens them in the actionables inbox, grouped by when they fall due. This is the job kind.chat-job.my-actionables. It takes no input: its pill stages nothing. Started from: screen.composer.send. | Nothing gathers the asks that mention the person. A reply card can only be a playbook, template, contract, doc or request; there is no actionables inbox, and nothing reads Slack, Gmail or DocuSign for asks. | fe:clavia/chat/types.ts "kind: 'playbook' \| 'template' \| 'contract' \| 'doc' \| 'request'" | slice.chat-thread-gather-my-actionables |
| missing-action:chat-thread.pull-an-issues-list | missing-action | chat-thread.pull-an-issues-list | Pull the issues out of a document into a table. A lawyer sends a document and asks for its issues as a list. Clavia opens them as a table, and the reply carries a redline card beside it (chat-turn.r.a-memo-or-an-issues-list-carries-its-redline, which this job shares with the memo and so stays on the turn page). This is the job kind.chat-job.issues-list. Started from: screen.composer.send. | Nothing pulls issues into a table. A reply card can only be a playbook, template, contract, doc or request; there is no table surface. | fe:clavia/chat/types.ts "kind: 'playbook' \| 'template' \| 'contract' \| 'doc' \| 'request'" | slice.chat-thread-pull-an-issues-list |
| missing-action:chat-thread.redline-against-a-playbook | missing-action | chat-thread.redline-against-a-playbook | Redline a contract against a playbook, and flag what is off-position. A lawyer sends a contract and a playbook from the composer, and Clavia reviews the contract against the playbook's positions. It drafts a tracked change for each position the contract misses, says in the reply how many needed changes, and opens the redline in the document editor. This is the job kind.chat-job.playbook-redline. Three starter pills reach it, and so does typing the words (chat-thread.r.a-starter-pill-stages-and-never-runs). Started from: screen.composer.send. | Nothing runs this job. New Chat sends every message to the Clavia agent, whose instructions forbid judging a document against a playbook outside Word, and the home screen has no starter pills. | be:entities/ai_agent/clavia_agent_124.json "judging it against a playbook, the law" | slice.chat-thread-redline-against-a-playbook |
| missing-action:chat-thread.summarise-a-contract | missing-action | chat-thread.summarise-a-contract | Summarise a contract in a Word document. A lawyer sends a contract, picked from the Repository or uploaded, and asks for a summary. Clavia writes the summary in the document editor and puts two cards under the reply, the summary and its source. This is the job kind.chat-job.summarise-a-contract. Started from: screen.composer.send. | Nothing writes a contract summary in a document editor. No canvas kind holds a Word document made in the chat, so there is no summary card and no source card. | fe:clavia/artifact/types.ts "export const CanvasType = {" | slice.chat-thread-summarise-a-contract |
| missing-action:chat-thread.write-a-memo-on-a-document | missing-action | chat-thread.write-a-memo-on-a-document | Write a memo on a document, in the house format. A lawyer sends a document, and a memo format file when there is one, and asks for a memo. Clavia writes the memo in the document editor, and the reply carries a redline card beside it (chat-turn.r.a-memo-or-an-issues-list-carries-its-redline, which this job shares with the issues list and so stays on the turn page). This is the job kind.chat-job.memo-from-a-document. Started from: screen.composer.send. | Nothing writes a memo on a document. No canvas kind holds a memo made in the chat, and no chat redline exists for the redline card beside it. | fe:clavia/artifact/types.ts "export const CanvasType = {" | slice.chat-thread-write-a-memo-on-a-document |

## Dropped (2)

| id | reason |
|---|---|
| missing-action:chat-thread.playbook-thread | code does what the target says at fe:clavia/playbooks/PlaybooksListScreen.tsx "const editWithChat = (row: Row) => navigate(`/chat/${pbThreadId(row.playbook_key)}`)"; the action is in the browser, which the inventory (automations only) does not list. |
| missing-action:chat-thread.seed | code does what the target says at fe:clavia/chat/chatStore.ts "if (!get().threads.some((t) => t.id === thread.id)) set((s) => ({ threads: [thread, ...s.threads] }))"; the action is in the browser store, which the inventory (automations only) does not list, and its rules are today. |
