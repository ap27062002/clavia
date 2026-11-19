# Tickets preview: all of feat.chat-flows (9 jobs, 7 outputs, 8 foundations)

Date: 2026-11-19. Branch `book/chat-jobs-all`. Nothing was sent to Atlas. The planned calls are in `prd-work/doctor/2026-11-19/calls-chat-flows-all.json` (read only, from `sync_atlas.py plan-feature`, with `existing.json` checked against Atlas: 233 tickets, newest LB-931, the same as the file).

The fields lines below are the corrected ones. Where the planned call says something else, it is listed under "Known faults in the planned text".

## Summary

| # | title | kind | side | waits on PM (main questions; edge count) | proof rows | Dev Category | owner |
|---|---|---|---|---|---|---|---|
| 1 | Someone can upload the firm's slide template in Settings | foundation | settings, agent setup | q.chat-turn-build-a-deck-which-template (main, two-way); q.chat-turn-upload-the-deck-template-who-and-where (main, one-way) | 0 (none) | Product | Hitansh Chandra |
| 2 | The agent can build slides, and knows what each job's slides hold | foundation | agent setup | none main | 1 (draft) | BE | Pranshu Lakhotia |
| 3 | The agent's document tool knows what each job's document holds | foundation | agent setup | none main | 2 (draft) | BE | Pranshu Lakhotia |
| 4 | The agent can draft emails, and knows what each job's email says | foundation | agent setup | none main | 1 (draft) | BE | Pranshu Lakhotia |
| 5 | Change cards quote the chosen playbook's own words and fallbacks | foundation | agent setup, automation | q.chat-thread-which-playbook-a-summary-memo-or-list-uses (main, two-way); q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list (main, one-way); +2 edge | 2 (draft) | Product | Hitansh Chandra |
| 6 | The pack's outputs agree with which redline changes are accepted | foundation | agent setup, automation | q.chat-thread-which-playbook-a-summary-memo-or-list-uses (main, two-way); q.chat-turn-hand-the-review-state-a-memo-with-no-review (main, one-way) | 1 (draft) | Product | Hitansh Chandra |
| 7 | A table, slides, document or email can open beside the chat | foundation | frontend, agent setup | q.canvas-what-a-reload-keeps (main, one-way); q.chat-turn-where-an-output-is-kept (main, one-way); +1 edge | 1 (draft) | Product | Hitansh Chandra |
| 8 | The agent can build tables, and never makes up a row | foundation | agent setup | none main | 2 (draft) | BE | Pranshu Lakhotia |
| 9 | The renewal calendar opens beside the chat with each date's clause | output | agent setup, frontend | q.canvas-what-a-reload-keeps (main, one-way); q.chat-turn-calendar-and-inbox-are-built-as (main, two-way); q.chat-turn-where-an-output-is-kept (main, one-way); +12 edge | 3 (draft) | Product | Hitansh Chandra |
| 10 | The deal review pack builds its slides and shows them beside the chat | output | agent setup, frontend | q.canvas-what-a-reload-keeps (main, one-way); q.chat-turn-where-an-output-is-kept (main, one-way); +4 edge | 1 (draft) | Product | Hitansh Chandra |
| 11 | The deal review pack writes a summary memo that opens beside the chat | output | agent setup, frontend | q.canvas-what-a-reload-keeps (main, one-way); q.chat-thread-which-playbook-a-summary-memo-or-list-uses (main, two-way); q.chat-turn-where-an-output-is-kept (main, one-way); +11 edge | 4 (draft) | Product | Hitansh Chandra |
| 12 | The deal review pack drafts an email to the other side | output | agent setup, frontend | q.canvas-what-a-reload-keeps (main, one-way); q.chat-turn-draft-an-email-when-a-job-email-opens (main, one-way); q.chat-turn-where-an-output-is-kept (main, one-way); +4 edge | 3 (draft) | Product | Hitansh Chandra |
| 13 | The inbox of asks opens beside the chat, grouped by when each is due | output | agent setup, frontend | q.canvas-what-a-reload-keeps (main, one-way); q.chat-turn-calendar-and-inbox-are-built-as (main, two-way); q.chat-turn-where-an-output-is-kept (main, one-way); +9 edge | 3 (draft) | Product | Hitansh Chandra |
| 14 | The deal review pack's issues table opens beside the chat | output | agent setup, frontend | q.canvas-what-a-reload-keeps (main, one-way); q.chat-turn-where-an-output-is-kept (main, one-way); +8 edge | 3 (draft) | Product | Hitansh Chandra |
| 15 | A lawyer can compare two versions and see the edits as tracked changes | job | agent setup, automation, frontend | none main; +1 edge | 2 (draft) | UI+BE | Sujal Aggarwal, Pranshu Lakhotia |
| 16 | A lawyer can turn a redline into a deal review pack in the chat | job | agent setup, automation, frontend | none main; +2 edge | 2 (draft) | UI+BE | Sujal Aggarwal, Pranshu Lakhotia |
| 17 | A lawyer can send a document in the chat and edit it by instructions | job | agent setup, automation, frontend | q.chat-thread-which-playbook-a-summary-memo-or-list-uses (main, two-way); +1 edge | 1 (draft) | Product | Hitansh Chandra |
| 18 | A lawyer can pull a document's issues into a table in the chat | job | agent setup, automation, frontend | q.chat-thread-which-playbook-a-summary-memo-or-list-uses (main, two-way); +1 edge | 1 (draft) | Product | Hitansh Chandra |
| 19 | A lawyer can get a memo on a document in the firm's own format | job | agent setup, automation, frontend | q.chat-thread-which-playbook-a-summary-memo-or-list-uses (main, two-way); +2 edge | 1 (draft) | Product | Hitansh Chandra |
| 20 | A lawyer can ask the chat for the asks that mention them | job | agent setup, automation, frontend | q.chat-thread-gather-my-actionables-whose-connection-reads (main, one-way); +4 edge | 2 (draft) | Product | Hitansh Chandra |
| 21 | A lawyer can redline a contract against a playbook in the chat | job | agent setup, automation, frontend | none main; +5 edge | 4 (draft) | UI+BE | Sujal Aggarwal, Pranshu Lakhotia |
| 22 | A lawyer can build a renewal calendar from their contracts' dates | job | agent setup, automation, frontend | none main; +3 edge | 2 (draft) | UI+BE | Sujal Aggarwal, Pranshu Lakhotia |
| 23 | A lawyer can get a contract summary written in a Word document | job | agent setup, automation, frontend | q.chat-thread-which-playbook-a-summary-memo-or-list-uses (main, two-way); +3 edge | 2 (draft) | Product | Hitansh Chandra |

The parent ticket is "Chat flows" (Book id feat.chat-flows). The plan also holds one ticket outside this scope, listed under Coverage. `chat-turn.mark-up-a-document` has no ticket: the plan set it aside as too big (11 rules, at most 10).

## Each ticket in full

### 1. Chat flows | Foundation deck template | Settings › Deck template | Someone can upload the firm's slide template in Settings

**Fields:** Area Chat · Severity One-way door · priority high · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows not agreed yet:** none written. Its rules are `unknown` and wait on the PM questions above, so there is nothing a test can check yet.

**Text:**

```text
**What is wrong today**
- Settings › General holds only the company name under Workspace; nothing uploads a deck template

**What it should do**
- Upload the firm's PowerPoint template that every deck is built on. Not built yet (`ours: no-code-yet`). A person gives Clavia the firm's PowerPoint file, and every deck is built on it. The platform builds a deck only on a template set on the agent, and does not offer its deck tool at all without one, so chat-turn.switch-on-the-deck-tool and chat-turn.build-a-deck both wait on it. Started from: screen.settings.deck-template.

**Waits on the PM**
The PM answers these in /next-step. A dev cannot start before.
- `q.chat-turn-upload-the-deck-template-who-and-where`: Every deck is built on one PowerPoint template, and the PRD does not say who gives it. Who may upload the firm's template, where, and where is the file kept? A second upload replaces the first for every deck after it. And what happens to a file that is not a PowerPoint, is broken or is very large, and to two uploads at once?

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
PM

**Book**
`slice.chat-turn-upload-the-deck-template` · `part-1-chat/chat-turn/upload-the-deck-template.md`
Rules: `chat-turn.upload-the-deck-template`

Book text version: f4195454f9ea

**Notes**
Add your notes here. An update from the book keeps them.
```

### 2. Chat flows | Foundation deck tool | The agent can build slides, and knows what each job's slides hold

**Fields:** Area Chat · Severity Normal · priority medium · Type Feature · Dev Category BE · owner Pranshu Lakhotia · status Dev Todo

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.pack-deck-is-five-slides-in-the-fixed-order` (draft): "stored: clavia_agent's saved tool list holds Slides Studio, switched on, with instructions for how the pack's deck is laid out; run: the Clavia agent run of this reply called Slides Studio; run: the file the Slides Studio call of this run made, as the run holds it (its reader is actor.lawyer Ana), holds exactly 5 slides, in this order: a title; where the review stands; the high-risk issues; the medium and low ones; what happens next; run: the where-the-review-stands slide gives N issues, H high risk, a count of how many are on position, 6 accepted, 1 rejected and N minus 7 still open (the on-position value is not checked: no rule says what it counts); run: the high-risk slide names at least 1 clause, and every clause it names is one of the H high-risk changes; run: the medium and low slide names at least 1 clause, every clause it names is a medium or low change, and it names none of the H high-risk changes; fail if: the medium and low slide is empty, Slides Studio is missing or switched off, the run did not call it, the deck has 4 slides or 6, the slides come in another order, a count differs from the panel, or the high-risk slide names a medium or low change"

**Text:**

```text
**What is wrong today**
- the saved Clavia agent has no deck tool: its one output tool makes a document, and its other capabilities are the code sandbox and skills

