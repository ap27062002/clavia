---
id: review.chat-foundations.round-3
kind: review
change: chg.2026-11-19.chat-foundations
round: 3
date: 2026-11-19
---

# Review, round 3: chg.2026-11-19.chat-foundations

A fresh reviewer that wrote no page. Way 3 on a Way 2 book: the truth source is the PM request and
answers.md. Platform facts were checked against prd-work/research/2026-11-19-platform-artifact-outputs.md.
`check.py prd`: exit 0, 0 blocking (branch book/chat-jobs-all at eb7f6a1d). Round 2 fixes read in
`git diff d65c5bc0 eb7f6a1d -- prd`.

- action pages checked: 8 of 8 (switch-on-the-deck-tool, switch-on-the-table-tool, switch-on-the-email-tool, instruct-the-document-tool, upload-the-deck-template, hand-the-review-state-to-the-agent, hand-the-playbook-to-the-agent, show-an-output-beside-the-chat), plus the open rules of build-a-table, build-a-deck, write-a-document and draft-an-email, write-a-memo-on-a-document, pull-an-issues-list, summarise-a-contract, journeys.md, screens/part-9-settings.md and the change note
- `started_from` sources opened: 1 of 1 (screen.settings.deck-template, both rows)
- automations checked for version: 0 of 0 (no code)
- today rows sampled: 0 of 0
- cases tried: 6
- `pm:` quotes opened: 8 of 8 re-cited or touched by round 2 (R-2.2, R-2.5, R-7.1, R-7.4, R-8.1, R-8.2, R-8.3, and "a short answer in chat, a card for each output, and the output open on the right"; all word for word), plus the starter pills table rows 4, 13 and 14
- eye-read controls checked: 0 of 0
- "silent" claims searched again: 0 of 0
- round 2 findings re-checked: 12 of 12; round 1 non-blocking ones re-checked: 4 of 4

## Round 2 findings, re-checked

| round 2 id | now | why |
|---|---|---|
| r2.01 | partly fixed: see r3.01 and r3.04 | the pack's email now waits on its card, and the issues list's table opens by itself; but the email rule now says every email waits on its card, and the table rule names 2 of its 3 starters |
| r2.02 | fixed, but see r3.03 | the memo is in started_by and in the rule; nothing makes the review for a memo on a document with no review yet |
| r2.03 | fixed | step 19 cites r.an-issues-list-or-a-memo-is-handed-its-review |
| r2.04 | fixed | step 14 and journey step 3 cite r.a-summary-memo-or-list-is-handed-its-playbook |
| r2.05 | fixed | both screen rows say "who may press it waits on q.chat-turn-upload-the-deck-template-who-and-where" |
| r2.06 | partly fixed: see r3.02 | step 11 now waits, but it hangs the version on a question that does not ask it |
| r2.07 | partly fixed: see r3.06 | the rows and `added:` list are there; the count and some changed rows are not |
| r2.08 | fixed | summarise-a-contract, write-a-memo-on-a-document and pull-an-issues-list each name chat-turn.hand-the-playbook-to-the-agent |
| r2.09 | partly fixed: see r3.08 | the conflict row says "checking that the capability ... is on"; the decided rule still says "shall switch on" |
| r2.10 | still open, non-blocking (left by the writer) | deleted-link still points at q.chat-turn-build-a-deck-which-template |
| r2.11 | still open, non-blocking (left by the writer) | empty-input still points at chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about |
| r2.12 | partly fixed: see r3.07 | `case: outside` became `case: who-may`, which the examples do not test either |
| r1.09 | still open, non-blocking | hand-the-review-state-to-the-agent.md `reads: []` unchanged |
| r1.10 | still open, non-blocking | hand-the-playbook-to-the-agent.md read-cap still "n/a: it hands every position of one playbook" with no N |
| r1.11 | still open, non-blocking | the four setup pages are unchanged since round 1 |
| r1.14 | still open, non-blocking | the output pages' examples still list the setup rules |

## Findings

