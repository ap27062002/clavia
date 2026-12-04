---
id: dec.2026-12-04.a-summary-memo-or-list-asks-which-playbook
kind: decision
title: A summary, memo or issues list asks which playbook when none was named
status: agreed
---

# A summary, memo or issues list asks which playbook when none was named

## 1. Question
A summary, a memo, an issues list and an align-the-whole-contract edit each measure a contract against a playbook. When the person named none, does Clavia ask, or pick?

## 2. Choice

```decision
id: dec.2026-12-04.a-summary-memo-or-list-asks-which-playbook
question: A summary, a memo, an issues list and an align-the-whole-contract edit each measure a contract against a playbook. When the person named none, does Clavia ask, or pick?
options: [they ask which playbook in the chat when none was named, as the redline job does | they use the playbook the person used last in the conversation, and say which]
chosen: they ask which playbook in the chat when none was named, as the redline job does
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-04: pm:answers.md "they ask which playbook in the chat when none was named, as the redline job does" (answering q.chat-thread-which-playbook-a-summary-memo-or-list-uses).
door: two-way
decided_by: Apoorva Ankit
date: 2026-12-04
answers: [q.chat-thread-which-playbook-a-summary-memo-or-list-uses]
changes: [chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook, chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review, chat-turn.write-a-document.r.a-contract-summary-has-one-shape, chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given, chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review, chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds, chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract, chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file, chat-thread.conflict.a-summary-is-set-against-a-playbook]
may_change_if: asking is found to be a nuisance in long single-contract conversations, where the playbook is never in doubt
```

## 3. Why
**This is less a new decision than a gap being closed.** Apoorva Ankit ruled on 2026-11-18 that Clavia never
picks a playbook by itself and asks in the chat when the person has not named one. Her words were general,
but the book carried them onto the redline job alone
(chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about), and no card ever saved
them for the other seven jobs. This carries that ruling where it always belonged.

**The other reading would have narrowed her own answer.** Reusing the conversation's last playbook is Clavia
picking one, which is the thing 2026-11-18 ruled out — so taking it would have confined that ruling to the
redline job for good. The prototype does reuse its one playbook silently, and that is a prototype having
only one.

**What it costs.** An extra turn before each of these eight rules can run, and in a long conversation about a
single contract the question will feel obvious every time. What it buys is that no summary, memo or issues
list is ever written against a playbook the lawyer did not choose — and in a conversation that touched two
playbooks, the silent reading would measure the memo against whichever came up last, with the playbook named
in a reply line that gets read less often than the memo.

**Two-way, and the thing that would reopen it is the nuisance**, not the correctness.