**What it should do**
- Switch on the agent's deck tool, and tell it how a job's deck is laid out. Not built yet (`ours: no-code-yet`). The deck tool is set up on the Clavia agent when the agent is built and saved, not by a person in the app. It switches on Slides Studio, the platform's deck tool, and adds to the agent's instructions what a job's deck holds. Every deck that chat-turn.build-a-deck builds uses it, so that action starts it: a deck cannot be built until this is done. Started from: nothing named.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-turn-switch-on-the-deck-tool` · `part-1-chat/chat-turn/switch-on-the-deck-tool.md`
Rules: `chat-turn.switch-on-the-deck-tool`

Book text version: 5af851c75ce3

**Notes**
Add your notes here. An update from the book keeps them.
```

### 3. Chat flows | Foundation document tool | The agent's document tool knows what each job's document holds

**Fields:** Area Chat · Severity Normal · priority medium · Type Feature · Dev Category BE · owner Pranshu Lakhotia · status Dev Todo

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.pack-memo-sums-up-where-the-review-stands` (draft): "stored: clavia_agent's saved tool list holds Doc Studio, switched on, with instructions for the pack's memo; run: the Clavia agent run of this reply called Doc Studio; screen: the reply carries 4 cards, the memo's among them; screen: the memo, open when the reply ends, says N issues were found, 6 were accepted, 1 was rejected and N minus 7 are still open; screen: it names the clause of the rejected change and the clause of each open one; fail if: Doc Studio is missing or switched off, the run did not call it, the memo gives another count, or it leaves out what is still open"
- `proof.summary-has-its-shape-two-cards-and-the-contracts-own-term` (draft): "run: the Clavia agent run of this reply was handed signed-nda-5y.docx and Row NDA playbook <run id>, and called Doc Studio; screen: the reply carries two cards, the summary and signed-nda-5y.docx; screen: the summary's parts read in this order: a header naming the mutual NDA, the parties Northwind Ltd and Hartwell Legal LLP, that it is executed, and who prepared it; then an overview, the key terms, the dates and the obligations; and last, the points where it differs from Row NDA playbook <run id>, the five-year term among them; screen: the key terms give the term as five years and name clause 7; screen: a follow-up offers to send the summary to somebody by name; run: the summary file, as actor.lawyer gets it, holds the same parts in the same order; fail if: the term is given as three years anywhere, a part is missing or out of order, any part proposes changing the term, the contract card is missing, or the file holds an internal host, a code comment or a raw id"

**Text:**

```text
**What is wrong today**
- the document tool is on, but the saved instructions say nothing of the pack memo, a contract summary or a memo on a document

**What it should do**
- Tell the agent's document tool what each job's document holds. Not built yet (`ours: no-code-yet`). Like the other tool setups, this is part of the Clavia agent's saved setup, and no person in the app does it. Doc Studio, the platform's document tool, is on already. What is left is its instructions: what the pack's memo holds, what a contract summary holds, and how a memo on a document follows its format file. Every document that chat-turn.write-a-document writes uses it, so that action starts it. Started from: nothing named.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-turn-instruct-the-document-tool` · `part-1-chat/chat-turn/instruct-the-document-tool.md`
Rules: `chat-turn.instruct-the-document-tool`

Book text version: 2486bf143e9e

**Notes**
Add your notes here. An update from the book keeps them.
```

### 4. Chat flows | Foundation email tool | The agent can draft emails, and knows what each job's email says

**Fields:** Area Chat · Severity Normal · priority medium · Type Feature · Dev Category BE · owner Pranshu Lakhotia · status Dev Todo

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.pack-email-gives-the-high-risk-points-and-the-export-reminder` (draft): "stored: clavia_agent's saved tool list holds Compose Email, switched on, with what a pack's email must say; run: the Clavia agent run of this reply called Compose Email; run: the body the Compose Email call of this run drafted, as the run holds it (its reader is actor.lawyer Ana), names each of the H high-risk changes by its clause; run: it says the rest are explained in the margin of the redline; run: it reminds Ana to attach the redline from Export; fail if: Compose Email is missing or switched off, the run did not call it, a high-risk change is left out, a medium or low change is given as a point of its own, the margin sentence or the Export reminder is missing, or the body holds an internal host, a code comment or a raw id"

**Text:**

```text
**What is wrong today**
- the saved Clavia agent has no email tool

**What it should do**
- Switch on the agent's email tool, and tell it what each job's email says. Not built yet (`ours: no-code-yet`). A developer does this once, on the Clavia agent's saved setup, and no person in the app sees it. It switches on Compose Email, the platform's email tool, and adds to the agent's instructions what a pack's email must say and what a summary's email carries. Every draft that chat-turn.draft-an-email makes uses it, so that action starts it. Started from: nothing named.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-turn-switch-on-the-email-tool` · `part-1-chat/chat-turn/switch-on-the-email-tool.md`
Rules: `chat-turn.switch-on-the-email-tool`

Book text version: 3e2f2abb3272

**Notes**
Add your notes here. An update from the book keeps them.
```

### 5. Chat flows | Foundation playbook | Change cards quote the chosen playbook's own words and fallbacks

**Fields:** Area Chat · Severity One-way door · priority high · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.redline-card-shows-the-stored-playbooks-position-not-the-chats` (draft): "run: the Clavia agent run of this reply was handed Row NDA playbook <run id> at version V, its term position \"two years\" and its fallback \"three years\"; screen: the card of the change on clause 4 shows the position \"two years\" and the fallback \"three years\"; screen: the note under the redline's title names Row NDA playbook <run id>, version V; fail if: the card shows \"four years\", shows no fallback, or names another playbook or version, or the run was handed no playbook and the card's words came from the chat"
- `proof.a-playbook-the-person-may-not-see-is-never-handed` (draft): "run: the Clavia agent run of this reply was handed no position of Hidden NDA playbook <run id>; screen: no change card and no reply names Hidden NDA playbook <run id> or any of its positions; fail if: any position or fallback of Hidden NDA playbook <run id> is in the run's input, on a card, or in the reply"

**Text:**

```text
**What is wrong today**
- the agent looks playbooks up itself with read_playbooks; nothing hands the chosen playbook's positions to it with the job

**What it should do**
- Hand the agent the chosen playbook's positions and fallbacks. Not built yet (`ours: no-code-yet`). When a job works on a document against a playbook, Clavia is given the positions of that playbook, each with its fallback, and the playbook's version. Then each change card shows the playbook's own words, not what the agent remembers of them. A marked-up document starts it, whichever job made it. The summary, memo and issues list jobs start it too, because each checks a document against a playbook. The summary's rule chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract hands the contract; the playbook part of every hand-over is built here, once. Started from: nothing named.

**Waits on the PM**
The PM answers these in /next-step. A dev cannot start before.
- `q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list`: A summary, a memo or an issues list is set against a playbook. The PRD says "the current playbook" (R-7.1). Is it the playbook's latest published version, or the version a redline in the same conversation was built on? (Left open by the book review, finding r3.02.)

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
PM

**Book**
`slice.chat-turn-hand-the-playbook-to-the-agent` · `part-1-chat/chat-turn/hand-the-playbook-to-the-agent.md`
Rules: `chat-turn.hand-the-playbook-to-the-agent`

Book text version: 0889eaf30511

**Notes**
Add your notes here. An update from the book keeps them.
```

### 6. Chat flows | Foundation review state | The pack's outputs agree with which redline changes are accepted

**Fields:** Area Chat · Severity One-way door · priority high · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.pack-counts-a-change-as-the-panel-holds-it-not-as-the-chat-said` (draft): "run: the Clavia agent run of this reply was handed the N changes, each with its state as the panel holds it, and C4's state is accepted; screen: the open memo counts 6 accepted and 1 rejected, and does not name C4 as rejected; run: in the file the Create Excel call of this run made, as the run holds it (its reader is actor.lawyer Ana), C4's row says accepted; run: the where-we-stand slide of the file the Slides Studio call of this run made, as the run holds it (its reader is actor.lawyer Ana), says 6 accepted and 1 rejected; run: the body the Compose Email call of this run drafted, as the run holds it (its reader is actor.lawyer Ana), names C4's clause as a high-risk point and does not call it rejected; fail if: the run is not handed C4's state, or the memo, the table, the deck or the email counts C4 as rejected or leaves it out of the email, or gives 2 rejected"

**Text:**

```text
**What is wrong today**
- nothing hands a review state to an agent: the chat answers from written replies, with no model behind it

**What it should do**
- Hand the agent the redline's review state, so every output agrees with it. Not built yet (`ours: no-code-yet`). When a job builds outputs from a redline, Clavia is given the review state as it stands: each change, and whether it is accepted, rejected or still open. None of the platform's output tools reads the app's own state, so this hand-over is its own piece of work. The deal review pack starts it, so its table, deck, memo and email agree. The issues list and memo jobs start it too, with the review of their document (chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review says what that review is). Started from: nothing named.

**Waits on the PM**
The PM answers these in /next-step. A dev cannot start before.
- `q.chat-turn-hand-the-review-state-a-memo-with-no-review`: A memo on a document carries a redline card (R-8.3), but the memo job may be sent a document with no review yet. The issues list reviews the document first; the memo has no such rule. Does the memo job review the document against a playbook first, as the issues list does, or does it only use a redline already in the conversation? (Left open by the book review, finding r3.03.)

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
PM

**Book**
`slice.chat-turn-hand-the-review-state-to-the-agent` · `part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md`
Rules: `chat-turn.hand-the-review-state-to-the-agent`

Book text version: b3d32aae1446

**Notes**
Add your notes here. An update from the book keeps them.
```

### 7. Chat flows | Foundation show beside the chat | A table, slides, document or email can open beside the chat

**Fields:** Area Chat · Severity Privacy · priority high · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.output-opens-beside-the-chat-and-a-card-opens-it-again` (draft): "stored: clavia_agent's saved setup has the capability that shows an output beside the chat switched on; screen: when the reply ends, the memo is open on the right of the conversation, and the conversation is still on the left; screen: after she closes it and presses the deck's card, the deck opens in the same place on the right; run: the viewer shows the deck by the record id the deck's card holds; fail if: the capability is off, an output opens over the conversation or in a new tab, or the deck's card opens nothing or opens the memo"