| id | page | kind | evidence | blocking |
|---|---|---|---|---|
| r3.01 | part-1-chat/chat-turn/draft-an-email.md | wrong-fact | The r2.01 fix made one rule for every email: chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends "keep it as the platform's own email draft, which opens beside the chat when its card is pressed". But "wait on the card" is the pack's rule only: pm:request-2026-11-18-chat-prd.md "R-2.2 The memo opens in the editor; the other three open in their own surfaces from their cards." sits under "R-2 Deal review pack". The rule's own second source says the other thing: pm:request-2026-11-18-chat-prd.md "a short answer in chat, a card for each output, and the output open on the right, ready to edit, export, send or tag." draft-an-email has 4 starters (`started_by: [chat-thread.build-a-deal-review-pack, chat-thread.summarise-a-contract, chat-thread.ask, chat-turn.build-a-calendar]`), and the follow-up emails (R-7.4 "Follow-up: email the summary to a named person.", R-8.2 "email or export it") are not the pack. Say per starter when the email opens by itself and when from its card, as the table rule now does, or ask the PM. | yes |
| r3.02 | journeys.md | not-carried | Rest of r2.06. Step 11 now says "which one, as Ana named none this time, and which version after the clause went, waits on q.chat-thread-which-playbook-a-summary-memo-or-list-uses". That question asks only which playbook (options "they ask which playbook in the chat when none was named ... \| they use the playbook the person used last in the conversation"); nothing in it asks which version. The version question, q.chat-turn-mark-up-a-document-which-playbook-version, has `blocks: [chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook]` only. So the new rule chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook says "each with its fallback and the playbook's version" with no question on which version, while its source says pm:request-2026-11-18-chat-prd.md "points that differ from the current playbook". Add the summary, memo and list rule to the version question's `blocks` (or say "current" means the published one, from R-7.1), and point step 11 at the version question. | yes |
| r3.03 | part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md | missing | The memo is now a starter, and the rule hands "the tracked changes of that document's review", saying "The job makes or finds the review". But no rule makes the review for the memo's main flow. Pill 13 stages no playbook and no review: pm:request-2026-11-18-chat-prd.md "\| 13 \| Memo from a document \| Sample NDA + memo format file \| Write a memo on this NDA using our memo format. \| Document editor: memo in the house format, plus a redline card \|". The issues list has its own rule for this (chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review "shall review the document against a playbook"). The memo has none: its inputs rule only hands "the document sent with the message, its redline", and the memo page still says "A memo was never reviewed". The `empty-input` row points only at the pack's q.chat-thread-build-a-deal-review-pack-nothing-to-build-from. The journey tests a memo only after a redline exists (steps 12 and 15 "on the redline we have"). Say whether the memo job reviews the document first, as the issues list does, or ask. | yes |
| r3.04 | part-1-chat/chat-turn/build-a-table.md | missing | The open rule now names 2 starters: "by itself when the issues list job built it, and from its card when the pack did". `started_by: [chat-thread.build-a-deal-review-pack, chat-thread.ask, chat-thread.pull-an-issues-list]`: a table asked for in a plain message (chat-thread.ask) has no answer. | no |
| r3.05 | part-1-chat/chat-turn/draft-an-email.md | missing | Two rules give a different To for one email, with no `unless`. chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends "addressed to the other side's contact" covers every email. chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named "draft an email to that person with the summary". Not new in round 2, but round 2 rewrote this sentence and kept the clause. q.canvas-what-an-email-a-job-drafts-holds asks what To holds, so it is held, not lost. | no |
| r3.06 | changes/done/chg.2026-11-19.chat-foundations.md | unclear | Rest of r2.07. It says "Four rules and one question are new", but `added:` lists five new rules (r.a-legal-admin-uploads-the-template, r.the-agent-may-show-an-output, r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat, r.an-issues-list-or-a-memo-is-handed-its-review, r.a-summary-memo-or-list-is-handed-its-playbook). It still does not list the `who_may` change on upload-the-deck-template, the `blocks` change on q.chat-thread-what-a-job-sends-out-must-not-hold and q.chat-thread-which-playbook-a-summary-memo-or-list-uses, or the edits to write-a-memo-on-a-document, summarise-a-contract and pull-an-issues-list. | no |
| r3.07 | part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md | unclear | Rest of r2.12. chat-turn.hand-the-review-state-to-the-agent.x.an-issues-list-is-handed-its-review and chat-turn.hand-the-playbook-to-the-agent.x.a-summary-is-handed-its-playbook now say `case: who-may`, but neither has a person who may not, or a playbook she may not see. Each is the plain happy path. Also, r.an-issues-list-or-a-memo-is-handed-its-review waits on q.chat-thread-which-playbook-a-summary-memo-or-list-uses, but a memo "on the redline we have" (journey step 15) picks no playbook. | no |
| r3.08 | part-1-chat/chat-turn/show-an-output-beside-the-chat.md | unclear | Rest of r2.09. The decided rule chat-turn.show-an-output-beside-the-chat.r.the-agent-may-show-an-output still says "**The system shall** switch on ... the platform's capability", while the page says "It may be on already" and "the work may only be to check the live agent and save its export". The conflict row in chat-turn/00-about.md still says "the live agent is at version 161"; no file in prd-work/research/ or backend/docs/ names version 161. | no |

## Open findings
| finding | what | why left open |
|---|---|---|
| r3.01 | q.chat-turn-draft-an-email-when-a-job-email-opens: when a follow-up's email opens | round 3 was the last review round; the PRD says it only for the pack, so the PM decides |
| r3.02 | q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list: which playbook version a summary, memo or list is handed | round 3 was the last review round; "the current playbook" can mean two versions, so the PM decides |
| r3.03 | q.chat-turn-hand-the-review-state-a-memo-with-no-review: whether the memo job reviews its document first | round 3 was the last review round; no PM line says the memo makes a review, so the PM decides |

