# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/Users/saumyapandey/legal-brain/.claude/worktrees/chat-workflows-intake-requirements-35db05/prd`
- As-built book: `none`
- Inventory: `/Users/saumyapandey/legal-brain/.claude/worktrees/chat-workflows-intake-requirements-35db05/prd-work/inventory.json`
- Made: 2026-11-19T13:04:10Z

**5 confirmed, 0 still to check, 0 dropped.**

## Counts

| severity | rows |
|---|---|
| normal | 5 |

| kind | rows |
|---|---|
| missing-action | 5 |

| slice | rows |
|---|---|
| slice.chat-thread-build-a-deal-review-pack | 1 |
| slice.chat-turn-build-a-deck | 1 |
| slice.chat-turn-build-a-table | 1 |
| slice.chat-turn-draft-an-email | 1 |
| slice.chat-turn-write-a-document | 1 |

| part | rows |
|---|---|
| part-1-chat | 5 |

## Confirmed: normal (5)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| missing-action:chat-thread.build-a-deal-review-pack | missing-action | chat-thread.build-a-deal-review-pack | Build a deal review pack from a redline: issues table, deck, memo and email. A lawyer asks for the deal review pack, from its starter pill or as a follow-up to a redline. Clavia builds four things from the redline as it stands, opens the memo in the document editor, and puts the table, the deck and the email on their own cards. This is the job kind.chat-job.deal-review-pack. Started from: screen.composer.send. | Nothing builds a deal review pack. The canvas still has five kinds (playbook, request draft, chat request, request document, incoming playbook), with no issues table, deck or email surface, and no chat redline exists to build one from. | fe:clavia/artifact/types.ts "export const CanvasType = {" | slice.chat-thread-build-a-deal-review-pack |
| missing-action:chat-turn.build-a-deck | missing-action | chat-turn.build-a-deck | Build the deck a chat job asks for, as the platform's own deck beside the chat. Clavia builds a deck of slides inside a chat reply, when a job asks for one. Today the deal review pack asks for it. The deck is the platform's own artifact, built on a PowerPoint template and shown beside the chat by the platform's own viewer (dec.2026-11-19.chat-outputs-are-platform-artifacts). Started from: nothing named. | The saved Clavia agent has no deck tool: its tool list ends at createDocxOrPdf, and renderArtifact is not among its capabilities that are on. The app wraps the platform viewer in app/src/components/artifacts.tsx, but no screen uses it, so no deck can show beside the chat. | be:docs/agents/clavia-agent.md "createDocxOrPdf (built-in, editable document)" | slice.chat-turn-build-a-deck |
| missing-action:chat-turn.build-a-table | missing-action | chat-turn.build-a-table | Build the issues table a chat job asks for, as the platform's own table beside the chat. Clavia builds an issues table inside a chat reply, when a job asks for one. Today the deal review pack asks for it. Later the issues list job will too. The table is the platform's own artifact, shown beside the chat by the platform's own viewer (dec.2026-11-19.chat-outputs-are-platform-artifacts). Started from: nothing named. | The saved Clavia agent has no table tool: its tool list ends at createDocxOrPdf, and renderArtifact is not among its capabilities that are on. No screen uses the viewer wrapper in app/src/components/artifacts.tsx, so no table can show beside the chat. | be:docs/agents/clavia-agent.md "createDocxOrPdf (built-in, editable document)" | slice.chat-turn-build-a-table |
| missing-action:chat-turn.draft-an-email | missing-action | chat-turn.draft-an-email | Draft the email a chat job asks for, as the platform's own email draft beside the chat. Clavia drafts an email inside a chat reply, when a job asks for one. Today the deal review pack asks for its email to the other side's contact. The email is the platform's own draft, shown beside the chat (dec.2026-11-19.chat-outputs-are-platform-artifacts). Clavia never sends it. Started from: nothing named. | The saved Clavia agent has no email draft tool (no Compose Email in its tool list or capabilities that are on), and no screen shows an email draft beside the chat. Nothing sends an email either. | be:docs/agents/clavia-agent.md "Other capabilities on: executeCodeInSandbox, loadSkill" | slice.chat-turn-draft-an-email |
| missing-action:chat-turn.write-a-document | missing-action | chat-turn.write-a-document | Write the memo or document a chat job asks for, as the platform's own document beside the chat. Clavia writes a document inside a chat reply, when a job asks for one. Today the deal review pack asks for its summary memo. Later the summary and memo jobs will too. The document is the platform's own artifact, shown beside the chat (dec.2026-11-19.chat-outputs-are-platform-artifacts). Started from: nothing named. | The agent has the document tool (createDocxOrPdf), but renderArtifact is not on, no job asks it for a memo, and no screen uses the viewer wrapper in app/src/components/artifacts.tsx. So no memo is written for a chat job or opened beside the chat. | be:docs/agents/clavia-agent.md "Other capabilities on: executeCodeInSandbox, loadSkill" | slice.chat-turn-write-a-document |