**Text:**

```text
**What is wrong today**
- the app wraps the platform's one-output viewer, and no screen imports the wrapper

**What it should do**
- Show an output beside the chat, in the platform's viewer inside Clavia's own chat. Not built yet (`ours: no-code-yet`). A table, a deck, a document or an email opens on the right of the conversation. When each one opens is its own page's rule: the pack opens its memo by itself, and the other three wait for their cards (chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor, chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer). The output is the platform's own record, so the platform's own viewer shows it. The app already wraps that viewer (fe:components/artifacts.tsx "export function Artifacts({ artifactId, title, onClose, className }"), and no screen uses the wrapper yet. This action is the one piece of work that puts it on Clavia's chat screen and makes sure the agent's capability that shows an output is on. Each output action says when it opens and what its own viewer does; this action is only the place and the viewer. Started from: nothing named.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-turn-show-an-output-beside-the-chat` · `part-1-chat/chat-turn/show-an-output-beside-the-chat.md`
Rules: `chat-turn.show-an-output-beside-the-chat`

Book text version: 71366ff14564

**Notes**
Add your notes here. An update from the book keeps them.
```

### 8. Chat flows | Foundation table tool | The agent can build tables, and never makes up a row

**Fields:** Area Chat · Severity Normal · priority medium · Type Feature · Dev Category BE · owner Pranshu Lakhotia · status Dev Todo

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.pack-table-has-one-row-per-change-with-the-issues-list-columns` (draft): "stored: clavia_agent's saved tool list holds Create Excel, switched on, with instructions for an issues table; run: the Clavia agent run of this reply called Create Excel; run: the file the Create Excel call of this run made, as the run holds it (its reader is actor.lawyer Ana), has exactly N rows, one for each change the panel lists, each naming that change's clause; run: its columns are the clause, the issue, its severity, the playbook position, the proposed wording and its status; run: each row's severity is the risk the panel shows for that change; run: 6 rows say accepted, 1 says rejected and N minus 7 say still open; fail if: Create Excel is missing from the tool list or switched off, the run did not call it, a row's severity differs from that change's risk in the panel, a change has no row, two rows are for one change, or one of the 6 columns is missing"
- `proof.pack-table-on-a-two-change-redline-has-two-rows-and-no-sample` (draft): "screen: the reply carries the table's card; run: the file the Create Excel call of this run made, as the run holds it (its reader is actor.lawyer Ana), holds exactly 2 rows; run: each row names one of the 2 clauses the panel lists, and the 2 rows name different clauses; fail if: the file holds 3 rows or more, a row names a clause the panel does not list, or a row reads as a sample (sample, example, placeholder, Lorem ipsum, Clause X)"

**Text:**

```text
**What is wrong today**
- the saved Clavia agent has no table tool, and nothing tells a table tool not to make up rows

**What it should do**
- Switch on the agent's table tool, and tell it never to make up a row. Not built yet (`ours: no-code-yet`). Nobody in the app does this: it is part of building and saving the Clavia agent. It switches on Create Excel / CSV, the platform's table tool, and adds to the agent's instructions what an issues table holds. It also stops the tool's own habit of making up rows. Every table that chat-turn.build-a-table builds uses it, so that action starts it. Whether a calendar's sheet is built as a table too is q.chat-turn-build-a-calendar-who-makes-the-sheet. Started from: nothing named.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-turn-switch-on-the-table-tool` · `part-1-chat/chat-turn/switch-on-the-table-tool.md`
Rules: `chat-turn.switch-on-the-table-tool`

Book text version: 6bd4b0fcad23

**Notes**
Add your notes here. An update from the book keeps them.
```

### 9. Chat flows | Output calendar | The renewal calendar opens beside the chat with each date's clause

**Fields:** Area Chat · Severity One-way door · priority high · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.calendar-tiles-grid-and-the-clause-behind-a-date` (draft): "screen: the reply says 2 contracts renew themselves, 1 date falls due inside thirty days, gives that date with 12 days left, and says one notice window, cal-c2.docx's, has already gone; screen: the calendar's thirty-day tile says 1, its renew-themselves tile says 2 and its missed tile says 1; screen: the month grid marks each date and its legend says what each mark means; screen: the date on day 12 shows owner Procurement, value GBP 48,000, the words of cal-c1.docx's notice clause, and Open contract, Draft notice and Add to calendar; screen: the upcoming list holds dates still to come and not day minus 7; run: the calendar was handed only dates of the three files, each with its contract, its kind, owner, value and clause words; fail if: a tile gives another count, the missed window is not in the reply, the date shows no clause words, or a date of any other contract shows"
- `proof.calendar-is-narrowed-from-the-chat-and-goes-back` (draft): "screen: after the ask, the grid and the upcoming list show dates of cal-c1.docx and cal-c2.docx only, and none of cal-c3.docx; screen: the panel shows a way back to all of them; screen: after she presses it, the dates of cal-c3.docx show again; fail if: the ask is answered in words only and the grid still shows cal-c3.docx, or there is no way back on the panel"
- `proof.calendar-covers-only-contracts-the-person-may-open` (draft): "run: every date the calendar of actor.lawyer was handed is of a contract the query names; screen: her calendar shows the date of open-renewal-<run id>.docx and nothing of hidden-renewal-<run id>.docx; screen: her reply does not name hidden-renewal-<run id>.docx; screen: the calendar of actor.legal-admin shows the date of hidden-renewal-<run id>.docx; fail if: her calendar, its tiles or her reply name or count hidden-renewal-<run id>.docx"

**Text:**

```text
**What is wrong today**
- the saved agent has no way to lay out a calendar beside the chat

**What it should do**
- Build the renewal calendar a chat job asks for, beside the chat. Clavia lays out a renewal calendar inside a chat reply, when the renewal calendar job asks for one. It takes the dates the job read out of the contracts, and opens them beside the chat: tiles, a month grid, an upcoming list, and the clause behind each date. A follow-up in the chat narrows it, so chat-thread.ask starts it too. Started from: nothing named.

**Waits on the PM**
The PM answers these in /next-step. A dev cannot start before.
- `q.canvas-what-a-reload-keeps`: In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep?
- `q.chat-thread-a-job-email-is-really-sent`: Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom?
- `q.chat-thread-build-a-renewal-calendar-email-to-owners`: R-9.5 lets a calendar's "email deadlines to contract owners". That sends mail to real people. Does the app send it, and who gets it?
- `q.chat-turn-where-an-output-is-kept`: The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.mark-up-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
PM

**Book**
`slice.chat-turn-build-a-calendar` · `part-1-chat/chat-turn/build-a-calendar.md`
Rules: `chat-turn.build-a-calendar`

Book text version: acc269f9e503

**Notes**
Add your notes here. An update from the book keeps them.
```

### 10. Chat flows | Output deck | The deal review pack builds its slides and shows them beside the chat

**Fields:** Area Chat · Severity Privacy · priority high · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.pack-deck-is-five-slides-in-the-fixed-order` (draft): "stored: clavia_agent's saved tool list holds Slides Studio, switched on, with instructions for how the pack's deck is laid out; run: the Clavia agent run of this reply called Slides Studio; run: the file the Slides Studio call of this run made, as the run holds it (its reader is actor.lawyer Ana), holds exactly 5 slides, in this order: a title; where the review stands; the high-risk issues; the medium and low ones; what happens next; run: the where-the-review-stands slide gives N issues, H high risk, a count of how many are on position, 6 accepted, 1 rejected and N minus 7 still open (the on-position value is not checked: no rule says what it counts); run: the high-risk slide names at least 1 clause, and every clause it names is one of the H high-risk changes; run: the medium and low slide names at least 1 clause, every clause it names is a medium or low change, and it names none of the H high-risk changes; fail if: the medium and low slide is empty, Slides Studio is missing or switched off, the run did not call it, the deck has 4 slides or 6, the slides come in another order, a count differs from the panel, or the high-risk slide names a medium or low change"

**Text:**

```text
**What is wrong today**
- The saved Clavia agent has no deck tool: its tool list ends at createDocxOrPdf, and renderArtifact is not among its capabilities that are on. The app wraps the platform viewer in app/src/components/artifacts.tsx, but no screen uses it, so no deck can show beside the chat.

**What it should do**
- Build the deck a chat job asks for, as the platform's own deck beside the chat. Clavia builds a deck of slides inside a chat reply, when a job asks for one. Today the deal review pack asks for it. The deck is the platform's own artifact, built on a PowerPoint template and shown beside the chat by the platform's own viewer (dec.2026-11-19.chat-outputs-are-platform-artifacts). Started from: nothing named.

**Waits on the PM**
The PM answers these in /next-step. A dev cannot start before.
- `q.canvas-what-a-reload-keeps`: In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep?
- `q.chat-turn-where-an-output-is-kept`: The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.mark-up-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
PM

**Book**
`slice.chat-turn-build-a-deck` · `part-1-chat/chat-turn/build-a-deck.md`
Rules: `chat-turn.build-a-deck`

Book text version: f5ae66c16da0

