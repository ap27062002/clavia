---
id: chg.2026-11-19.chat-jobs-docs
kind: change
title: The summary and memo jobs keep only what is about the job, and their documents' rules move to the document action
status: done
---

# The summary and memo jobs keep only what is about the job, and their documents' rules move to the document action

## 1. Why
The summary job (chat-thread.summarise-a-contract, PRD R-7) and the memo job
(chat-thread.write-a-memo-on-a-document, R-8.1) each make a document. The deal review pack's outputs were
made ticket-ready the same day (chg.2026-11-19.deal-review-pack-outputs), and these two follow the same
pattern. Both reuse chat-turn.write-a-document, the platform's own document
(dec.2026-11-19.chat-outputs-are-platform-artifacts). The summary's email to a named person (R-7.4)
reuses chat-turn.draft-an-email. No new output action was written.

Two rules moved to chat-turn.write-a-document, with `rename_ids.py`, because each says what the document
holds: the summary's shape (R-7.1) and the memo's format (R-8.1). Their text, status, decision, sources and
questions are unchanged. Each moved with its example, and each example gained one line on the agent's
tool, so it also tests chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document. The questions about
them stay on their job pages, and the rename fixed their `blocks`.

Each job page keeps what is about the job as a whole. The summary page keeps its two cards (R-7.2, with
R-7.4's offer) and its answers in the chat (R-7.3). Each job gains one rule that the agent is handed its
inputs, as the pack's review state is: the contract and its playbook for a summary, and the document and
its format file for a memo. The main question q.chat-thread-which-playbook-a-summary-memo-or-list-uses
stays open, and now also blocks the summary's new rule.

Where the PRD and the platform leave something open, one question goes to the PM, at edge, with the
platform's way recommended: how a summary goes in the platform's email draft, and where the named person's
address comes from (q.chat-turn-draft-an-email-what-a-summarys-email-holds). The platform's document tool
builds from sections on one global template, which is added to the ask of the existing
q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known rather than asked twice. The platform's
own code is not in this repo, so none of it is quoted; the facts are from
`prd-work/research/2026-11-19-platform-artifact-outputs.md`. Review round 1 is
`prd-work/review/round-1-chat-jobs-docs.md`.
Add to summary changes a document, which the platform does as a new file; that reuses
q.chat-turn-a-changed-deck-or-document-is-a-new-file.

Today's agent never sets a document against a playbook outside Word. The summary's last section does, so
that is named and not asked, in a new conflict row beside chat-thread.conflict.which-chat-runs-the-jobs.

The rename also rewrote the moved ids inside two older done notes, as the pack's rename did.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-turn.write-a-document.r.a-contract-summary-has-one-shape | changed | part-1-chat/chat-turn/write-a-document.md | moved from part-1-chat/chat-thread/summarise-a-contract.md, where it was chat-thread.summarise-a-contract.r.a-contract-summary-has-one-shape, with its paragraph on the last section |
| chat-turn.write-a-document.x.a-contract-is-summarised | changed | part-1-chat/chat-turn/write-a-document.md | moved from the summary page, where it was chat-thread.summarise-a-contract.x.a-contract-is-summarised; it gains a line on the agent's tool |
| chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given | changed | part-1-chat/chat-turn/write-a-document.md | moved from part-1-chat/chat-thread/write-a-memo-on-a-document.md, where it was chat-thread.write-a-memo-on-a-document.r.a-memo-follows-the-format-it-was-given; a paragraph names the platform's one template and the format-file question |
| chat-turn.write-a-document.x.a-memo-takes-the-house-format | changed | part-1-chat/chat-turn/write-a-document.md | moved from the memo page, where it was chat-thread.write-a-memo-on-a-document.x.a-memo-takes-the-house-format; it gains a line on the agent's tool |
| chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it | added | part-1-chat/chat-turn/write-a-document.md | Add to summary puts the answer into the summary (R-7.3) |
| chat-turn.write-a-document.x.an-answer-is-added-to-the-summary | added | part-1-chat/chat-turn/write-a-document.md | its example |
| chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document | changed | part-1-chat/chat-turn/write-a-document.md | the tool's instructions cover the pack's memo, a contract summary and a memo on a document; it quotes R-7.1 and R-8.1 too |
| chat-turn.write-a-document | changed | part-1-chat/chat-turn/write-a-document.md | started by the summary and memo jobs too; its first part, part-way prose, empty-input and deleted-link rows name them |
| q.chat-turn-a-changed-deck-or-document-is-a-new-file | changed | part-1-chat/chat-turn/write-a-document.md | it also blocks the Add to summary rule |
| chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract | added | part-1-chat/chat-thread/summarise-a-contract.md | the agent is handed the contract and the playbook (R-7.1, R-7.3) |
| chat-thread.summarise-a-contract.x.the-agent-is-handed-the-contract | added | part-1-chat/chat-thread/summarise-a-contract.md | its example |
| chat-thread.summarise-a-contract | changed | part-1-chat/chat-thread/summarise-a-contract.md | its first part names the output rules; a paragraph names where the two cards are kept and the email rule |
| chat-thread.summarise-a-contract.x.a-summary-is-questioned-and-added-to | changed | part-1-chat/chat-thread/summarise-a-contract.md | it also names the Add to summary rule |
| q.chat-thread-summarise-a-contract-adding-an-answer | changed | part-1-chat/chat-thread/summarise-a-contract.md | it also blocks the Add to summary rule |
| chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file | added | part-1-chat/chat-thread/write-a-memo-on-a-document.md | the agent is handed the document, its redline and, when attached, the format file (R-8.1, R-8.3) |
| chat-thread.write-a-memo-on-a-document.x.the-agent-is-handed-the-document-and-its-format-file | added | part-1-chat/chat-thread/write-a-memo-on-a-document.md | its example |
| chat-thread.write-a-memo-on-a-document | changed | part-1-chat/chat-thread/write-a-memo-on-a-document.md | its first part names the moved format rule |
| q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known | changed | part-1-chat/chat-thread/write-a-memo-on-a-document.md | it also blocks the memo's new rule, and its ask says the platform's tool builds on one global template |
| q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later | changed | part-1-chat/chat-thread/write-a-memo-on-a-document.md | it also blocks the memo's new rule |
| chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named | added | part-1-chat/chat-turn/draft-an-email.md | a summary is drafted to the person the lawyer names (R-7.4) |
| chat-turn.draft-an-email.x.a-summary-is-emailed | added | part-1-chat/chat-turn/draft-an-email.md | its example |
| chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email | changed | part-1-chat/chat-turn/draft-an-email.md | the tool's instructions cover a summary's email too; it quotes R-7.4 |
| chat-turn.draft-an-email | changed | part-1-chat/chat-turn/draft-an-email.md | started by the summary job too; its first part, part-way prose, empty-input and deleted-link rows name it |
| chat-turn.draft-an-email.k.who-receives | added | part-1-chat/chat-turn/draft-an-email.md | who receives a drafted email is the one-way q.chat-thread-a-job-email-is-really-sent (review round 1) |
| q.chat-turn-draft-an-email-what-a-summarys-email-holds | added | part-1-chat/chat-turn/draft-an-email.md | two-way, edge, for the PM: the summary attached or in the body, where the named person's address comes from, and an ask with no summary (review round 1) |
| q.chat-thread-which-playbook-a-summary-memo-or-list-uses | changed | part-1-chat/chat-thread/00-about.md | it also blocks both jobs' new rules; still two-way, main and open |
| chat-thread.conflict.a-summary-is-set-against-a-playbook | added | part-1-chat/chat-thread/00-about.md | today's agent never sets a document against a playbook outside Word, and the summary does; named and not asked |
| kind.panel-surface.document-editor | changed | part-1-chat/kinds-panel-surface.md | it names chat-turn.write-a-document and its three documents |
| canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces | changed | part-1-chat/canvas/00-about.md | its prose names the summary and the memo too; the rule is unchanged |
| chat-turn | changed | part-1-chat/chat-turn/00-about.md | its first part says the summary and memo jobs start its outputs too |
| book.journeys | changed | journeys.md | two new journeys, a-summary-is-written-added-to-and-emailed and a-memo-takes-the-house-format, so each new start pair runs back to back |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.chat-jobs-docs
why: the summary and memo jobs keep only what is about the job, so each document rule can be its own ticket on the document action
decisions: [dec.2026-11-19.chat-outputs-are-platform-artifacts]
added: [chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it, chat-turn.write-a-document.x.an-answer-is-added-to-the-summary, chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract, chat-thread.summarise-a-contract.x.the-agent-is-handed-the-contract, chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file, chat-thread.write-a-memo-on-a-document.x.the-agent-is-handed-the-document-and-its-format-file, chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named, chat-turn.draft-an-email.x.a-summary-is-emailed, chat-thread.conflict.a-summary-is-set-against-a-playbook, chat-turn.draft-an-email.k.who-receives, q.chat-turn-draft-an-email-what-a-summarys-email-holds]
changed: [chat-turn.write-a-document.r.a-contract-summary-has-one-shape, chat-turn.write-a-document.x.a-contract-is-summarised, chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given, chat-turn.write-a-document.x.a-memo-takes-the-house-format, chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document, chat-turn.write-a-document, q.chat-turn-a-changed-deck-or-document-is-a-new-file, chat-thread.summarise-a-contract, chat-thread.summarise-a-contract.x.a-summary-is-questioned-and-added-to, q.chat-thread-summarise-a-contract-adding-an-answer, chat-thread.write-a-memo-on-a-document, q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known, q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later, chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email, chat-turn.draft-an-email, q.chat-thread-which-playbook-a-summary-memo-or-list-uses, kind.panel-surface.document-editor, canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces, chat-turn]
removed: []
```
