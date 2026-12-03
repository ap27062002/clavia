---
id: dec.2026-12-03.a-memo-asked-cold-asks-which-playbook-then-reviews
kind: decision
title: A memo asked for with no playbook and no redline asks which playbook, then reviews, then writes
status: agreed
---

# A memo asked for with no playbook and no redline asks which playbook, then reviews, then writes

## 1. Question
A memo on a document carries a redline card (R-8.3), but the memo job may be sent a document with no review yet. Does the memo job review the document against a playbook first, as the issues list does, or does it only use a redline already in the conversation?

## 2. Choice

```decision
id: dec.2026-12-03.a-memo-asked-cold-asks-which-playbook-then-reviews
question: A memo on a document carries a redline card (R-8.3), but the memo job may be sent a document with no review yet. Does the memo job review the document against a playbook first, as the issues list does, or does it only use a redline already in the conversation?
options: [the memo job reviews the document against a playbook first, as the issues list does | the memo uses only a redline already in the conversation, and says when there is none | the memo job asks which playbook to use when none is named and no redline is in the conversation, then reviews the document against it, then writes the memo]
chosen: the memo job asks which playbook to use when none is named and no redline is in the conversation, then reviews the document against it, then writes the memo
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-03: pm:answers.md "asks which playbook to use, then reviews the document against it, then writes the memo with its redline card" (answering q.chat-turn-hand-the-review-state-a-memo-with-no-review).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-03
answers: [q.chat-turn-hand-the-review-state-a-memo-with-no-review]
changes: [chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review]
may_change_if: the extra question is found to be in the way of a lawyer who only wanted prose
```

## 3. Why
**The answer is a third option, and it is hers, not the book's.** Asked the question as the book framed
it, she answered "follows the user query" — three words that fit neither option, so she was asked again
against a concrete cold ask: a lawyer sends a contract and types only "write me a memo on this". She
chose: ask which playbook, then review, then write. That option was not on the book's list. It has been
added to the question's options rather than bent into the nearest one.

**Why it is better than either of the two the book offered.** Reviewing against a playbook the agent
picked itself (the recommended option) can cite a playbook the lawyer would not have chosen, and charges
a full review for a memo they wanted in prose. Using only an existing redline leaves R-8.3's redline card
empty on a first message, so the rule is unmet exactly when a lawyer first meets the feature. Asking
costs one question and makes the memo's yardstick the lawyer's own choice.

**It is consistent with how the rest of the chat asks.** One question, one card, the best guess first:
the memo's playbook question is an ordinary asking-mode question and not a new surface.

**What it costs.** A lawyer who wanted two paragraphs of prose answers a question they did not expect.
That is the trade she made knowingly, and `may_change_if` records the signal that would reopen it.