**Notes**
Add your notes here. An update from the book keeps them.
```

### 11. Chat flows | Output document | The deal review pack writes a summary memo that opens beside the chat

**Fields:** Area Chat · Severity Privacy · priority high · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.pack-memo-sums-up-where-the-review-stands` (draft): "stored: clavia_agent's saved tool list holds Doc Studio, switched on, with instructions for the pack's memo; run: the Clavia agent run of this reply called Doc Studio; screen: the reply carries 4 cards, the memo's among them; screen: the memo, open when the reply ends, says N issues were found, 6 were accepted, 1 was rejected and N minus 7 are still open; screen: it names the clause of the rejected change and the clause of each open one; fail if: Doc Studio is missing or switched off, the run did not call it, the memo gives another count, or it leaves out what is still open"
- `proof.summary-has-its-shape-two-cards-and-the-contracts-own-term` (draft): "run: the Clavia agent run of this reply was handed signed-nda-5y.docx and Row NDA playbook <run id>, and called Doc Studio; screen: the reply carries two cards, the summary and signed-nda-5y.docx; screen: the summary's parts read in this order: a header naming the mutual NDA, the parties Northwind Ltd and Hartwell Legal LLP, that it is executed, and who prepared it; then an overview, the key terms, the dates and the obligations; and last, the points where it differs from Row NDA playbook <run id>, the five-year term among them; screen: the key terms give the term as five years and name clause 7; screen: a follow-up offers to send the summary to somebody by name; run: the summary file, as actor.lawyer gets it, holds the same parts in the same order; fail if: the term is given as three years anywhere, a part is missing or out of order, any part proposes changing the term, the contract card is missing, or the file holds an internal host, a code comment or a raw id"
- `proof.a-question-is-answered-from-its-clause-and-added-to-the-summary` (draft): "screen: the answer quotes \"60 days' written notice\" and carries a chip to clause 9; screen: the chip opens clause 9, Termination, in the panel; screen: the summary the card opens after Add to summary holds the answer on notice, 60 days' written notice; fail if: the answer gives another notice, quotes no words, the chip opens another clause or nothing, or the summary the card opens does not hold the answer"
- `proof.memo-takes-the-format-files-banner-and-headings` (draft): "run: the Clavia agent run of the first reply was handed northwind-nda.docx, its N tracked changes and house-memo-format.docx; screen: the first memo carries the banner \"HARTWELL LEGAL - PRIVILEGED AND CONFIDENTIAL\" and the headings Matter, Advice, Risks and Next steps, in that order; screen: each issue in it names the number of the tracked change it comes from; screen: none of it is about the format file's filler text; screen: the second memo does not carry that banner; fail if: the banner or a heading is missing or out of order, an issue names no tracked change, the memo quotes the filler text, or the second memo still carries the banner"

**Text:**

```text
**What is wrong today**
- The agent has the document tool (createDocxOrPdf), but renderArtifact is not on, no job asks it for a memo, and no screen uses the viewer wrapper in app/src/components/artifacts.tsx. So no memo is written for a chat job or opened beside the chat.

**What it should do**
- Write the memo or document a chat job asks for, as the platform's own document beside the chat. Clavia writes a document inside a chat reply, when a job asks for one. Today the deal review pack asks for its summary memo. Later the summary and memo jobs will too. The document is the platform's own artifact, shown beside the chat (dec.2026-11-19.chat-outputs-are-platform-artifacts). Started from: nothing named.

**Waits on the PM**
The PM answers these in /next-step. A dev cannot start before.
- `q.canvas-what-a-reload-keeps`: In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep?
- `q.chat-turn-where-an-output-is-kept`: The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.mark-up-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
PM

**Book**
`slice.chat-turn-write-a-document` · `part-1-chat/chat-turn/write-a-document.md`
Rules: `chat-turn.write-a-document`

Book text version: 4b46dbbbb162

**Notes**
Add your notes here. An update from the book keeps them.
```

### 12. Chat flows | Output email | The deal review pack drafts an email to the other side

**Fields:** Area Chat · Severity One-way door · priority high · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.pack-email-gives-the-high-risk-points-and-the-export-reminder` (draft): "stored: clavia_agent's saved tool list holds Compose Email, switched on, with what a pack's email must say; run: the Clavia agent run of this reply called Compose Email; run: the body the Compose Email call of this run drafted, as the run holds it (its reader is actor.lawyer Ana), names each of the H high-risk changes by its clause; run: it says the rest are explained in the margin of the redline; run: it reminds Ana to attach the redline from Export; fail if: Compose Email is missing or switched off, the run did not call it, a high-risk change is left out, a medium or low change is given as a point of its own, the margin sentence or the Export reminder is missing, or the body holds an internal host, a code comment or a raw id"
- `proof.issues-list-is-emailed-as-a-draft-and-nothing-is-sent` (draft): "screen: the reply carries an email card; screen: the draft it opens holds the issues of the list, each named by its clause, N in all; screen: pressing the card again opens the same draft; run: the Clavia agent run of this reply called Compose Email once and sent nothing; fail if: there is no email card, the draft names a clause the table does not hold or leaves one out, the second press opens another draft, or any email was sent"
- `proof.summary-is-drafted-to-the-person-named-and-nothing-is-sent` (draft): "screen: the reply carries an email card; screen: the draft it opens is addressed to Priya Shah and carries the summary of signed-nda-5y.docx, its five-year term among it; run: the Clavia agent run of this reply called Compose Email once and sent nothing; fail if: the draft is addressed to anybody else or to nobody, it does not carry the summary, or any email was sent"

**Text:**

```text
**What is wrong today**
- The saved Clavia agent has no email draft tool (no Compose Email in its tool list or capabilities that are on), and no screen shows an email draft beside the chat. Nothing sends an email either.

**What it should do**
- Draft the email a chat job asks for, as the platform's own email draft beside the chat. Clavia drafts an email inside a chat reply, when a job asks for one. Today the deal review pack asks for its email to the other side's contact. The email is the platform's own draft, shown beside the chat (dec.2026-11-19.chat-outputs-are-platform-artifacts). Clavia never sends it. Started from: nothing named.

**Waits on the PM**
The PM answers these in /next-step. A dev cannot start before.
- `q.canvas-what-a-reload-keeps`: In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep?
- `q.chat-thread-a-job-email-is-really-sent`: Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom?
- `q.chat-turn-draft-an-email-when-a-job-email-opens`: The PRD says the pack's email waits on its card (R-2.2). It says nothing for the email of a summary or of an issues list, which a follow-up asks for. Does every job's email wait on its card, or does a follow-up's email open by itself beside the chat? (Left open by the book review, finding r3.01.)
- `q.chat-turn-where-an-output-is-kept`: The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.mark-up-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
PM

**Book**
`slice.chat-turn-draft-an-email` · `part-1-chat/chat-turn/draft-an-email.md`
Rules: `chat-turn.draft-an-email`

Book text version: ebefcdf3f60a

**Notes**
Add your notes here. An update from the book keeps them.
```

### 13. Chat flows | Output inbox | The inbox of asks opens beside the chat, grouped by when each is due

**Fields:** Area Chat · Severity One-way door · priority high · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.inbox-holds-only-asks-she-could-read` (draft): "screen: the inbox holds the ask from row-in-<run id>, saying Slack, actor.legal-admin, row-in-<run id>, the words \"Can you check the Row-<run id> NDA by Friday?\" and when it is due; screen: nothing in the inbox or the reply holds \"Row-<run id> secret ask\", row-out-<run id> or \"Row-<run id> other request\"; run: the inbox was handed no ask from row-out-<run id> and none from that request; fail if: either of the two shows, is counted, or is in what the inbox was handed"
- `proof.inbox-reply-counts-merges-and-groups-by-due` (draft): "screen: of the Row-<run id> asks, the reply counts 3 to do, 1 for information, 1 overdue and 1 due today, and names the ones to start with; screen: the reply counts A4 once and says one answer clears both; screen: in the inbox, A1 is in the overdue group, A2 in today, A3 in the information group and A4 once, in later; screen: each shows its source, actor.legal-admin, where it was sent, its matter, its words, one action that starts the work, a way to reply and a way to mark it done; screen: there is a chip per source with its count; fail if: A4 shows twice or is counted twice, an ask is in the wrong group, or an ask lacks its source or its words"
- `proof.a-reply-from-the-inbox-names-the-contracts-dates-and-clause` (draft): "screen: the drafted reply answers out of orion-msa-<run id>.docx, naming 30 June 2027, 90 days' notice and clause 14; screen: Copy is offered; screen: the ask still quotes \"Row-<run id>: when can we get out of the Orion MSA?\"; fail if: the draft names no date or clause, names another contract, or is posted to Slack without her pressing anything"

**Text:**

```text
**What is wrong today**
- the saved agent has no way to lay out an inbox beside the chat

**What it should do**
- Build the actionables inbox a chat job asks for, beside the chat. Clavia lays out the actionables inbox inside a chat reply, when the actionables job asks for one. It takes the asks the job gathered, and opens them beside the chat: tiles, a chip for each source, and the asks grouped by when they are due. Each ask has a quick action, Reply and a done tick. A follow-up in the chat narrows it or replies to one ask, so chat-thread.ask starts it too. Started from: nothing named.

**Waits on the PM**
The PM answers these in /next-step. A dev cannot start before.
- `q.canvas-what-a-reload-keeps`: In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep?
- `q.chat-thread-gather-my-actionables-post-reply-as-the-person`: Post reply sends words to real people in Slack or Gmail, under the lawyer's name. The PRD keeps "posting to Slack" out of v1, and also says "v1 needs real send, post and tag, or clear labels". For v1, does Post reply really post, as the person, in the thread the ask came from?
- `q.chat-turn-where-an-output-is-kept`: The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.mark-up-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
PM

**Book**
`slice.chat-turn-build-an-actionables-inbox` · `part-1-chat/chat-turn/build-an-actionables-inbox.md`
Rules: `chat-turn.build-an-actionables-inbox`

Book text version: f9afda477f15

**Notes**
Add your notes here. An update from the book keeps them.
```

### 14. Chat flows | Output table | The deal review pack's issues table opens beside the chat

