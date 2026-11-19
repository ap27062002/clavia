# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/Users/saumyapandey/legal-brain/.claude/worktrees/chat-jobs-all/prd`
- As-built book: `none`
- Inventory: `/Users/saumyapandey/legal-brain/.claude/worktrees/chat-jobs-all/prd-work/inventory.json`
- Made: 2026-11-19T15:53:21Z

**2 confirmed, 0 still to check, 0 dropped.**

## Counts

| severity | rows |
|---|---|
| normal | 2 |

| kind | rows |
|---|---|
| missing-action | 2 |

| slice | rows |
|---|---|
| slice.chat-turn-show-proposals-on-a-document | 1 |
| slice.chat-turn-show-tracked-changes-on-a-document | 1 |

| part | rows |
|---|---|
| part-1-chat | 2 |

## Confirmed: normal (2)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| missing-action:chat-turn.show-proposals-on-a-document | missing-action | chat-turn.show-proposals-on-a-document | Open a person's own document as it was sent, with proposals that wait until they are applied. When the edit job (chat-thread.edit-a-document) opens a person's own document, Clavia shows it exactly as it was sent. Each instruction the person then types becomes proposals on it. A proposal changes nothing until the person applies it, and an applied one becomes a tracked change or a note in the margin. Started from: nothing named. | A file sent in the chat opens only in a read-only media viewer with Download and Close. Proposals that wait for Apply exist only for a request's own document (propose_doc_edits in the request page's side pane), never for a file sent in the chat. | fe:clavia/chat/MediaViewer.tsx "56px bar with Download and Close" | slice.chat-turn-show-proposals-on-a-document |
| missing-action:chat-turn.show-tracked-changes-on-a-document | missing-action | chat-turn.show-tracked-changes-on-a-document | Show a document with tracked changes beside the chat, for the person to accept or reject one by one. Clavia shows a document with tracked changes beside the chat, inside a reply, when a job asks for one. Today the jobs that ask are a redline against a playbook (chat-thread.redline-against-a-playbook), an edit of the person's own document (chat-thread.edit-a-document), and a comparison of two versions (chat-thread.compare-two-versions). A chat instruction later adds a change to the same document, so chat-thread.ask starts it too. For the edit job, chat-turn.show-proposals-on-a-document holds the proposals; one the person applies becomes a tracked change here. The person then settles each change on its own. Started from: nothing named. | Tracked changes open beside the chat only for a request's own stored document (propose_edit, legal only). A file sent in the chat is never marked up: the agent's only output tool makes a new file, and no job redlines, edits or compares a sent file as tracked changes. | fe:clavia/chat/ProposedEditPanel.tsx "the request's own document opens beside the chat" | slice.chat-turn-show-tracked-changes-on-a-document |