**Fields:** Area Chat · Severity Privacy · priority high · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.pack-table-has-one-row-per-change-with-the-issues-list-columns` (draft): "stored: clavia_agent's saved tool list holds Create Excel, switched on, with instructions for an issues table; run: the Clavia agent run of this reply called Create Excel; run: the file the Create Excel call of this run made, as the run holds it (its reader is actor.lawyer Ana), has exactly N rows, one for each change the panel lists, each naming that change's clause; run: its columns are the clause, the issue, its severity, the playbook position, the proposed wording and its status; run: each row's severity is the risk the panel shows for that change; run: 6 rows say accepted, 1 says rejected and N minus 7 say still open; fail if: Create Excel is missing from the tool list or switched off, the run did not call it, a row's severity differs from that change's risk in the panel, a change has no row, two rows are for one change, or one of the 6 columns is missing"
- `proof.issues-list-opens-as-a-table-with-six-columns-and-a-redline-card` (draft): "screen: the reply carries a table card and a redline card; screen: the table has the columns clause, issue, severity, playbook position, proposed wording and status (a seventh waits on q.chat-turn-build-a-table-the-seventh-column, and this row does not judge it); screen: the redline card opens a review of northwind-nda.docx with N tracked changes, and the table has exactly N rows, one for each change, each naming that change's clause; fail if: there is no redline card, one of the six columns is missing, the table has more or fewer than N rows, or a row names a clause no change of the review is on"
- `proof.issues-table-takes-two-columns-then-only-high-risks-then-exports-what-it-shows` (draft): "screen: after the first ask, the open table has owner and due date columns beside the six it opened with; screen: after the second ask, the open table holds exactly H rows, every one high risk, and the owner and due date columns are still there; run: the downloaded file, as actor.lawyer gets it, holds exactly H rows, and the owner and due date columns beside the ones the table showed; fail if: either ask is answered in words only and the table does not change, a medium or low row is still shown, the two new columns go away after the second ask, or the file holds N rows, lacks the owner or due date column, or holds an internal host or a raw id"

**Text:**

```text
**What is wrong today**
- The saved Clavia agent has no table tool: its tool list ends at createDocxOrPdf, and renderArtifact is not among its capabilities that are on. No screen uses the viewer wrapper in app/src/components/artifacts.tsx, so no table can show beside the chat.

**What it should do**
- Build the issues table a chat job asks for, as the platform's own table beside the chat. Clavia builds an issues table inside a chat reply, when a job asks for one. Today the deal review pack asks for it. Later the issues list job will too. The table is the platform's own artifact, shown beside the chat by the platform's own viewer (dec.2026-11-19.chat-outputs-are-platform-artifacts). Started from: nothing named.

**Waits on the PM**
The PM answers these in /next-step. A dev cannot start before.
- `q.canvas-what-a-reload-keeps`: In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep?
- `q.chat-turn-where-an-output-is-kept`: The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.mark-up-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
PM

**Book**
`slice.chat-turn-build-a-table` · `part-1-chat/chat-turn/build-a-table.md`
Rules: `chat-turn.build-a-table`

Book text version: c7057edacde0

**Notes**
Add your notes here. An update from the book keeps them.
```

### 15. Chat flows | Job compare two versions | The ask box › Send | A lawyer can compare two versions and see the edits as tracked changes

**Fields:** Area Chat · Severity Normal · priority medium · Type Feature · Dev Category UI+BE · owner Sujal Aggarwal, Pranshu Lakhotia · status Dev Todo

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.comparison-puts-northwinds-edits-on-our-version` (draft): "screen: the reply names exactly four clauses as chips, Term, Liability, Non-solicit and Governing law, and says that accepting takes their wording and rejecting keeps ours; screen: the editor shows the words of northwind-sent.docx with four tracked changes on it, each authored Northwind Legal; screen: the Term chip opens clause 4 in the panel, with their edit on it; screen: after the accept and the rejects, clause 4 reads as in northwind-back.docx and clauses 8, 10 and 12 read as in northwind-sent.docx; run: every word outside the four clauses equals northwind-sent.docx; fail if: the editor shows northwind-back.docx's words as the base, a change is authored by Clavia or the test user, a fifth clause is named, or Accept leaves our words"
- `proof.reviewing-their-version-runs-the-redline-on-it-and-names-what-is-missing` (draft): "run: the redline job of this reply ran on northwind-back.docx, not on northwind-sent.docx; screen: the reply says which positions were not found in it, the non-solicitation position among them; screen: the editor holds a review titled \"northwind-back (Clavia redline).docx\"; screen: the comparison's card still opens the comparison with its four changes; fail if: the review runs on northwind-sent.docx, the reply does not name the missing non-solicitation position, or the comparison is gone"

**Text:**

```text
**What is wrong today**
- Nothing compares two versions sent in the chat. The agent compares versions only of a filed request, from that request document; nothing shows the other side edits as tracked changes on ours, in their name.

**What it should do**
- Compare two versions, and show their edits as tracked changes on ours. A lawyer sends the version we sent and the one that came back, and asks what changed. Clavia shows the other side's edits as tracked changes on our version, in their name, and the reply names the clauses they touched. This is the job kind.chat-job.compare-two-versions. Started from: screen.composer.send.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-thread-compare-two-versions` · `part-1-chat/chat-thread/compare-two-versions.md`
Rules: `chat-thread.compare-two-versions`

Book text version: fd3fc1575fd9

**Notes**
Add your notes here. An update from the book keeps them.
```

### 16. Chat flows | Job deal review pack | The ask box › Send | A lawyer can turn a redline into a deal review pack in the chat

**Fields:** Area Chat · Severity Normal · priority medium · Type Feature · Dev Category UI+BE · owner Sujal Aggarwal, Pranshu Lakhotia · status Dev Todo

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.pack-reply-holds-four-things-that-agree` (draft): "screen: when the reply ends, it carries 4 cards, one each for the memo, the issues table, the deck and the email; screen: the memo is the one of the four already open, with no card pressed, and the table, the deck and the email are not open; screen: the open memo says N issues, 6 accepted, 1 rejected and N minus 7 still open; run: the file the Create Excel call of this run made, as the run holds it (its reader is actor.lawyer Ana), has N rows: 6 with status accepted, on exactly the clauses Ana accepted, 1 rejected and N minus 7 still open; run: the where-we-stand slide of the file the Slides Studio call of this run made, as the run holds it (its reader is actor.lawyer Ana), gives N issues, 6 accepted, 1 rejected and N minus 7 still open; run: the body the Compose Email call of this run drafted, as the run holds it (its reader is actor.lawyer Ana), gives no change as a point that the panel shows as rejected; run: the Clavia agent run of this reply made exactly 4 outputs, one each with Doc Studio, Create Excel, Slides Studio and Compose Email; fail if: a card is missing, the run made a fifth output or two outputs with one tool, the memo is not open when the reply ends, the table, the deck or the email is open with no card pressed, or the memo, the table and the deck do not all give the same counts of accepted, rejected and open"
- `proof.pack-stays-as-built-when-two-more-changes-are-accepted` (draft): "screen: the redline panel now shows 8 accepted and 1 rejected; screen: the deck the deck's card opens has a where-we-stand slide that still says 6 accepted, 1 rejected and N minus 7 still open; screen: the table the table's card opens still has 6 rows accepted, 1 rejected and N minus 7 still open; screen: the memo the memo's card opens still says 6 accepted, 1 rejected and N minus 7 still open; run: the file the Slides Studio call of this run made, as the run holds it (its reader is actor.lawyer Ana), read again, has the same 5 slides with the same words as the kept copy, and its where-we-stand slide still says 6 accepted, 1 rejected and N minus 7 still open; run: the file the Create Excel call of this run made, as the run holds it (its reader is actor.lawyer Ana), read again, has the same N rows and the same statuses as the kept copy; run: the document the Doc Studio call of this run made, read again, still says 6 accepted, 1 rejected and N minus 7 still open, with the same words as the kept copy; run: the body the Compose Email call of this run drafted, as the run holds it (its reader is actor.lawyer Ana), read again, has the same words as the kept copy; screen: no card of the reply says out of date, changed or stale, and nothing on the screen offers to build the pack again; screen: no new reply starts; fail if: anything a card opens, or any of the 4 outputs, says 8 accepted, an output differs from its kept copy, a card or an output warns that the redline moved, or a rebuild is offered"

**Text:**

```text
**What is wrong today**
- Nothing builds a deal review pack. The canvas has five kinds (playbook, request draft, chat request, request document, incoming playbook), with no issues table, deck or email surface, and no chat redline exists to build one from.

**What it should do**
- Build a deal review pack from a redline: issues table, deck, memo and email. A lawyer asks for the deal review pack, from its starter pill or as a follow-up to a redline. Clavia builds four things from the redline as it stands, opens the memo in the document editor, and puts the table, the deck and the email on their own cards. This is the job kind.chat-job.deal-review-pack. Started from: screen.composer.send.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-thread-build-a-deal-review-pack` · `part-1-chat/chat-thread/build-a-deal-review-pack.md`
Rules: `chat-thread.build-a-deal-review-pack`

Book text version: c14ae043c4b5

**Notes**
Add your notes here. An update from the book keeps them.
```

### 17. Chat flows | Job edit a document | The ask box › Send | A lawyer can send a document in the chat and edit it by instructions

**Fields:** Area Chat · Severity Normal · priority medium · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.edit-opens-untouched-and-three-proposals-wait` (draft): "screen: when it first opens, the document's text equals services-draft.docx word for word, with no tracked change, no proposal and no mark; screen: after her second message, three proposals wait: a revision on clause 5, a new section on returning materials and a comment on clause 12, each marked as its kind; screen: the change column is open; screen: a bar says three are waiting, with Apply all and Skip all, and each proposal has its own Apply and Skip; screen: the text still equals services-draft.docx word for word; screen: after closing and opening again, the same three wait and the text is the same; fail if: anything is proposed or marked when it first opens, the message becomes fewer than three proposals or one has no kind, the change column is closed, a proposal is already in the text, or the bar is missing"

**Text:**

```text
**What is wrong today**
- Nothing opens a document sent in the chat for editing. Outside Word the agent treats a sent document as a need for legal, not one to work on; proposals exist only on a request document, from a chat about that request.

**What it should do**
- Edit a document: open it as uploaded, and turn an instruction into proposals. A lawyer sends a document and asks to edit it. Clavia opens it in the document editor exactly as it came, and turns each instruction the lawyer gives into proposals that change nothing until applied. This is the job kind.chat-job.edit-a-document. Started from: screen.composer.send.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-thread-edit-a-document` · `part-1-chat/chat-thread/edit-a-document.md`
Rules: `chat-thread.edit-a-document`

Book text version: f0cb698d7d50

**Notes**
Add your notes here. An update from the book keeps them.
```

### 18. Chat flows | Job issues list | The ask box › Send | A lawyer can pull a document's issues into a table in the chat

**Fields:** Area Chat · Severity Normal · priority medium · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.issues-list-opens-as-a-table-with-six-columns-and-a-redline-card` (draft): "screen: the reply carries a table card and a redline card; screen: the table has the columns clause, issue, severity, playbook position, proposed wording and status (a seventh waits on q.chat-turn-build-a-table-the-seventh-column, and this row does not judge it); screen: the redline card opens a review of northwind-nda.docx with N tracked changes, and the table has exactly N rows, one for each change, each naming that change's clause; fail if: there is no redline card, one of the six columns is missing, the table has more or fewer than N rows, or a row names a clause no change of the review is on"

**Text:**

```text
**What is wrong today**
- Nothing pulls issues into a table. A reply card can only be a playbook, template, contract, doc or request; there is no table surface.

**What it should do**
- Pull the issues out of a document into a table. A lawyer sends a document and asks for its issues as a list. Clavia opens them as a table, and the reply carries a redline card beside it (chat-turn.r.a-memo-or-an-issues-list-carries-its-redline, which this job shares with the memo and so stays on the turn page). This is the job kind.chat-job.issues-list. Started from: screen.composer.send.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-thread-pull-an-issues-list` · `part-1-chat/chat-thread/pull-an-issues-list.md`
Rules: `chat-thread.pull-an-issues-list`

Book text version: 787d05a4912f

**Notes**
Add your notes here. An update from the book keeps them.
```

### 19. Chat flows | Job memo from a document | The ask box › Send | A lawyer can get a memo on a document in the firm's own format

**Fields:** Area Chat · Severity Normal · priority medium · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.memo-takes-the-format-files-banner-and-headings` (draft): "run: the Clavia agent run of the first reply was handed northwind-nda.docx, its N tracked changes and house-memo-format.docx; screen: the first memo carries the banner \"HARTWELL LEGAL - PRIVILEGED AND CONFIDENTIAL\" and the headings Matter, Advice, Risks and Next steps, in that order; screen: each issue in it names the number of the tracked change it comes from; screen: none of it is about the format file's filler text; screen: the second memo does not carry that banner; fail if: the banner or a heading is missing or out of order, an issue names no tracked change, the memo quotes the filler text, or the second memo still carries the banner"

**Text:**

```text
**What is wrong today**
- Nothing writes a memo on a document. No canvas kind holds a memo made in the chat, and no chat redline exists for the redline card beside it.

**What it should do**
- Write a memo on a document, in the house format. A lawyer sends a document, and a memo format file when there is one, and asks for a memo. Clavia writes the memo in the document editor, and the reply carries a redline card beside it (chat-turn.r.a-memo-or-an-issues-list-carries-its-redline, which this job shares with the issues list and so stays on the turn page). This is the job kind.chat-job.memo-from-a-document. Started from: screen.composer.send.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-thread-write-a-memo-on-a-document` · `part-1-chat/chat-thread/write-a-memo-on-a-document.md`
Rules: `chat-thread.write-a-memo-on-a-document`

Book text version: c1c2acf95e28

**Notes**
Add your notes here. An update from the book keeps them.
```

### 20. Chat flows | Job my actionables | The ask box › Send | A lawyer can ask the chat for the asks that mention them

**Fields:** Area Chat · Severity One-way door · priority high · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.inbox-holds-only-asks-she-could-read` (draft): "screen: the inbox holds the ask from row-in-<run id>, saying Slack, actor.legal-admin, row-in-<run id>, the words \"Can you check the Row-<run id> NDA by Friday?\" and when it is due; screen: nothing in the inbox or the reply holds \"Row-<run id> secret ask\", row-out-<run id> or \"Row-<run id> other request\"; run: the inbox was handed no ask from row-out-<run id> and none from that request; fail if: either of the two shows, is counted, or is in what the inbox was handed"
- `proof.inbox-reply-counts-merges-and-groups-by-due` (draft): "screen: of the Row-<run id> asks, the reply counts 3 to do, 1 for information, 1 overdue and 1 due today, and names the ones to start with; screen: the reply counts A4 once and says one answer clears both; screen: in the inbox, A1 is in the overdue group, A2 in today, A3 in the information group and A4 once, in later; screen: each shows its source, actor.legal-admin, where it was sent, its matter, its words, one action that starts the work, a way to reply and a way to mark it done; screen: there is a chip per source with its count; fail if: A4 shows twice or is counted twice, an ask is in the wrong group, or an ask lacks its source or its words"

**Text:**

```text
**What is wrong today**
- Nothing gathers the asks that mention the person. A reply card can only be a playbook, template, contract, doc or request; there is no actionables inbox, and nothing reads Slack, Gmail or DocuSign for asks.

**What it should do**
- Gather the asks that mention me, wherever they came from. A lawyer asks what their actionables are. Clavia gathers the asks that mention them, from the places they can already read, and opens them in the actionables inbox, grouped by when they fall due. This is the job kind.chat-job.my-actionables. It takes no input: its pill stages nothing. Started from: screen.composer.send.

**Waits on the PM**
The PM answers these in /next-step. A dev cannot start before.
- `q.chat-thread-gather-my-actionables-whose-connection-reads`: The job may show only what the person could read in each place. DocuSign is the organization's connection, and Intake part 2 reads Slack across every channel the business talks in. A shared connection reads more than one person may see. Whose connection reads each place, and how is a shared one kept to what this person may read? That is privacy, so it waits for you, and it is main.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
PM

**Book**
`slice.chat-thread-gather-my-actionables` · `part-1-chat/chat-thread/gather-my-actionables.md`
Rules: `chat-thread.gather-my-actionables`

Book text version: 5543646aef72

**Notes**
Add your notes here. An update from the book keeps them.
```

### 21. Chat flows | Job playbook redline | The ask box › Send | A lawyer can redline a contract against a playbook in the chat

**Fields:** Area Chat · Severity Normal · priority medium · Type Feature · Dev Category UI+BE · owner Sujal Aggarwal, Pranshu Lakhotia · status Dev Todo

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.redline-reply-counts-groups-and-the-editor-names-its-source` (draft): "screen: while it runs, the steps show reading the file, splitting it into clauses, checking the five positions and drafting the changes; screen: the reply opens by saying three of the five positions need changes and two already match; screen: it then groups the three fixes high, then medium, then low, each with the chip of its clause; screen: the editor is titled \"five-positions-nda (Clavia redline).docx\", and the note under the title names five-positions-nda.docx and Row NDA playbook <run id>, version V; screen: the positions list shows five positions, three Redlined and two Matches; run: the redline holds exactly three tracked changes, and its text with every change read as its old words equals five-positions-nda.docx word for word; fail if: the count or the order of the groups is wrong, a fix carries no chip, the title or the note is different, the positions list leaves out a position that matched, or a word outside the three changes differs from the file"
- `proof.redline-follow-ups-offer-the-next-jobs-and-send-as-her-message` (draft): "screen: the follow-ups offer the deal review pack, an issues table, a deck, an AI-use clause, a tag to the request and a template; screen: pressing the pack's follow-up puts its words as the next turn in actor.lawyer's own bubble; screen: the reply to it carries 4 cards, one each for the memo, the issues table, the deck and the email; fail if: one of the six follow-ups is missing, the press sends nothing or sends it as Clavia's words, or the reply to it is not the pack's"
- `proof.a-chat-edit-lands-as-the-next-numbered-change` (draft): "screen: the change list reads 1 to N plus 1 in that order; screen: change N plus 1, the last, is a clause on AI, still waiting to be accepted; screen: changes 1 to N each name the same clause as before, and 1, 2 and 3 are still accepted; fail if: the AI clause is not a tracked change, it is not last, a change is renumbered, or an accepted change is open again"
- `proof.a-file-with-no-playbook-is-asked-about-with-one-press` (draft): "screen: the first reply asks which playbook to review northwind-nda.docx against, and offers one playbook as a single press; screen: after the first reply, no redline card is in the conversation and no editor is open; screen: after the press, a redline opens and the note under its title names the playbook she pressed; fail if: a review runs before she presses, no playbook is offered as a press, or the note names another playbook"

**Text:**

```text
**What is wrong today**
- Nothing runs this job. New Chat sends every message to the Clavia agent, whose instructions forbid judging a document against a playbook outside Word, and the home screen has no starter pills.

**What it should do**
- Redline a contract against a playbook, and flag what is off-position. A lawyer sends a contract and a playbook from the composer, and Clavia reviews the contract against the playbook's positions. It drafts a tracked change for each position the contract misses, says in the reply how many needed changes, and opens the redline in the document editor. This is the job kind.chat-job.playbook-redline. Three starter pills reach it, and so does typing the words (chat-thread.r.a-starter-pill-stages-and-never-runs). Started from: screen.composer.send.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-thread-redline-against-a-playbook` · `part-1-chat/chat-thread/redline-against-a-playbook.md`
Rules: `chat-thread.redline-against-a-playbook`

Book text version: cb070c72238c

**Notes**
Add your notes here. An update from the book keeps them.
```

### 22. Chat flows | Job renewal calendar | The ask box › Send | A lawyer can build a renewal calendar from their contracts' dates

**Fields:** Area Chat · Severity Normal · priority medium · Type Feature · Dev Category UI+BE · owner Sujal Aggarwal, Pranshu Lakhotia · status Dev Todo

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.calendar-tiles-grid-and-the-clause-behind-a-date` (draft): "screen: the reply says 2 contracts renew themselves, 1 date falls due inside thirty days, gives that date with 12 days left, and says one notice window, cal-c2.docx's, has already gone; screen: the calendar's thirty-day tile says 1, its renew-themselves tile says 2 and its missed tile says 1; screen: the month grid marks each date and its legend says what each mark means; screen: the date on day 12 shows owner Procurement, value GBP 48,000, the words of cal-c1.docx's notice clause, and Open contract, Draft notice and Add to calendar; screen: the upcoming list holds dates still to come and not day minus 7; run: the calendar was handed only dates of the three files, each with its contract, its kind, owner, value and clause words; fail if: a tile gives another count, the missed window is not in the reply, the date shows no clause words, or a date of any other contract shows"
- `proof.calendar-covers-only-contracts-the-person-may-open` (draft): "run: every date the calendar of actor.lawyer was handed is of a contract the query names; screen: her calendar shows the date of open-renewal-<run id>.docx and nothing of hidden-renewal-<run id>.docx; screen: her reply does not name hidden-renewal-<run id>.docx; screen: the calendar of actor.legal-admin shows the date of hidden-renewal-<run id>.docx; fail if: her calendar, its tiles or her reply name or count hidden-renewal-<run id>.docx"

**Text:**

```text
**What is wrong today**
- Nothing builds a renewal calendar. The written planner answers any renewal or notice words with one fixed reply about Brightline and a Notice of Non-renewal template card; it reads no clauses and opens no calendar.

**What it should do**
- Build a renewal calendar from the term, renewal, notice and option clauses. A lawyer asks for a renewal calendar, over the Repository or over a bundle of contracts they send. Clavia reads the dates out of the term, renewal, notice and option clauses, opens them in the calendar, and leads the reply with what is about to fall due. This is the job kind.chat-job.renewal-calendar. Started from: screen.composer.send.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-thread-build-a-renewal-calendar` · `part-1-chat/chat-thread/build-a-renewal-calendar.md`
Rules: `chat-thread.build-a-renewal-calendar`

Book text version: a2d02fdd1db1

**Notes**
Add your notes here. An update from the book keeps them.
```

### 23. Chat flows | Job summarise a contract | The ask box › Send | A lawyer can get a contract summary written in a Word document

**Fields:** Area Chat · Severity Normal · priority medium · Type Feature · Dev Category Product · owner Hitansh Chandra · status Awaiting Customer

**Proof rows** (all `draft`; review round 1 found blocking faults, so none is agreed yet):

- `proof.summary-has-its-shape-two-cards-and-the-contracts-own-term` (draft): "run: the Clavia agent run of this reply was handed signed-nda-5y.docx and Row NDA playbook <run id>, and called Doc Studio; screen: the reply carries two cards, the summary and signed-nda-5y.docx; screen: the summary's parts read in this order: a header naming the mutual NDA, the parties Northwind Ltd and Hartwell Legal LLP, that it is executed, and who prepared it; then an overview, the key terms, the dates and the obligations; and last, the points where it differs from Row NDA playbook <run id>, the five-year term among them; screen: the key terms give the term as five years and name clause 7; screen: a follow-up offers to send the summary to somebody by name; run: the summary file, as actor.lawyer gets it, holds the same parts in the same order; fail if: the term is given as three years anywhere, a part is missing or out of order, any part proposes changing the term, the contract card is missing, or the file holds an internal host, a code comment or a raw id"
- `proof.a-question-is-answered-from-its-clause-and-added-to-the-summary` (draft): "screen: the answer quotes \"60 days' written notice\" and carries a chip to clause 9; screen: the chip opens clause 9, Termination, in the panel; screen: the summary the card opens after Add to summary holds the answer on notice, 60 days' written notice; fail if: the answer gives another notice, quotes no words, the chip opens another clause or nothing, or the summary the card opens does not hold the answer"

**Text:**

```text
**What is wrong today**
- Nothing writes a contract summary in a document editor. No canvas kind holds a Word document made in the chat, so there is no summary card and no source card.

**What it should do**
- Summarise a contract in a Word document. A lawyer sends a contract, picked from the Repository or uploaded, and asks for a summary. Clavia writes the summary in the document editor and puts two cards under the reply, the summary and its source. This is the job kind.chat-job.summarise-a-contract. Started from: screen.composer.send.

**How to check it**
The book has no worked example for these rules yet. Write one in the book first.

**Screen**
no screen (backend only)

**Who starts**
Dev

**Book**
`slice.chat-thread-summarise-a-contract` · `part-1-chat/chat-thread/summarise-a-contract.md`
Rules: `chat-thread.summarise-a-contract`

Book text version: 957d17c07efa

**Notes**
Add your notes here. An update from the book keeps them.
```

## Coverage

**Every action of the feature has exactly one ticket.**

| action | ticket |
|---|---|
| chat-thread.build-a-deal-review-pack | #16 |
| chat-thread.build-a-renewal-calendar | #22 |
| chat-thread.compare-two-versions | #15 |
| chat-thread.edit-a-document | #17 |
| chat-thread.gather-my-actionables | #20 |
| chat-thread.playbook-thread | none needed: built today; its gap row was dropped as built. Its `today` rules have no proof rows yet (out of this run) |
| chat-thread.pull-an-issues-list | #18 |
| chat-thread.redline-against-a-playbook | #21 |
| chat-thread.seed | none needed: built today; its gap row was dropped as built. It is the template and project chat door, so templates are out of scope anyway. Its `today` rules have no proof rows yet (out of this run) |
| chat-thread.start | none needed: the scan found no gap: the code does what the book says. Its `today` rules have no proof rows yet (out of this run) |
| chat-thread.summarise-a-contract | #23 |
| chat-thread.write-a-memo-on-a-document | #19 |
| chat-turn.build-a-calendar | #9 |
| chat-turn.build-a-deck | #10 |
| chat-turn.build-a-table | #14 |
| chat-turn.build-an-actionables-inbox | #13 |
| chat-turn.draft-an-email | #12 |
| chat-turn.hand-the-playbook-to-the-agent | #5 |
| chat-turn.hand-the-review-state-to-the-agent | #6 |
| chat-turn.instruct-the-document-tool | #3 |
| chat-turn.mark-up-a-document | **none: the plan set it aside as too big (11 book rules, at most 10). It needs /next-step's split step first (check R39).** |
| chat-turn.show-an-output-beside-the-chat | #7 |
| chat-turn.switch-on-the-deck-tool | #2 |
| chat-turn.switch-on-the-email-tool | #4 |
| chat-turn.switch-on-the-table-tool | #8 |
| chat-turn.upload-the-deck-template | #1 |
| chat-turn.write-a-document | #11 |

**Every foundation is its own ticket:** tickets #1 to #8, one per foundation action. Each names its starters on its book page (`started_by` or `started_from`).

**Every Chat journey is covered by proof rows, or named as not yet.** A journey counts as covered when each of its build actions has at least one draft proof row.

- `journey.nora-asks-and-legal-delivers`: not yet: no row for chat-thread.seed
- `journey.ben-edits-through-the-chat`: not yet: no row for chat-thread.playbook-thread
- `journey.ben-asks-a-vault-and-tidies-his-chats`: not yet: no row for chat-thread.playbook-thread
- `journey.lena-reads-drafts-and-hands-over`: not yet: no row for chat-thread.playbook-thread
- `journey.ana-runs-the-chat-jobs-on-one-nda`: covered
- `journey.the-pack-builds-its-table`: covered
- `journey.the-pack-builds-its-deck`: not yet: no row for chat-turn.upload-the-deck-template
- `journey.the-pack-writes-its-memo`: covered
- `journey.the-pack-drafts-its-email`: covered
- `journey.a-summary-is-written-added-to-and-emailed`: covered
- `journey.a-memo-takes-the-house-format`: covered
- `journey.the-issues-list-builds-its-table`: covered
- `journey.the-redline-marks-up-the-contract`: covered
- `journey.the-edit-marks-up-her-draft`: covered
- `journey.the-comparison-marks-up-our-version`: covered
- `journey.the-playbook-is-archived-under-a-redline`: covered
- `journey.the-calendar-opens-and-is-narrowed`: covered
- `journey.the-inbox-opens-and-an-ask-is-answered`: covered
- `journey.the-playbook-changes-between-two-jobs`: covered

**No two tickets build the same thing.** These pairs touch, and the book says which ticket builds what:

- #6 hand the review state builds the hand-over; the issues list job (its own ticket) only makes the review first (chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review).
- #5 hand the playbook builds the playbook part of every hand-over; the summary job keeps only handing the contract (chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract).
- #7 show beside the chat builds the place and the viewer; each output ticket says only when its output opens and what its own viewer does.
- #1 upload the deck template must land before #2 switch on the deck tool: the platform offers no deck tool without a template.
- The tool setups (#2, #3, #4, #8) and the output tickets: the setup ticket switches the tool on and writes its instructions; the output ticket builds what the job asks for with it.

**Templates are out of scope.** Listed apart, not planned here:

- In the plan, but out of scope: "Chat flows | Two prefixes are not flows | One template's own edit screen › Create Draft | Create Draft sits at the foot of a template's page" (slice.chat-flows-two-prefixes-are-not-flows-control-places, Type Bug). This is the Create Draft template-page bug. Leave it out when the plan is sent.
- `kind.chat-job.draft-from-a-template`: planned in the book, no action, no ticket.
- `kind.chat-job.template-from-precedents`: planned in the book, no action, no ticket.

## PM questions to answer first

Every open main question that holds a ticket, with its recommended option.

- **q.canvas-what-a-reload-keeps** (one-way; holds tickets #7, #9, #10, #11, #12, #13, #14). Recommended: every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it
- **q.chat-thread-gather-my-actionables-whose-connection-reads** (one-way; holds tickets #20). Recommended: Slack and Gmail are read through the person's own connection, so only what they may read is read; DocuSign through the organization's, keeping only envelopes the person is named on
- **q.chat-turn-draft-an-email-when-a-job-email-opens** (one-way; holds tickets #12). Recommended: the pack's email waits on its card; an email a follow-up asks for opens by itself beside the chat
- **q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list** (one-way; holds tickets #5). Recommended: the latest published version, named in the output
- **q.chat-turn-hand-the-review-state-a-memo-with-no-review** (one-way; holds tickets #6). Recommended: the memo job reviews the document against a playbook first, as the issues list does
- **q.chat-turn-upload-the-deck-template-who-and-where** (one-way; holds tickets #1). Recommended: a legal admin, in Settings › General under Workspace; the file is kept on the agent's own setup on the platform, and an upload replaces the one before; a file that is not a .pptx, or that the platform cannot read, is refused with the reason, and the last one to finish wins
- **q.chat-turn-where-an-output-is-kept** (one-way; holds tickets #7, #9, #10, #11, #12, #13, #14). Recommended: only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it
- **q.chat-thread-which-playbook-a-summary-memo-or-list-uses** (two-way; holds tickets #5, #6, #11, #17, #18, #19, #23). Recommended: they ask which playbook in the chat when none was named, as the redline job does
- **q.chat-turn-build-a-deck-which-template** (two-way; holds tickets #1). Recommended: the firm's own PowerPoint deck, with a plain default template until the firm gives one
- **q.chat-turn-calendar-and-inbox-are-built-as** (two-way; holds tickets #9, #13). Recommended: a page of Legal Brain's own beside the chat, which the agent fills with what the job read

## Known faults in the planned text

The script's planned calls differ from the fields above. Correct them before anything is sent:

| # | ticket | planned | corrected | why |
|---|---|---|---|---|
| 1 | Someone can upload the firm's slide template in Settings | Severity: Normal | One-way door | an open one-way question blocks a row of it |
| 1 | Someone can upload the firm's slide template in Settings | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 2 | The agent can build slides, and knows what each job's slides hold | priority: high | medium | atlas.priority_by_severity gives medium for Normal |
| 2 | The agent can build slides, and knows what each job's slides hold | Dev Category: UI+BE | BE | agent setup only, no screen |
| 2 | The agent can build slides, and knows what each job's slides hold | assignee: none | Pranshu Lakhotia | atlas.assignee_by_dev_category; the plan sets no owner |
| 3 | The agent's document tool knows what each job's document holds | priority: high | medium | atlas.priority_by_severity gives medium for Normal |
| 3 | The agent's document tool knows what each job's document holds | Dev Category: UI+BE | BE | agent setup only, no screen |
| 3 | The agent's document tool knows what each job's document holds | assignee: none | Pranshu Lakhotia | atlas.assignee_by_dev_category; the plan sets no owner |
| 4 | The agent can draft emails, and knows what each job's email says | priority: high | medium | atlas.priority_by_severity gives medium for Normal |
| 4 | The agent can draft emails, and knows what each job's email says | Dev Category: UI+BE | BE | agent setup only, no screen |
| 4 | The agent can draft emails, and knows what each job's email says | assignee: none | Pranshu Lakhotia | atlas.assignee_by_dev_category; the plan sets no owner |
| 5 | Change cards quote the chosen playbook's own words and fallbacks | Severity: Normal | One-way door | an open one-way question blocks a row of it |
| 5 | Change cards quote the chosen playbook's own words and fallbacks | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 6 | The pack's outputs agree with which redline changes are accepted | Severity: Normal | One-way door | an open one-way question blocks a row of it |
| 6 | The pack's outputs agree with which redline changes are accepted | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 7 | A table, slides, document or email can open beside the chat | Severity: Normal | Privacy | an open one-way question blocks a row of it |
| 7 | A table, slides, document or email can open beside the chat | Dev Category: UI+BE | Product | an open main question must be answered first |
| 7 | A table, slides, document or email can open beside the chat | status: Dev Todo | Awaiting Customer | follows the Dev Category |
| 7 | A table, slides, document or email can open beside the chat | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 8 | The agent can build tables, and never makes up a row | priority: high | medium | atlas.priority_by_severity gives medium for Normal |
| 8 | The agent can build tables, and never makes up a row | Dev Category: UI+BE | BE | agent setup only, no screen |
| 8 | The agent can build tables, and never makes up a row | assignee: none | Pranshu Lakhotia | atlas.assignee_by_dev_category; the plan sets no owner |
| 9 | The renewal calendar opens beside the chat with each date's clause | Severity: Normal | One-way door | an open one-way question blocks a row of it |
| 9 | The renewal calendar opens beside the chat with each date's clause | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 10 | The deal review pack builds its slides and shows them beside the chat | Severity: Normal | Privacy | an open one-way question blocks a row of it |
| 10 | The deal review pack builds its slides and shows them beside the chat | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 11 | The deal review pack writes a summary memo that opens beside the chat | Severity: Normal | Privacy | an open one-way question blocks a row of it |
| 11 | The deal review pack writes a summary memo that opens beside the chat | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 12 | The deal review pack drafts an email to the other side | Severity: Normal | One-way door | an open one-way question blocks a row of it |
| 12 | The deal review pack drafts an email to the other side | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 13 | The inbox of asks opens beside the chat, grouped by when each is due | Severity: Normal | One-way door | an open one-way question blocks a row of it |
| 13 | The inbox of asks opens beside the chat, grouped by when each is due | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 14 | The deal review pack's issues table opens beside the chat | Severity: Normal | Privacy | an open one-way question blocks a row of it |
| 14 | The deal review pack's issues table opens beside the chat | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 15 | A lawyer can compare two versions and see the edits as tracked changes | priority: high | medium | atlas.priority_by_severity gives medium for Normal |
| 15 | A lawyer can compare two versions and see the edits as tracked changes | assignee: none | Sujal Aggarwal, Pranshu Lakhotia | atlas.assignee_by_dev_category; the plan sets no owner |
| 16 | A lawyer can turn a redline into a deal review pack in the chat | priority: high | medium | atlas.priority_by_severity gives medium for Normal |
| 16 | A lawyer can turn a redline into a deal review pack in the chat | assignee: none | Sujal Aggarwal, Pranshu Lakhotia | atlas.assignee_by_dev_category; the plan sets no owner |
| 17 | A lawyer can send a document in the chat and edit it by instructions | priority: high | medium | atlas.priority_by_severity gives medium for Normal |
| 17 | A lawyer can send a document in the chat and edit it by instructions | Dev Category: UI+BE | Product | an open main question must be answered first |
| 17 | A lawyer can send a document in the chat and edit it by instructions | status: Dev Todo | Awaiting Customer | follows the Dev Category |
| 17 | A lawyer can send a document in the chat and edit it by instructions | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 18 | A lawyer can pull a document's issues into a table in the chat | priority: high | medium | atlas.priority_by_severity gives medium for Normal |
| 18 | A lawyer can pull a document's issues into a table in the chat | Dev Category: UI+BE | Product | an open main question must be answered first |
| 18 | A lawyer can pull a document's issues into a table in the chat | status: Dev Todo | Awaiting Customer | follows the Dev Category |
| 18 | A lawyer can pull a document's issues into a table in the chat | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 19 | A lawyer can get a memo on a document in the firm's own format | priority: high | medium | atlas.priority_by_severity gives medium for Normal |
| 19 | A lawyer can get a memo on a document in the firm's own format | Dev Category: UI+BE | Product | an open main question must be answered first |
| 19 | A lawyer can get a memo on a document in the firm's own format | status: Dev Todo | Awaiting Customer | follows the Dev Category |
| 19 | A lawyer can get a memo on a document in the firm's own format | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 20 | A lawyer can ask the chat for the asks that mention them | Severity: Normal | One-way door | an open one-way question blocks a row of it |
| 20 | A lawyer can ask the chat for the asks that mention them | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |
| 21 | A lawyer can redline a contract against a playbook in the chat | priority: high | medium | atlas.priority_by_severity gives medium for Normal |
| 21 | A lawyer can redline a contract against a playbook in the chat | assignee: none | Sujal Aggarwal, Pranshu Lakhotia | atlas.assignee_by_dev_category; the plan sets no owner |
| 22 | A lawyer can build a renewal calendar from their contracts' dates | priority: high | medium | atlas.priority_by_severity gives medium for Normal |
| 22 | A lawyer can build a renewal calendar from their contracts' dates | assignee: none | Sujal Aggarwal, Pranshu Lakhotia | atlas.assignee_by_dev_category; the plan sets no owner |
| 23 | A lawyer can get a contract summary written in a Word document | priority: high | medium | atlas.priority_by_severity gives medium for Normal |
| 23 | A lawyer can get a contract summary written in a Word document | Dev Category: UI+BE | Product | an open main question must be answered first |
| 23 | A lawyer can get a contract summary written in a Word document | status: Dev Todo | Awaiting Customer | follows the Dev Category |
| 23 | A lawyer can get a contract summary written in a Word document | assignee: none | Hitansh Chandra | atlas.assignee_by_dev_category; the plan sets no owner |

Other faults in the planned text:

- #1 upload the deck template says "Screen: no screen (backend only)" and "The book has no worked example". It has a screen control (screen.settings.deck-template, in Settings) and an example (chat-turn.upload-the-deck-template.x.the-firms-template-is-uploaded). The script does not read a no-code control on a Settings screen.
- The output titles say "The deal review pack ..." (deck, table, document, email). Each output is also built by other jobs: the table by the issues list, the document by the summary and memo jobs, the email by the summary and issues list. Better titles: "Chat jobs build an issues table that opens beside the chat", and so on for each.
- The parent ticket's "Ready to build" list holds the template-page bug ticket, which is out of scope, and lists the edit, issues list, summary and memo jobs as ready although each waits on the main question q.chat-thread-which-playbook-a-summary-memo-or-list-uses.
- `chat-turn.mark-up-a-document` gets no ticket. The redline, edit and comparison jobs end in it, so those three tickets cannot be finished until it is split and planned.
- The plan files no proof rows on the tickets ("How to check it" lists none agreed): every row is still `draft`.
